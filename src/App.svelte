<script>
  import MessageLog from "./lib/console/MessageLog.svelte";
  import SendForm from "./lib/console/SendForm.svelte";
  import TrackPlan from "./lib/control/plan/TrackPlan.svelte";
  import Header from "./lib/layout/Header.svelte";
  import SystemView from "./lib/system/SystemView.svelte";
  import ScenarioPanel from "./lib/control/scenarios/ScenarioPanel.svelte";

  let view = $state("plan"); // which tab is open

  let devMode = $state(import.meta.env.DEV);

  function onKey(e) {
    if (e.key !== "F1" && e.key !== "[") return;
    if (e.key === "[" && e.target.closest("input, textarea")) return;

    devMode = !devMode;
    if (!devMode) view = "plan";
    e.preventDefault();
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="page">
  <Header bind:view {devMode} />

  <main>
    {#if view === "plan"}
      <div class="split">
        <div class="grow"><TrackPlan /></div>
        <ScenarioPanel />
      </div>
    {:else if view === "system"}
      <SystemView />
    {:else}
      <MessageLog />
      <SendForm />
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

  .split {
    display: flex;
    gap: 12px;
    align-items: stretch;
    flex: 1;
    min-height: 0;
  }
  .grow {
    flex: 1;
    min-width: 0;
    display: grid;
  }
</style>
