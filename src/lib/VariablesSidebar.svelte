<script lang="ts">
  import type { Variables } from "./Project";
  
  let {
    variableNames,
    variableValues = $bindable({})
  }: {
    variableNames: string[],
    variableValues: Variables
  } = $props();
</script>

{#each variableNames as name}
  <section>
    <div class="title">
      {name}
    </div>
    <div>
      <input bind:value={variableValues[name]} />
    </div>
  </section>
{/each}

<style>
  section {
    margin-top: 1rem;
  }

  .title {
    margin-bottom: 0.4rem;
  }

  input {
    width: 100%;
  }
</style>
