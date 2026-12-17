<script>
  import { publish } from "../mqtt.svelte.js";
  import { TOPIC } from "../topics.js";

  let topic = $state(TOPIC.client);
  let text = $state("");

  function send(event) {
    event.preventDefault(); // prevents the page from reloading
    publish(topic, text)
    text = ""
  }
</script>

<form class="box send" onsubmit={send}>
  <input bind:value={topic} />
  <input bind:value={text} placeholder="message" />
  <button class="text-button">[SEND]</button>
</form>

<style>
  .send {
    display: flex;
    gap: 16px;
  }
  .send input {
    flex: 1;
  }
  .send input:first-child {
    flex: 0 0 24ch;
  }
</style>
