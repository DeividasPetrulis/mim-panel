<script>
  import { esp32State } from "../esp32.svelte.js";

  // WiFi signal in dBm
  function signal(rssi) {
    if (rssi === null) return "-";
    if (rssi > -60) return "GOOD";
    if (rssi > -75) return "OK";
    return "WEAK";
  }
</script>

<section class="box section">
  <h2>ESP32 BOARDS</h2>

  <table>
    <thead>
      <tr><th></th><th>ID</th><th>WIFI</th><th>LAST SEEN</th></tr>
    </thead>
    <tbody>
      {#each esp32State.boards as board}
        <tr class:offline={!board.online}>
          <td>{board.online ? "●" : "○"}</td>
          <td>{board.id}</td>
          <td>{signal(board.rssi)}</td>
          <td>{board.lastSeen}s ago</td>
        </tr>
      {/each}
    </tbody>
  </table>
</section>

<style>
  table {
    border-collapse: collapse;
  }
  th {
    text-align: left;
    color: var(--dim);
    font-weight: normal;
  }
  th,
  td {
    padding: 0 6px 0 0;
  }
  .offline {
    color: var(--dim);
  }
</style>
