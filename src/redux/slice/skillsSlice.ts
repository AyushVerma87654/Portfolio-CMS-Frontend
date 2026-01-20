import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SkillMap, Skills } from "../../models/skill";

export type SkillsState = {
  skills: Skills;
  loading: boolean;
  message: string;
};

const initialState: SkillsState = {
  skills: {},
  loading: false,
  message: "",
};

const skillsSlice = createSlice({
  name: "skills",
  initialState,
  reducers: {
    fetchSkillsInitiated,
    fetchSkillsCompleted,
    fetchSkillsError,
  },
});

const { actions, reducer: skillsReducer } = skillsSlice;

export const {
  fetchSkillsInitiated: fetchSkillsInitiatedAction,
  fetchSkillsCompleted: fetchSkillsCompletedAction,
  fetchSkillsError: fetchSkillsErrorAction,
} = actions;

export default skillsReducer;

// ----------------------------
// Reducer functions
// ----------------------------
function fetchSkillsInitiated(state: SkillsState) {
  state.loading = true;
}

function fetchSkillsCompleted(
  state: SkillsState,
  action: PayloadAction<{ skills: SkillMap }>
) {
  state.loading = false;
  action.payload.skills.forEach((skill) => {
    state.skills[skill.id] = skill;
  });
}

function fetchSkillsError(
  state: SkillsState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
