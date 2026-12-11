<script>
  import { rocrailState } from "../rocrail/state.svelte.js";

  let trains = $derived(
    Object.values(rocrailState.locos).sort((a, b) => a.id.localeCompare(b.id)),
  );

  function where(lc) {
    if (!lc.blockid) return "-";
    if (!lc.destblockid) return lc.blockid;
    return `${lc.blockid} >> ${lc.destblockid}`;
  }
</script>

<aside class="box trains">
  <h2>TRAINS</h2>
  <div class="list">
    {#each trains as lc (lc.id)}
      <div class="row">
        <span>{lc.id}</span>
        <span class="where dim" class:moving={Number(lc.V) > 0}>
          {where(lc)}
        </span>
        <span class="mode dim">{lc.mode ?? "-"}</span>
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
    grid-template-columns: 6ch 10ch auto;
    justify-content: space-between;
    gap: 8px;
  }
  .row {
    display: contents;
  }
  .where {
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
