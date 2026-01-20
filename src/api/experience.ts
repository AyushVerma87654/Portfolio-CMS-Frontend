import instance from "./axios";

export const getExperience = async () =>
  instance.get("/experience").then((res) => res.data);
