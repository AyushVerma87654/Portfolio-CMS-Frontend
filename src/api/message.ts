import { SendMessagePayload } from "../models/message";
import instance from "./axios";

export const sendMessage = async (payload: SendMessagePayload) =>
  instance.post("/message", payload).then((res) => res.data);

export const getMessages = async () =>
  instance.get("/messages").then((res) => res.data);
