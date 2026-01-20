import instance from "./axios";

export const getMedia = async () =>
  instance.get("/media").then((res) => res.data);
