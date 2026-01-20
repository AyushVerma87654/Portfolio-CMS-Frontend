import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MessageMap, Messages, SendMessagePayload } from "../../models/message";

export type MessagesState = {
  messages: Messages;
  loading: boolean;
  message: string;
};

const initialState: MessagesState = {
  messages: {},
  loading: false,
  message: "",
};

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    fetchMessagesInitiated,
    fetchMessagesCompleted,
    fetchMessagesError,
    createMessageInitiated,
    createMessageCompleted,
    createMessageError,
  },
});

const { actions, reducer: messagesReducer } = messagesSlice;

export const {
  fetchMessagesInitiated: fetchMessagesInitiatedAction,
  fetchMessagesCompleted: fetchMessagesCompletedAction,
  fetchMessagesError: fetchMessagesErrorAction,
  createMessageInitiated: createMessageInitiatedAction,
  createMessageCompleted: createMessageCompletedAction,
  createMessageError: createMessageErrorAction,
} = actions;

export default messagesReducer;

// ----------------------------
// Reducers
// ----------------------------
function fetchMessagesInitiated(state: MessagesState) {
  state.loading = true;
}

function fetchMessagesCompleted(
  state: MessagesState,
  action: PayloadAction<{ messages: MessageMap }>
) {
  state.loading = false;
  action.payload.messages.forEach((message) => {
    state.messages[message.id] = message;
  });
}

function fetchMessagesError(
  state: MessagesState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function createMessageInitiated(
  state: MessagesState,
  _action: PayloadAction<{ message: SendMessagePayload }>
) {
  state.loading = true;
}

function createMessageCompleted(
  state: MessagesState,
  action: PayloadAction<{ message: string }>
) {
  state.loading = false;
  state.message = action.payload.message;
}

function createMessageError(
  state: MessagesState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
