<script>
  import MessageLog from "./lib/components/MessageLog.svelte";
  import SendForm from "./lib/components/SendForm.svelte";
  import PlanView from "./lib/components/PlanView.svelte";
  import Header from "./lib/components/Header.svelte";
  import DebugView from "./lib/components/DebugView.svelte";
  import ScenarioPanel from "./lib/components/ScenarioPanel.svelte";

   let view = $state('plan') // which tab is open
</script>

<div class="page">
  <Header bind:view />

  <main>
    {#if view === 'plan'}
      <div class="split">
        <div class="grow"><PlanView /></div>
        <ScenarioPanel />
      </div>
    {:else if view === 'debug'}
      <DebugView />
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
  }

  .split {
    display: flex;
    gap: 12px;
    align-items: stretch;
  }
  .grow {
    flex: 1;
    min-width: 0;
    display: grid; 
  }
</style>