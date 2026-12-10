<script>
  import MessageLog from "./MessageLog.svelte";
  import SendForm from "./SendForm.svelte";
</script>

<div class="console">
  <MessageLog />
  <SendForm />
</div>

<style>
  .console {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1;
    min-height: 0;
  }
</style>
