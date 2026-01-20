import { PayloadAction } from "@reduxjs/toolkit";
import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchMessagesInitiatedAction,
  createMessageInitiatedAction,
  fetchMessagesCompletedAction,
  createMessageCompletedAction,
  fetchMessagesErrorAction,
  createMessageErrorAction,
} from "../slice/messagesSlice";
import { ResponsePayload } from "../../models/response";
import { MessageMap, SendMessagePayload } from "../../models/message";
import { getMessages, sendMessage } from "../../api/message";
import { getErrorMessage } from "../../utils/getErrorMessage";

function* fetchMessagesSaga(): Generator {
  try {
    const response = (yield call(getMessages)) as ResponsePayload<{
      messages: MessageMap;
    }>;
    yield put(fetchMessagesCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchMessagesErrorAction({ error: getErrorMessage(err) }));
  }
}

function* createMessageSaga(
  action: PayloadAction<{ message: SendMessagePayload }>
): Generator {
  try {
    const response = (yield call(
      sendMessage,
      action.payload.message
    )) as ResponsePayload<{ message: string }>;
    yield put(createMessageCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(createMessageErrorAction({ error: getErrorMessage(err) }));
  }
}

function* messagesSaga() {
  yield takeEvery(fetchMessagesInitiatedAction, fetchMessagesSaga);
  yield takeEvery(createMessageInitiatedAction, createMessageSaga);
}

export default messagesSaga;
