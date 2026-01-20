import instance from "./axios";

export const getServices = async () =>
  instance.get("/services").then((res) => res.data);
