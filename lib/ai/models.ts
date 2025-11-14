export const DEFAULT_CHAT_MODEL: string = "chat-model";

export type ChatModel = {
  id: string;
  name: string;
  description: string;
};

export const chatModels: ChatModel[] = [
  {
    id: "chat-model",
    name: "Version 1",
    description: "Version tested and optimized for chat",
  },
  // {
  //   id: "chat-model-reasoning",
  //   name: "Grok Reasoning",
  //   description:
  //     "Uses advanced chain-of-thought reasoning for complex problems",
  // },
];
