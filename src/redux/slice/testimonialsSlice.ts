import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TestimonialMap, Testimonials } from "../../models/testimonial";

export type TestimonialsState = {
  testimonials: Testimonials;
  loading: boolean;
  message: string;
};

const initialState: TestimonialsState = {
  testimonials: {},
  loading: false,
  message: "",
};

const testimonialsSlice = createSlice({
  name: "testimonials",
  initialState,
  reducers: {
    fetchTestimonialsInitiated,
    fetchTestimonialsCompleted,
    fetchTestimonialsError,
  },
});

const { actions, reducer: testimonialsReducer } = testimonialsSlice;

export const {
  fetchTestimonialsInitiated: fetchTestimonialsInitiatedAction,
  fetchTestimonialsCompleted: fetchTestimonialsCompletedAction,
  fetchTestimonialsError: fetchTestimonialsErrorAction,
} = actions;

export default testimonialsReducer;

// ----------------------------
// Reducers
// ----------------------------
function fetchTestimonialsInitiated(state: TestimonialsState) {
  state.loading = true;
}

function fetchTestimonialsCompleted(
  state: TestimonialsState,
  action: PayloadAction<{ testimonials: TestimonialMap }>
) {
  state.loading = false;
  action.payload.testimonials.forEach((testimonial) => {
    state.testimonials[testimonial.id] = testimonial;
  });
}

function fetchTestimonialsError(
  state: TestimonialsState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
