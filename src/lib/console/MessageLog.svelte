<script>
  import { mqttState } from "../mqtt.svelte.js";

  let log;
  let stick = true;

  function onScroll() {
    stick = log.scrollHeight - log.scrollTop - log.clientHeight < 40;
  }

  // Scroll to the bottom when a new message appears, only scroll when the page is at the bottom
  $effect(() => {
    mqttState.messages.length;
    if (stick) log.scrollTop = log.scrollHeight;
  });
</script>

<section class="box log" bind:this={log} onscroll={onScroll}>
  {#each mqttState.messages as m}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div
      class="msg"
      class:dim={m.old}
      class:open={m.open}
      onclick={() => (m.open = !m.open)}
    >
      <span class="topic" >{m.topic}</span>
      <span class="text">{m.text}</span>
    </div>
  {/each}
</section>

<style>
  .log {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }

  .msg {
    display: grid;
    grid-template-columns: 25ch 1fr;
    gap: 1ch;
    padding: 5px 0;

    cursor: pointer;
  }

  .topic {
    color: var(--accent);
  }

  .text {
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }
  .open .text {
    -webkit-line-clamp: unset;
    line-clamp: unset;
  }

  .dim,
  .dim .topic {
    color: var(--dim);
  }
</style>
