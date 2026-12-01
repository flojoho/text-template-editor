<script lang="ts">
  import ProjectsSidebar from "./ProjectsSidebar.svelte";
  import ProjectEditor from "./ProjectEditor.svelte";
  import Storage from "./Storage.svelte";
  import { onMount } from 'svelte';

  let appData = $state(Storage.get());
  let hasUnsavedChanges = $state(false);

  let currentProject = $derived.by(() => {
    if (appData.currentProject === null) return null;
    return appData.projects.find(project => project.id === appData.currentProject);
  });

  const confirmDisgardedChanges = () => {
    if(hasUnsavedChanges) {
      const disgardChanges = confirm('There are unsaved changes, are you sure?');
      if(disgardChanges) {
        appData = Storage.load();
        hasUnsavedChanges = false;
      }
      return disgardChanges;
    }
    return true;
  }

  onMount(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if(!confirmDisgardedChanges()) event.preventDefault();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  });
</script>

<div class="container">
  <ProjectsSidebar bind:appData={appData} confirmDisgardedChanges={confirmDisgardedChanges} />
  <div class="template-container">
    {#if currentProject !== null && currentProject !== undefined}
      <ProjectEditor
        bind:project={currentProject}
        bind:hasUnsavedChanges={hasUnsavedChanges}
      />
    {:else}
    <div class="empty">
      &lt;- select an existing project or create a new project in the sidebar
    </div>
    {/if}
  </div>
</div>

<style>
  .container {
    display: flex;
    height: 100%;
    align-items: stretch;
    border-radius: 0.4rem;
    overflow: hidden;
  }

  .template-container {
    flex: 1;
    background-color: var(--darkest-gray);
  }

  .empty {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 3rem;
    text-align: center;
  }
</style>
