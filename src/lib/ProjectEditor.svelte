<script lang="ts">
  import VariablesSidebar from "./VariablesSidebar.svelte";
  import InputTextarea from "./InputTextarea.svelte";
  import OutputTextarea from "./OutputTextarea.svelte";
  import Variable from "./Variable";
  import StringPart from "./StringPart";
  import { templateToTokens } from "./parsingHelpers"; 
  import type { ProjectData, Variables } from "./Project";
  import Storage from './Storage.svelte';

  type AbstractElement = Variable | StringPart;
  type ParseResult =
  | { ast: AbstractElement[]; error: null }
  | { ast: []; error: string };

  let {
    project = $bindable(),
    hasUnsavedChanges = $bindable()
  }: {
    project: ProjectData,
    hasUnsavedChanges: boolean
  } = $props();

  const setUnsavedChanges = () => {
    hasUnsavedChanges = true;
  }
  const saveProject = () => {
    Storage.save();
    hasUnsavedChanges = false;
  }

  const deleteProject = () => {
    const confirmed = confirm('Are you sure you want to delete this project?');
    if(!confirmed) return;
    Storage.deleteProject(project.id);
  }

  let tokens = $derived(templateToTokens(project.template));

  const astFromTokens = () => {
    const astElements: AbstractElement[] = [];
    let bracketCount = 0;
    for(const token of tokens) {
      if(token === '{{') {
        bracketCount++;
      } else if(token === '}}') {
        bracketCount--;
      } else {
        if(bracketCount === 1) {
          astElements.push(new Variable(token.trim()));
        } else {
          astElements.push(new StringPart(token));
        }
      }
      if(bracketCount > 1) throw new Error('Nested brackets are not allowed!');
      if(bracketCount < 0) throw new Error('Brackets closed before they were opened!');
    }
    if(bracketCount !== 0) throw new Error('Unclosed brackets!');

    return astElements;
  }

  const errorHandler = (f: () => AbstractElement[]): ParseResult => {
    try {
      const ast = f();
      return { ast, error: null };
    } catch (e) {
      let errorMessage = 'Unknown error';
      if (e instanceof Error) errorMessage = 'Error: ' + e.message;
      return {ast: [], error: errorMessage};
    }
  }

  let parseResult = $derived.by(() => errorHandler(astFromTokens));

  const variableNamesFromAst = () => {
    const { ast } = parseResult;
    const variables = ast.filter(element => element instanceof Variable) as Variable[];

    const dictionary: Record<string, Variable> = {};
    variables.forEach(variable => dictionary[variable.name] = variable);
    return Object.keys(dictionary);
  }

  let variableNames = $derived.by(variableNamesFromAst);

  let variableValues = $state<Variables>({});

  const outputFromAst = () => {
    const { ast } = parseResult;
    let outputString = '';
    for(const astElement of ast) {
      if(astElement instanceof StringPart) outputString += astElement.value;
      if(astElement instanceof Variable) outputString += (variableValues[astElement.name] ?? '');
    }
    return outputString;
  }

  let outputText = $derived.by(outputFromAst);
</script>

<div class="container">
  <main>
    <InputTextarea bind:value={project.template} onchange={setUnsavedChanges} />
    <OutputTextarea value={parseResult.error ?? outputText} />
  </main>
  <aside>
    <div class="side-top-bar">
      <button
        onclick={deleteProject}
        title="delete project"
      >
        delete
      </button>
      <button
        disabled={!hasUnsavedChanges}
        onclick={saveProject}
        title="save project"
      >
        save
      </button>
    </div>
    <VariablesSidebar
      variableNames={variableNames}
      bind:variableValues={variableValues}
    />
  </aside>
  
</div>

<style>
  main {
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .container {
    display: flex;
    height: 100%;
    align-items: stretch;
    padding: 1rem;
    background-color: var(--darkest-gray);
  }

  aside {
    width: 20rem;
    padding: 0rem 0rem 0rem 1rem;
  }

  .side-top-bar {
    text-align: right;
  }
</style>
