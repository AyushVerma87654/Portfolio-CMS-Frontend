import instance from "./axios";

export const getAbout = async () =>
  instance.get("/about").then((res) => res.data);
