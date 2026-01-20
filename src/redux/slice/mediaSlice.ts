import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MediaMap, Medias } from "../../models/media";

export type MediaState = {
  medias: Medias;
  loading: boolean;
  message: string;
};

const initialState: MediaState = {
  medias: {},
  loading: false,
  message: "",
};

const mediaSlice = createSlice({
  name: "media",
  initialState,
  reducers: {
    fetchMediaInitiated,
    fetchMediaCompleted,
    fetchMediaError,
  },
});

const { actions, reducer: mediaReducer } = mediaSlice;

export const {
  fetchMediaInitiated: fetchMediaInitiatedAction,
  fetchMediaCompleted: fetchMediaCompletedAction,
  fetchMediaError: fetchMediaErrorAction,
} = actions;

export default mediaReducer;

// ----------------------------
// Reducers
// ----------------------------
function fetchMediaInitiated(state: MediaState) {
  state.loading = true;
}

function fetchMediaCompleted(
  state: MediaState,
  action: PayloadAction<{ medias: MediaMap }>
) {
  state.loading = false;
  action.payload.medias.forEach((media) => {
    state.medias[media.id] = media;
  });
}

function fetchMediaError(
  state: MediaState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
