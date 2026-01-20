import instance from "./axios";

export const getTestimonials = async () =>
  instance.get("/testimonials").then((res) => res.data);
