<script>
  import { SCENARIOS, getSelected, toggleSelected } from "./index.svelte.js";
  import { rocrailState } from "../../rocrail/state.svelte.js";

  let selected = $derived(getSelected());

  let running = $derived(selected?.isRunning?.() ?? false);

  function select(scenario) {
    if (running) return;
    toggleSelected(scenario);
  }

  function canStart() {
    if (selected === null || running || !rocrailState.online) return false;
    return selected.canStart?.() ?? true;
  }

  function start() {
    selected.start();
  }
</script>

<aside class="box scenarios">
  <div class="scroll">
    <h2>SCENARIOS</h2>
    {#each SCENARIOS as scenario, i}
      <button
        class:active={selected === scenario}
        onclick={() => select(scenario)}>[{i + 1}] {scenario.name}</button
      >

      {#if selected === scenario}
        <div class="details">
          <p class="description">{scenario.description}</p>
        </div>
      {/if}
    {/each}
  </div>

  <button class="start" disabled={!canStart()} onclick={start}
    >{running ? "[RUNNING...]" : "[START]"}</button
  >
</aside>

<style>
  .scenarios {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .scroll {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  button {
    font: inherit;
    color: var(--fg);
    background: none;
    border: var(--px) solid var(--fg);
    padding: 4px;
    cursor: pointer;
    text-align: left;
  }
  button.active {
    background: var(--fg);
    color: var(--bg);
  }

  .details {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 0 0 4px 8px;
    border-left: var(--px) solid var(--dim);
    margin-left: 4px;
  }
  .description {
    margin: 0;
    color: var(--dim);
  }

  .start {
    text-align: center;
    color: var(--accent);
    border-color: var(--accent);
  }
  .start:disabled {
    color: var(--dim);
    border-color: var(--dim);
    cursor: not-allowed;
  }
</style>
