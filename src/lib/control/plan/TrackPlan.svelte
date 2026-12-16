<script>
  import { publish } from "../../mqtt.svelte.js";
  import { rocrailState, blockStatus } from "../../rocrail/state.svelte.js";
  import {
    CELL,
    trackSides,
    switchLines,
    blockSize,
    rail,
    arrowTransform,
  } from "./geometry.js";
  import { TOPIC } from "../../topics.js";
  import { CMD } from "../../commands.js";
  import { trainColor } from "./trainColors.js";
  import { getSelected } from "../scenarios/index.svelte.js";
  import { routesAlong, currentRoute, railsOf } from "./paths.js";

  let area = $derived.by(() => {
    const pieces = [
      rocrailState.tracks,
      rocrailState.switches,
      rocrailState.sensors,
      rocrailState.blocks,
    ].flatMap(Object.values);
    if (pieces.length === 0) return { x: 0, y: 0, w: CELL, h: CELL };

    const xs = pieces.map((it) => Number(it.x));
    const ys = pieces.map((it) => Number(it.y));
    const minX = Math.min(...xs),
      maxX = Math.max(...xs) + 1;
    const minY = Math.min(...ys),
      maxY = Math.max(...ys) + 1;

    const m = CELL / 2;
    return {
      x: minX * CELL - m,
      y: minY * CELL - m,
      w: (maxX - minX) * CELL + 2 * m,
      h: (maxY - minY) * CELL + 2 * m,
    };
  });

  /** The train standing in this block */
  function trainIn(bk) {
    return Object.values(rocrailState.locos).find((lc) => lc.blockid === bk.id);
  }

  let planLoaded = $derived(Object.keys(rocrailState.tracks).length > 0);

  // Colored train route lines over the track
  let pathLines = $derived.by(() => {
    const lines = [];
    const selected = getSelected();
    const running = selected?.isRunning?.() ?? false;
    const schedules = running ? {} : (selected?.schedules ?? {});
    for (const [id, schedule] of Object.entries(schedules)) {
      const blocks = rocrailState.schedules[schedule] ?? [];
      lines.push({ id, kind: "preview", rails: railsOf(routesAlong(blocks)) });
    }
    for (const lc of Object.values(rocrailState.locos)) {
      lines.push({ id: lc.id, kind: "current", rails: railsOf(currentRoute(lc)) });
    }
    return lines;
  });

  // Where several trains use the same piece, they take turns as stripes
  let segments = $derived.by(() => {
    const pieces = new Map(); // { kind, d, ids }
    for (const p of pathLines) {
      for (const d of p.rails) {
        const key = p.kind + d;
        if (!pieces.has(key)) pieces.set(key, { kind: p.kind, d, ids: [] });
        const ids = pieces.get(key).ids;
        if (!ids.includes(p.id)) ids.push(p.id);
      }
    }

    return [...pieces.values()].flatMap(({ kind, d, ids }) =>
      ids.sort().map((id, i) => ({
        key: kind + id + d,
        kind,
        d,
        color: trainColor(id),
        dash: ids.length > 1 ? `${6} ${6 * (ids.length - 1)}` : undefined,
        offset: -i * 6,
      })),
    );
  });

  // Dim the normal track while there's a path to show
  let showingPaths = $derived(pathLines.some((p) => p.rails.length > 0));

  // Ask for the plan when the page opens, then again each time Rocrail comes online
  $effect(() => {
    rocrailState.online;
    if (!planLoaded) publish(TOPIC.client, CMD.requestPlan);
  });
</script>

<main class="box plan">
  {#if !planLoaded}
    <h1>[Offline]</h1>
  {:else}
    <svg
      class:faded={showingPaths}
      viewBox="{area.x} {area.y} {area.w} {area.h}"
    >
      <!-- plain tracks -->
      {#each Object.values(rocrailState.tracks) as tk (tk.id)}
        <path class="rail" d={rail(tk, ...trackSides(tk))} />
      {/each}

      <!-- switches -->
      {#each Object.values(rocrailState.switches) as sw (sw.id)}
        {#each switchLines(sw).sort((a, b) => a.active - b.active) as line}
          <path
            class="rail"
            class:inactive={!line.active}
            d={rail(sw, ...line.sides)}
          />
        {/each}
      {/each}

      <!-- the track under the sensors -->
      {#each Object.values(rocrailState.sensors) as fb (fb.id)}
        <path class="rail" d={rail(fb, ...trackSides(fb))} />
      {/each}

      <!-- paths -->
      {#each segments as s (s.key)}
        <path
          class="path {s.kind}"
          d={s.d}
          stroke={s.color}
          stroke-dasharray={s.dash}
          stroke-dashoffset={s.offset}
        />
      {/each}

      <!-- sensors -->
      {#each Object.values(rocrailState.sensors) as fb (fb.id)}
        <rect
          class="sensor"
          class:on={fb.state === "true"}
          x={Number(fb.x) * CELL + CELL / 2 - 4}
          y={Number(fb.y) * CELL + CELL / 2 - 4}
          width="8"
          height="8"
        />
      {/each}

      <!-- blocks -->
      {#each Object.values(rocrailState.blocks) as bk (bk.id)}
        {@const s = blockSize(bk)}
        {@const lc = trainIn(bk)}
        <g
          class="block {blockStatus(bk)}"
          class:has-train={lc !== undefined}
          style:--train={lc ? trainColor(lc.id) : undefined}
        >
          <rect x={s.x} y={s.y} width={s.w} height={s.h} />
          <text
            x={s.tx}
            y={s.ty}
            dominant-baseline="middle"
            transform={s.isVertical ? `rotate(-90 ${s.tx} ${s.ty})` : undefined}
          >
            {bk.id}
          </text>
          {#if lc}
            <!-- arrow at the front end (the direction the train will drive out) -->
            <polygon
              class="arrow"
              points="-4,-5 4,0 -4,5"
              transform={arrowTransform(bk, lc)}
            />
          {/if}
        </g>
      {/each}
    </svg>
  {/if}
</main>

<style>
  .plan {
    min-height: 0;
    display: grid;
    place-items: center;
  }
  svg {
    display: block;
    width: 100%;
    height: 100%;
    background: var(--bg);
  }
  text {
    fill: var(--fg);
    font-family: inherit;
    font-size: 18px;
    text-anchor: middle;
  }

  .rail {
    fill: none;
    stroke: var(--fg);
    stroke-width: 4;
  }
  .rail.inactive {
    stroke: var(--dim);
  }
  .sensor {
    fill: var(--bg);
    stroke: var(--fg);
    stroke-width: 2;
  }
  .sensor.on {
    fill: var(--accent);
    stroke: var(--accent);
  }

  .block rect {
    fill: var(--panel);
    stroke: var(--fg);
    stroke-width: 2;
  }
  .block.reserved rect {
    stroke: var(--accent);
  }
  .block.entering rect {
    fill: var(--accent);
    stroke: var(--accent);
  }
  .block.occupied rect {
    fill: var(--red);
    stroke: var(--red);
  }
  .block.closed rect {
    stroke: var(--dim);
    stroke-dasharray: 4 3;
  }

  .block.entering text,
  .block.occupied text {
    fill: var(--bg);
  }
  .block.closed text {
    fill: var(--dim);
  }

  .block.has-train rect {
    fill: var(--train);
    stroke: var(--train);
  }
  .block.has-train text,
  .arrow {
    fill: var(--bg);
  }

  .faded .rail {
    stroke: var(--dim);
  }
  .faded .rail.inactive {
    opacity: 0.3;
  }

  .path {
    fill: none;
    stroke-width: 4;
  }
  .path.preview {
    opacity: 0.85;
  }
</style>
