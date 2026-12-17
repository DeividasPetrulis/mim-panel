<script>
  import { publish } from "../mqtt.svelte.js";
  import { CMD } from "../commands.js";
  import { TOPIC } from "../topics.js";

  const ACTIONS = [
    [
      { label: "POWER ON", topic: TOPIC.client, message: CMD.powerOn },
      { label: "POWER OFF", topic: TOPIC.client, message: CMD.powerOff },
    ],
    [
      { label: "AUTO ON", topic: TOPIC.client, message: CMD.autoOn },
      { label: "AUTO OFF", topic: TOPIC.client, message: CMD.autoOff },
    ],
    [{ label: "RELOAD PLAN", topic: TOPIC.client, message: CMD.requestPlan }],
  ];
  

  const MESSAGE_ACTIONS = [
    {
      label: "CALIBRATE TRAIN1",
      topic: `${TOPIC.train}/train1/config`,
      message: (text) => text,
    },
    {
      label: "SPEED TRAIN1",
      topic: TOPIC.client,
      message: (text) => CMD.speed("Train1", text),
    },
  ];

  let selected = $state.raw(MESSAGE_ACTIONS[0]);
  let value = $state("");

  function sendMessage(e) {
    e.preventDefault();
    if (value === "") return;
    publish(selected.topic, selected.message(value));
  }
</script>

<section class="box section">
  <h2>ACTIONS</h2>
  <!-- 
  {#each ACTIONS as row}
    <div class="row">
      {#each row as action}
        <button class="text-button" onclick={() => publish(action.topic, action.message)}>
          [{action.label}]
        </button>
      {/each}
    </div>
  {/each}
  -->

  <form class="row" onsubmit={sendMessage}>
    <select bind:value={selected}>
      {#each MESSAGE_ACTIONS as action}
        <option value={action}>{action.label}</option>
      {/each}
    </select>
    <input type="text" placeholder="input" bind:value />
    <button class="publish text-button">[PUBLISH]</button>
  </form>
</section>

<style>
  .row {
    display: flex;
    gap: 8px;
  }
  .row input {
    width: 100px;
  }
  .row button,
  .row select {
    flex: 1;
  }
  .row .publish {
    flex: 0;
  }
</style>
