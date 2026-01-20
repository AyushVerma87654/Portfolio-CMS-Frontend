import { all, fork } from "redux-saga/effects";

import aboutSaga from "./aboutSaga";
import skillsSaga from "./skillsSaga";
import projectsSaga from "./projectsSaga";
import blogsSaga from "./blogsSaga";
import experienceSaga from "./experienceSaga";
import testimonialsSaga from "./testimonialsSaga";
import servicesSaga from "./servicesSaga";
import mediaSaga from "./mediaSaga";
import messagesSaga from "./messagesSaga";

function* rootSaga() {
  yield all([
    fork(aboutSaga),
    fork(skillsSaga),
    fork(projectsSaga),
    fork(blogsSaga),
    fork(experienceSaga),
    fork(testimonialsSaga),
    fork(servicesSaga),
    fork(mediaSaga),
    fork(messagesSaga),
  ]);
}

export default rootSaga;
