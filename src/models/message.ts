export type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  updatedAt: string;
};

export type Messages = Record<string, Message>;
export type MessageMap = Message[];

export type SendMessagePayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
