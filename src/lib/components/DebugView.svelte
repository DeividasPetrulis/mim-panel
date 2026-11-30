<script>
  import { rocrailState } from "../rocrail.svelte.js";
</script>

<main class="box debug">
  <pre>{JSON.stringify(rocrailState, null, 2)}</pre>
</main>

<style>
  .debug {
    max-height: 85vh;
    overflow: auto;
  }
  pre {
    margin: 0;
    font-family: inherit;
    font-size: 18px;
  }
</style>
