<script lang="ts">
  let { value }: { value: string } = $props();

  const selectAllText = (event: FocusEvent) => {
    (event.currentTarget as HTMLTextAreaElement).select();
  }
</script>

<textarea
  value={value}
  readonly
  onfocus={selectAllText}
></textarea>

<style>
  textarea {
    width: 100%;
    height: 100%;
  }
</style>
