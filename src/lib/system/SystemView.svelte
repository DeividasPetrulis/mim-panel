<script>
  import StatusSection from "./StatusSection.svelte";
  import ActionsSection from "./ActionsSection.svelte";
  import EspSection from "./EspSection.svelte";
  import RawStateSection from "./RawStateSection.svelte";
</script>

<div class="sections">
  <!--StatusSection /-->
  <!--EspSection /-->
  <ActionsSection />
  <RawStateSection />
</div>

<style>
 .sections {
    display: grid;
    gap: 8px;
  }
</style>
