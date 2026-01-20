import instance from "./axios";

export const getProjects = async () =>
  instance.get("/projects").then((res) => res.data);
