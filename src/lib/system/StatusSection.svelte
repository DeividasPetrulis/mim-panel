<script>
  import { mqttState } from "../mqtt.svelte.js";
  import { rocrailState } from "../rocrail/state.svelte.js";
</script>

<section class="box section">
  <h2>STATUS</h2>

  <p>BROKER {mqttState.connected ? "online" : "offline"}</p>
  <p>ROCRAIL {rocrailState.online ? "online" : "offline"}</p>
  <p>POWER {rocrailState.power === null ? "?" : rocrailState.power ? "ON" : "OFF"}</p>
  <p>AUTO {rocrailState.auto === null ? "?" : rocrailState.auto ? "ON" : "OFF"}</p>
</section>

<style>
  p {
    margin: 0;
  }
</style>
