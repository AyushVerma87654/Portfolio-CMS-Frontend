import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchAboutInitiatedAction,
  fetchAboutCompletedAction,
  fetchAboutErrorAction,
} from "../slice/aboutSlice";
import { About } from "../../models/about";
import { getErrorMessage } from "../../utils/getErrorMessage";
import { ResponsePayload } from "../../models/response";
import { getAbout } from "../../api/about";

function* fetchAboutSaga(): Generator {
  try {
    const response = (yield call(getAbout)) as ResponsePayload<{
      about: About;
    }>;
    yield put(fetchAboutCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchAboutErrorAction({ error: getErrorMessage(err) }));
  }
}

function* aboutSaga() {
  yield takeEvery(fetchAboutInitiatedAction, fetchAboutSaga);
}

export default aboutSaga;
