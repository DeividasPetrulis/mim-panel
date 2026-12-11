<script>
  import { publish } from "../mqtt.svelte.js";
  import { rocrailState } from "../rocrail/state.svelte.js";
  import { TOPIC } from "../topics.js";
  import { CMD } from "../commands.js";
  import { SCENARIOS } from "./scenarios/index.svelte.js";

  let confirmingReset = $state(false);

  let offline = $derived(!rocrailState.online);

  // Trains that have a home station set in Rocrail
  let homedTrains = $derived(
    Object.values(rocrailState.locos).filter((lc) => lc.home),
  );
  let noHomes = $derived(homedTrains.length === 0);

  function send(message) {
    publish(TOPIC.client, message);
  }

  function stopAll() {
    send(CMD.autoOff);
    for (const id of Object.keys(rocrailState.locos)) {
      send(CMD.stop(id));
    }
  }

  function goHome() {
    send(CMD.powerOn);
    send(CMD.autoOn);
    for (const lc of homedTrains) {
      if (lc.blockid === lc.home) continue;
      send(CMD.gotoBlock(lc.id, lc.home));
      send(CMD.go(lc.id));
    }
  }

  // Stop everything, free all reservations and tell Rocrail each train
  // is in its station. Running scenarios are cancelled too
  function resetTrains() {
    stopAll();
    for (const scenario of SCENARIOS) {
      scenario.stop?.();
    }
    send(CMD.autoReset);
    for (const lc of homedTrains) {
      send(CMD.setBlock(lc.id, lc.home));
    }
    // Rocrail doesn't report the freed blocks, so we need to refresh the whole plan
    send(CMD.requestPlan);
  }

  function onResetClick() {
    if (confirmingReset) {
      confirmingReset = false;
      resetTrains();
      return;
    }
    confirmingReset = true;
    setTimeout(() => (confirmingReset = false), 3000);
  }
</script>

<aside class="actions">
  <button class="danger" disabled={offline} onclick={stopAll}>
    <span>STOP</span><span>ALL</span>
  </button>
  <button class="danger" disabled={offline || noHomes} onclick={onResetClick}>
    {#if confirmingReset}
      <span>SURE?</span><span>CLICK</span>
    {:else}
      <span>RESET</span><span>ALL</span>
    {/if}
  </button>
  <button disabled={offline || noHomes} onclick={goHome}>
    <span>GO</span><span>HOME</span>
  </button>
</aside>

<style>
  .actions {
    display: flex;
    box-shadow: var(--px) var(--px) 0 var(--dim);
  }

  button {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 4px;
    background: var(--panel);
  }

  button + button {
    border-left: none;
  }
  .danger:not(:disabled) {
    color: var(--red);
  }
  button:disabled {
    border-color: var(--fg);
  }
</style>
