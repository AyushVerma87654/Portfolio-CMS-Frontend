import { ExperienceMap } from "./../../models/experience";
import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchExperiencesInitiatedAction,
  fetchExperiencesCompletedAction,
  fetchExperiencesErrorAction,
} from "../slice/experienceSlice";
import { ResponsePayload } from "../../models/response";
import { getErrorMessage } from "../../utils/getErrorMessage";
import { getExperience } from "../../api/experience";

function* fetchExperienceSaga(): Generator {
  try {
    const response = (yield call(getExperience)) as ResponsePayload<{
      experiences: ExperienceMap;
    }>;
    yield put(fetchExperiencesCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchExperiencesErrorAction({ error: getErrorMessage(err) }));
  }
}

function* experienceSaga() {
  yield takeEvery(fetchExperiencesInitiatedAction, fetchExperienceSaga);
}

export default experienceSaga;
