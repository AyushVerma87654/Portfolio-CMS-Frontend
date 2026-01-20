import { createSelector } from "@reduxjs/toolkit";
import { AppState } from "../store";

export const messagesStateSelector = (state: AppState) => state.messages;

export const messagesSelector = createSelector(
  [messagesStateSelector],
  (state) => state.messages
);

export const messagesMapSelector = createSelector(
  [messagesSelector],
  (messages) => Object.values(messages)
);

export const messagesLoadingSelector = createSelector(
  [messagesStateSelector],
  (state) => state.loading
);

export const messagesMessageSelector = createSelector(
  [messagesStateSelector],
  (state) => state.message
);
