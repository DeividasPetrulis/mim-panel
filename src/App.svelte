<script>
  import ConsoleView from "./lib/console/ConsoleView.svelte";
  import ControlView from "./lib/control/ControlView.svelte";
  import Header from "./lib/layout/Header.svelte";
  import SystemView from "./lib/system/SystemView.svelte";

  let view = $state("control"); // which tab is open

  let devMode = $state(import.meta.env.DEV);

  function onKey(e) {
    if (e.key !== "F1" && e.key !== "[") return;
    if (e.key === "[" && e.target.closest("input, textarea")) return;

    devMode = !devMode;
    if (!devMode) view = "control";
    e.preventDefault();
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="page">
  <Header bind:view {devMode} />

  <main>
    {#if view === "control"}
      <ControlView />
    {:else if view === "system"}
      <SystemView />
    {:else}
      <ConsoleView />
    {/if}
  </main>
</div>

<style>
  .page,
  main {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page {
    padding: 12px;
    height: 100dvh;
    box-sizing: border-box;
  }
  main {
    flex: 1;
    min-height: 0;
  }
</style>
