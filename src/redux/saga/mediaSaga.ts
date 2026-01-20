import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchMediaInitiatedAction,
  fetchMediaCompletedAction,
  fetchMediaErrorAction,
} from "../slice/mediaSlice";
import { ResponsePayload } from "../../models/response";
import { MediaMap } from "../../models/media";
import { getErrorMessage } from "../../utils/getErrorMessage";
import { getMedia } from "../../api/media";

function* fetchMediaSaga(): Generator {
  try {
    const response = (yield call(getMedia)) as ResponsePayload<{
      medias: MediaMap;
    }>;
    yield put(fetchMediaCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchMediaErrorAction({ error: getErrorMessage(err) }));
  }
}

function* mediaSaga() {
  yield takeEvery(fetchMediaInitiatedAction, fetchMediaSaga);
}

export default mediaSaga;
