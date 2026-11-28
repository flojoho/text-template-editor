import type { ProjectData } from "./Project";

export type AppData = {
  projects: ProjectData[],
  currentProject: string | null
}

type AppState = AppData | null

const defaultProject = {
  id: crypto.randomUUID(),
  template: 'try changing the value of this {{variable}} in the text input on the right.\n\nit will automatically insert the value in the output below.',
  variables: {}
};
const defaultValue: AppData = {
  projects: [
    defaultProject
  ],
  currentProject: defaultProject.id
};

let data = $state<AppState>(null);

class Storage {
  private localStorageEntryName = 'text-template-editor';

  load = () => {
    const serializedData = localStorage.getItem(this.localStorageEntryName);
    if(serializedData === null) {
      data = defaultValue
      return data;
    }

    try {
      data = JSON.parse(serializedData) as AppData;
    } catch {
      data = defaultValue;
    }
    return data;
  }
  
  get = () => {
    if(data !== null) return data;
    
    return this.load();
  }

  save = () => {
    if (data === null) return;
    localStorage.setItem(this.localStorageEntryName, JSON.stringify(data));
  }

  createProject = () => {
    if(data === null) return;
    const newProject: ProjectData = {
      id: crypto.randomUUID(),
      template: 'new project',
      variables: {}
    }
    data.projects.push(newProject);
    data.currentProject = newProject.id;

    this.save();

    return newProject;
  }

  deleteProject = (projectId: string) => {
    if(data === null) return;
    data.projects = data.projects.filter(project => project.id != projectId);
    data.currentProject = null;

    this.save();
  }
}

export default new Storage();
