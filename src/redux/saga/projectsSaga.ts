import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchProjectsInitiatedAction,
  fetchProjectsCompletedAction,
  fetchProjectsErrorAction,
} from "../slice/projectsSlice";
import { ResponsePayload } from "../../models/response";
import { Project } from "../../models/project";
import { getProjects } from "../../api/projects";
import { getErrorMessage } from "../../utils/getErrorMessage";

function* fetchProjectsSaga(): Generator {
  try {
    const response = (yield call(getProjects)) as ResponsePayload<{
      projects: Project[];
    }>;
    yield put(fetchProjectsCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchProjectsErrorAction({ error: getErrorMessage(err) }));
  }
}

function* projectsSaga() {
  yield takeEvery(fetchProjectsInitiatedAction, fetchProjectsSaga);
}

export default projectsSaga;
