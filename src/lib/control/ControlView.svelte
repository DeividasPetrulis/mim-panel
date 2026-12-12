<script>
  import TrackPlan from "./plan/TrackPlan.svelte";
  import ScenarioPanel from "./scenarios/ScenarioPanel.svelte";
  import QuickActionsPanel from "./QuickActionsPanel.svelte";
  import TrainsPanel from "./TrainsPanel.svelte";
  import { getSelected } from "./scenarios/index.svelte.js";

  // Some scenarios are able to to replace the TrackPlan view (e.g. bet on a train)
  const View = $derived(getSelected()?.view);
</script>

<div class="split">
  <div class="grow">
    {#if View}<View />{:else}<TrackPlan />{/if}
  </div>
  <div class="side">
    <ScenarioPanel />
    <QuickActionsPanel />
    <TrainsPanel />
  </div>
</div>

<style>
  .split {
    display: flex;
    gap: 12px;
    align-items: stretch;
    flex: 1;
    min-height: 0;
  }
  .side {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 260px;
    flex-shrink: 0;
  }
  .grow {
    flex: 1;
    min-width: 0;
    display: grid;
  }
</style>
