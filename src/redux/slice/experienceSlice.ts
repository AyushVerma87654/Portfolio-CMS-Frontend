import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ExperienceMap, Experiences } from "../../models/experience";

export type ExperienceState = {
  experiences: Experiences;
  loading: boolean;
  message: string;
};

const initialState: ExperienceState = {
  experiences: {},
  loading: false,
  message: "",
};

const experienceSlice = createSlice({
  name: "experience",
  initialState,
  reducers: {
    fetchExperiencesInitiated,
    fetchExperiencesCompleted,
    fetchExperiencesError,
  },
});

const { actions, reducer: experienceReducer } = experienceSlice;

export const {
  fetchExperiencesInitiated: fetchExperiencesInitiatedAction,
  fetchExperiencesCompleted: fetchExperiencesCompletedAction,
  fetchExperiencesError: fetchExperiencesErrorAction,
} = actions;

export default experienceReducer;

// ----------------------------
// Reducers
// ----------------------------
function fetchExperiencesInitiated(state: ExperienceState) {
  state.loading = true;
}

function fetchExperiencesCompleted(
  state: ExperienceState,
  action: PayloadAction<{ experiences: ExperienceMap }>
) {
  state.loading = false;
  action.payload.experiences.forEach((experience) => {
    state.experiences[experience.id] = experience;
  });
}

function fetchExperiencesError(
  state: ExperienceState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
