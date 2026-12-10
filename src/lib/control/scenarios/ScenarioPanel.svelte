<script>
  import { publish } from "../../mqtt.svelte.js";
  import { TOPIC } from "../../topics.js";
  import { CMD } from "../../commands.js";

  const SCENARIOS = [1, 2, 3, 4, 5];

  const SCENARIO_TRAINS = {
    1: ["Train1", "Train2", "Train3"],
  };

  let selected = $state(null);

  function select(n) {
    if (selected === n) selected = null;
    else selected = n;
  }

  function start() {
    const trains = SCENARIO_TRAINS[selected];
    if (!trains) return;

    publish(TOPIC.client, CMD.powerOn);
    publish(TOPIC.client, CMD.autoOn);
    for (const id of trains) {
      publish(TOPIC.client, CMD.useSchedule(id, `RUSH-${id}`));
      publish(TOPIC.client, CMD.go(id));
    }

    selected = null;
  }
</script>

<aside class="box scenarios">
  <h2>SCENARIOS</h2>
  {#each SCENARIOS as n}
    <button class:active={selected === n} onclick={() => select(n)}>
      [SCENARIO {n}]
    </button>
  {/each}

  <button class="start" disabled={selected === null} onclick={start}>
    [START]
  </button>
</aside>

<style>
  .scenarios {
    width: 260px;
    flex-shrink: 0;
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

  .start {
    margin-top: auto;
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
