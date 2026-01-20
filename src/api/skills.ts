import instance from "./axios";

export const getSkills = async () =>
  instance.get("/skills").then((res) => res.data);
