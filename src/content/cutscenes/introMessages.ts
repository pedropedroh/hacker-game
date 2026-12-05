import type { Cutscene } from "../../engine/cutscenes/types";

export const introMessages: Cutscene = {
  id: "intro-messages",

  actions: [
    {
      type: "wait",
      duration: 1000,
    },

    {
      type: "sendMessage",
      conversationId: "chat-alice",
      senderId: "alice",
      text: "Você está aí?",
    },

    {
      type: "wait",
      duration: 2000,
    },

    {
      type: "sendMessage",
      conversationId: "chat-alice",
      senderId: "alice",
      text: "Preciso falar com você.",
    },

    {
      type: "wait",
      duration: 2500,
    },

    {
      type: "sendMessage",
      conversationId: "chat-alice",
      senderId: "alice",
      text: "Não faça perguntas.",
    },
  ],
};
