import { createSelector } from "@reduxjs/toolkit";
import { AppState } from "../store";

export const mediaStateSelector = (state: AppState) => state.media;

export const mediasSelector = createSelector(
  [mediaStateSelector],
  (state) => state.medias
);

export const mediaMapSelector = createSelector([mediasSelector], (media) =>
  Object.values(media)
);

export const mediaLoadingSelector = createSelector(
  [mediaStateSelector],
  (state) => state.loading
);

export const mediaMessageSelector = createSelector(
  [mediaStateSelector],
  (state) => state.message
);
