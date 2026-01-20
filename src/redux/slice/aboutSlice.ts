import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { About } from "../../models/about";

export type AboutState = {
  about: About;
  loading: boolean;
  message: string;
};

const initialState: AboutState = {
  about: {
    id: "",
    imageUrl: "",
    content: "",
    createdAt: "",
    updatedAt: "",
  },
  loading: false,
  message: "",
};

const aboutSlice = createSlice({
  name: "about",
  initialState,
  reducers: {
    fetchAboutInitiated,
    fetchAboutCompleted,
    fetchAboutError,
  },
});

const { actions, reducer: aboutReducer } = aboutSlice;

export const {
  fetchAboutInitiated: fetchAboutInitiatedAction,
  fetchAboutCompleted: fetchAboutCompletedAction,
  fetchAboutError: fetchAboutErrorAction,
} = actions;

export default aboutReducer;

// ----------------------------
// Reducer functions
// ----------------------------
function fetchAboutInitiated(state: AboutState) {
  state.loading = true;
}

function fetchAboutCompleted(
  state: AboutState,
  action: PayloadAction<{ about: About }>
) {
  state.loading = false;
  state.about = action.payload.about;
}

function fetchAboutError(
  state: AboutState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
