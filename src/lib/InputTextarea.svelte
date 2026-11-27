<script lang="ts">
  let {
    value = $bindable(),
    onchange
  }: {
    value: string,
    onchange: () => void
  } = $props();
</script>

<textarea bind:value={value} oninput={onchange}>
</textarea>

<style>
  textarea {
    width: 100%;
    height: 100%;
  }
</style>
