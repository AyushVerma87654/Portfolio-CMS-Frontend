import instance from "./axios";

export const getBlogs = async () =>
  instance.get("/blogs").then((res) => res.data);
