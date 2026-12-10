<script>
  import { rocrailState } from "../rocrail/state.svelte.js";
</script>

<section class="box section raw">
  <h2>RAW STATE</h2>
  
  {#each  Object.entries(rocrailState) as [key, value]}
    <details class="box">
      <summary>{key}:</summary>
      <pre> {JSON.stringify(value, null, 2)}</pre>
    </details>
  {/each}
</section>

<style>
  .raw {
    grid-column: 1 / -1;
    max-height: 60vh;
    overflow: auto;
  }
  pre {
    margin: 0;
    font-family: inherit;
    font-size: 18px;
  }
</style>
