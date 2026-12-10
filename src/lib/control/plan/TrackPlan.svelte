<script>
  import { publish, mqttState } from "../../mqtt.svelte.js";
  import { rocrailState, blockStatus } from "../../rocrail/state.svelte.js";
  import {
    CELL,
    trackSides,
    switchLines,
    blockSize,
    rail,
  } from "./geometry.js";
  import { TOPIC } from "../../topics.js";
  import { CMD } from "../../commands.js";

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

  let planLoaded = $derived(Object.keys(rocrailState.tracks).length > 0);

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
    <svg viewBox="{area.x} {area.y} {area.w} {area.h}">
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

      <!-- sensors -->
      {#each Object.values(rocrailState.sensors) as fb (fb.id)}
        <g>
          <path class="rail" d={rail(fb, ...trackSides(fb))} />
          <rect
            class="sensor"
            class:on={fb.state === "true"}
            x={Number(fb.x) * CELL + CELL / 2 - 4}
            y={Number(fb.y) * CELL + CELL / 2 - 4}
            width="8"
            height="8"
          />
        </g>
      {/each}

      <!-- blocks -->
      {#each Object.values(rocrailState.blocks) as bk (bk.id)}
        {@const s = blockSize(bk)}
        <g class="block {blockStatus(bk)}">
          <rect x={s.x} y={s.y} width={s.w} height={s.h} />
          <text
            x={s.tx}
            y={s.ty}
            dominant-baseline="middle"
            transform={s.isVertical ? `rotate(-90 ${s.tx} ${s.ty})` : undefined}
          >
            {bk.locid || bk.id}
          </text>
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
</style>
