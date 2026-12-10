<script>
  import { mqttState } from "../mqtt.svelte.js";
  import { rocrailState } from "../rocrail/state.svelte.js";

  // Comes from App.svelte
  let { view = $bindable(), devMode = false } = $props();
</script>

<header class="box">
  <span class="title">
    <svg class="logo" viewBox="0 -3 16 15" shape-rendering="crispEdges" fill="currentColor">
      <rect x="1" y="2" width="5" height="6" />
      <rect x="2" y="3" width="3" height="2" fill="var(--bg)" />
      <rect x="6" y="4" width="8" height="4" />
      <rect x="11" y="1" width="2" height="3" />
      <rect x="1" y="8" width="14" height="1" />
      <rect x="2" y="9" width="2" height="2" />
      <rect x="7" y="9" width="2" height="2" />
      <rect x="11" y="9" width="2" height="2" />
      <rect class="puff puff-a" x="12" y="-1" width="1" height="1" />
      <rect class="puff puff-b" x="14" y="-3" width="2" height="2" />
    </svg>
    EXPERTS IN TRAINS
  </span>

  <nav>
    <button class:active={view === "control"} onclick={() => (view = "control")}>
      [CONTROL]
    </button>
    {#if devMode}
      <button
        class:active={view === "console"}
        onclick={() => (view = "console")}
      >
        [CONSOLE]
      </button>
      <button class:active={view === "system"} onclick={() => (view = "system")}>
        [SYSTEM]
      </button>
    {/if}
  </nav>

  <div class="status-list">
    <span class="status" class:online={mqttState.connected}>
      {mqttState.connected ? "● BROKER" : "○ BROKER"}
    </span>
    <span class="status" class:online={rocrailState.online}>
      {rocrailState.online ? "● ROCRAIL" : "○ ROCRAIL"}
    </span>
  </div>
</header>

<style>
  header {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
  }
  .title {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .logo {
    width: 32px;
    height: 30px;
  }

  .puff {
    animation: puff 1.2s steps(1) infinite;
  }
  .puff-b {
    animation-delay: -0.6s;
  }
  @keyframes puff {
    50% {
      opacity: 0;
    }
  }

  nav {
    display: flex;
    gap: 8px;
  }
  button {
    font: inherit;
    color: var(--fg);
    background: none;
    border: none;
    padding: 0 4px;
    cursor: pointer;
  }
  button.active {
    background: var(--fg);
    color: var(--bg);
  }

  .status-list {
    display: flex;
    flex-direction: column;
    font-size: 15px;
  }
  .status {
    color: var(--dim);
  }
  .status.online {
    color: var(--fg);
  }
</style>
