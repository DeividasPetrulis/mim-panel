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
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
    min-height: 0;
  }
</style>
