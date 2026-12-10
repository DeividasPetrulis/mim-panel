<script>
  import TrackPlan from "./plan/TrackPlan.svelte";
  import ScenarioPanel from "./scenarios/ScenarioPanel.svelte";
</script>

<!-- The CONTROL tab: track plan on the left, scenarios on the right -->
<div class="split">
  <div class="grow"><TrackPlan /></div>
  <ScenarioPanel />
</div>

<style>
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
