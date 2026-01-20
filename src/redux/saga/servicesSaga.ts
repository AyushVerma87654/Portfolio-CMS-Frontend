import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchServicesInitiatedAction,
  fetchServicesCompletedAction,
  fetchServicesErrorAction,
} from "../slice/servicesSlice";
import { ResponsePayload } from "../../models/response";
import { ServiceMap } from "../../models/service";
import { getServices } from "../../api/services";
import { getErrorMessage } from "../../utils/getErrorMessage";

function* fetchServicesSaga(): Generator {
  try {
    const response = (yield call(getServices)) as ResponsePayload<{
      services: ServiceMap;
    }>;
    yield put(fetchServicesCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchServicesErrorAction({ error: getErrorMessage(err) }));
  }
}

function* servicesSaga() {
  yield takeEvery(fetchServicesInitiatedAction, fetchServicesSaga);
}

export default servicesSaga;
