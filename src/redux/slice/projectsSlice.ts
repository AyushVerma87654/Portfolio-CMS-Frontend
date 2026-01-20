import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProjectMap, Projects } from "../../models/project";

export type ProjectsState = {
  projects: Projects;
  loading: boolean;
  message: string;
};

const initialState: ProjectsState = {
  projects: {},
  loading: false,
  message: "",
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    fetchProjectsInitiated,
    fetchProjectsCompleted,
    fetchProjectsError,
  },
});

const { actions, reducer: projectsReducer } = projectsSlice;

export const {
  fetchProjectsInitiated: fetchProjectsInitiatedAction,
  fetchProjectsCompleted: fetchProjectsCompletedAction,
  fetchProjectsError: fetchProjectsErrorAction,
} = actions;

export default projectsReducer;

// ----------------------------
// Reducers
// ----------------------------
function fetchProjectsInitiated(state: ProjectsState) {
  state.loading = true;
}

function fetchProjectsCompleted(
  state: ProjectsState,
  action: PayloadAction<{ projects: ProjectMap }>
) {
  state.loading = false;
  action.payload.projects.forEach((project) => {
    state.projects[project.id] = project;
  });
}

function fetchProjectsError(
  state: ProjectsState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
