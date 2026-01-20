import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchSkillsInitiatedAction,
  fetchSkillsCompletedAction,
  fetchSkillsErrorAction,
} from "../slice/skillsSlice";
import { SkillMap } from "../../models/skill";
import { getSkills } from "../../api/skills";
import { getErrorMessage } from "../../utils/getErrorMessage";
import { ResponsePayload } from "../../models/response";

function* fetchSkillsSaga(): Generator {
  try {
    const response = (yield call(getSkills)) as ResponsePayload<{
      skills: SkillMap;
    }>;
    yield put(fetchSkillsCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchSkillsErrorAction({ error: getErrorMessage(err) }));
  }
}

function* skillsSaga() {
  yield takeEvery(fetchSkillsInitiatedAction, fetchSkillsSaga);
}

export default skillsSaga;
