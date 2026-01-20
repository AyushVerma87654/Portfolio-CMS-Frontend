import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchTestimonialsInitiatedAction,
  fetchTestimonialsCompletedAction,
  fetchTestimonialsErrorAction,
} from "../slice/testimonialsSlice";
import { ResponsePayload } from "../../models/response";
import { TestimonialMap } from "../../models/testimonial";
import { getTestimonials } from "../../api/testimonials";
import { getErrorMessage } from "../../utils/getErrorMessage";

function* fetchTestimonialsSaga(): Generator {
  try {
    const response = (yield call(getTestimonials)) as ResponsePayload<{
      testimonials: TestimonialMap;
    }>;
    yield put(fetchTestimonialsCompletedAction(response.responseDetails));
  } catch (err: any) {
    yield put(fetchTestimonialsErrorAction({ error: getErrorMessage(err) }));
  }
}

function* testimonialsSaga() {
  yield takeEvery(fetchTestimonialsInitiatedAction, fetchTestimonialsSaga);
}

export default testimonialsSaga;
