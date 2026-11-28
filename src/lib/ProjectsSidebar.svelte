<script lang="ts">
  import type { AppData } from "./Storage.svelte";
  import Storage from "./Storage.svelte";
  
  let {
    appData = $bindable(),
    confirmDisgardedChanges
  }: {
    appData: AppData,
    confirmDisgardedChanges: () => boolean;
  } = $props();
  let projects = $derived(appData.projects);

  const changeProject = (id: string) => {
    if(!confirmDisgardedChanges()) return;
    appData.currentProject = id;
  }

  const addProject = () => {
    if(!confirmDisgardedChanges()) return;
    Storage.createProject();
  }
</script>

<aside>
  {#each projects as project}
    <div class="entry">
      <button onclick={() => changeProject(project.id)}>{project.template}</button>
    </div>
  {/each}
  <button
    class="add-project-button"
    onclick={addProject}
  >
    + new project
  </button>
</aside>

<style>
  aside {
    background-color: var(--dark-gray);
    width: 20rem;
    padding: 2rem;
  }

  .add-project-button {
    margin-top: 1rem;
  }

  .entry>button {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    border: none;
    cursor: pointer;
    text-align: left;
  }
  button:hover{
    background-color: var(--black);
  }
</style>
