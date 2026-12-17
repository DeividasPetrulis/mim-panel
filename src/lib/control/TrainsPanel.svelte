<script>
  import { rocrailState } from "../rocrail/state.svelte.js";
  import { trainColor } from "./plan/trainColors.js";

  let trains = $derived(
    Object.values(rocrailState.locos).sort((a, b) => a.id.localeCompare(b.id)),
  );

  function speed(lc) {
    if (lc.V === undefined) return "-";
    return lc.V_mode === "kmh" ? `${lc.V} km/h` : `${lc.V}%`;
  }
</script>

<aside class="box trains">
  <h2>TRAINS</h2>
  <div class="list">
    {#each trains as lc (lc.id)}
      <div class="row">
        <span class="name">
          <span class="swatch" style:background={trainColor(lc.id)}></span>
          {lc.id}
        </span>
        <span class="speed dim" class:moving={Number(lc.V) > 0}>
          {speed(lc)}
        </span>
        <span class="mode" class:dim={lc.mode === "stop" || lc.mode === "wait"}>
          {lc.mode ?? "-"}
        </span>
      </div>
    {:else}
      <p class="dim">No trains</p>
    {/each}
  </div>
</aside>

<style>
  .trains {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .list {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 8px;
  }
  .row {
    display: contents;
  }
  .name {
    white-space: nowrap;
  }
  .swatch {
    display: inline-block;
    width: 0.6em;
    height: 0.6em;
    margin-right: 0.3em;
  }
  .speed {
    text-align: center;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .mode {
    text-align: right;
  }
  .dim {
    color: var(--dim);
  }
  .moving {
    color: var(--fg);
  }
  p {
    margin: 0;
    grid-column: 1 / -1;
  }
</style>
