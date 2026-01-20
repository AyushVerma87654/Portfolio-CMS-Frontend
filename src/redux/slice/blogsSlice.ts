import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  BlogMap,
  Blogs,
} from "../../models/blog";

export type BlogsState = {
  blogs: Blogs;
  loading: boolean;
  message: string;
};

const initialState: BlogsState = {
  blogs: {},
  loading: false,
  message: "",
};

const blogsSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    fetchBlogsInitiated,
    fetchBlogsCompleted,
    fetchBlogsError,
  },
});

const { actions, reducer: blogsReducer } = blogsSlice;

export const {
  fetchBlogsInitiated: fetchBlogsInitiatedAction,
  fetchBlogsCompleted: fetchBlogsCompletedAction,
  fetchBlogsError: fetchBlogsErrorAction,
} = actions;

export default blogsReducer;

// ----------------------------
// Reducers
// ----------------------------
function fetchBlogsInitiated(state: BlogsState) {
  state.loading = true;
}

function fetchBlogsCompleted(
  state: BlogsState,
  action: PayloadAction<{ blogs: BlogMap }>
) {
  state.loading = false;
  action.payload.blogs.forEach((blog) => {
    state.blogs[blog.id] = blog;
  });
}

function fetchBlogsError(
  state: BlogsState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
