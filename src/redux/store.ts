import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import rootSaga from "./saga/rootSaga";

import aboutReducer from "./slice/aboutSlice";
import skillsReducer from "./slice/skillsSlice";
import projectsReducer from "./slice/projectsSlice";
import blogsReducer from "./slice/blogsSlice";
import experienceReducer from "./slice/experienceSlice";
import testimonialsReducer from "./slice/testimonialsSlice";
import servicesReducer from "./slice/servicesSlice";
import mediaReducer from "./slice/mediaSlice";
import messagesReducer from "./slice/messagesSlice";

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    about: aboutReducer,
    skills: skillsReducer,
    projects: projectsReducer,
    blogs: blogsReducer,
    experience: experienceReducer,
    testimonials: testimonialsReducer,
    services: servicesReducer,
    media: mediaReducer,
    messages: messagesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(sagaMiddleware),
  devTools: true,
});

sagaMiddleware.run(rootSaga);

export type AppState = ReturnType<typeof store.getState>;

export default store;
