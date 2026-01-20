import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ServiceMap, Services } from "../../models/service";

export type ServicesState = {
  services: Services;
  loading: boolean;
  message: string;
};

const initialState: ServicesState = {
  services: {},
  loading: false,
  message: "",
};

const servicesSlice = createSlice({
  name: "services",
  initialState,
  reducers: {
    fetchServicesInitiated,
    fetchServicesCompleted,
    fetchServicesError,
  },
});

const { actions, reducer: servicesReducer } = servicesSlice;

export const {
  fetchServicesInitiated: fetchServicesInitiatedAction,
  fetchServicesCompleted: fetchServicesCompletedAction,
  fetchServicesError: fetchServicesErrorAction,
} = actions;

export default servicesReducer;

// ----------------------------
// Reducers
// ----------------------------
function fetchServicesInitiated(state: ServicesState) {
  state.loading = true;
}

function fetchServicesCompleted(
  state: ServicesState,
  action: PayloadAction<{ services: ServiceMap }>
) {
  state.loading = false;
  action.payload.services.forEach((service) => {
    state.services[service.id] = service;
  });
}

function fetchServicesError(
  state: ServicesState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}
