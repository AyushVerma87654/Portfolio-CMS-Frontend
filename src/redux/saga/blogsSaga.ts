import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchBlogsInitiatedAction,
  fetchBlogsCompletedAction,
  fetchBlogsErrorAction,
} from "../slice/blogsSlice";
import { ResponsePayload } from "../../models/response";
import { getErrorMessage } from "../../utils/getErrorMessage";
import { getBlogs } from "../../api/blogs";
import { BlogMap } from "../../models/blog";

function* fetchBlogsSaga(): Generator {
  try {
    const response = (yield call(getBlogs)) as ResponsePayload<{
      blogs: BlogMap;
    }>;
    yield put(fetchBlogsCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchBlogsErrorAction({ error: getErrorMessage(err) }));
  }
}

function* blogsSaga() {
  yield takeEvery(fetchBlogsInitiatedAction, fetchBlogsSaga);
}

export default blogsSaga;
