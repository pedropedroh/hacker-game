import type { Conversation } from "../../engine/messages/types";

export const conversations: Conversation[] = [
  {
    id: "chat-alice",
    participantIds: ["player", "alice"],
    messages: [
      {
        id: "1",
        senderId: "alice",
        type: "text",
        text: "Conseguiu entrar?",
        timestamp: "2026-03-02T14:00:00",
      },
      {
        id: "2",
        senderId: "player",
        type: "text",
        text: "Ainda não.",
        timestamp: "2026-03-02T14:03:00",
      },
      {
        id: "3",
        senderId: "alice",
        type: "text",
        text: "A senha antiga não funciona mais.",
        timestamp: "2026-03-02T14:05:00",
      },
    ],
  },
  {
    id: "chat-bob",
    participantIds: ["player", "bob"],
    messages: [
      {
        id: "1",
        senderId: "bob",
        type: "text",
        text: "Você viu aquele servidor novo?",
        timestamp: "2026-03-02T10:20:00",
      },
      {
        id: "2",
        senderId: "player",
        type: "text",
        text: "Ainda não tive acesso.",
        timestamp: "2026-03-02T10:25:00",
      },
      {
        id: "3",
        senderId: "bob",
        type: "text",
        text: "Vou mandar as credenciais depois.",
        timestamp: "2026-03-02T10:27:00",
      },
    ],
  },
  {
    id: "chat-diana",
    participantIds: ["player", "diana"],
    messages: [
      {
        id: "1",
        senderId: "diana",
        type: "text",
        text: "Não esquece da reunião às 15h.",
        timestamp: "2026-03-02T09:00:00",
      },
      {
        id: "2",
        senderId: "player",
        type: "text",
        text: "Pode deixar.",
        timestamp: "2026-03-02T09:02:00",
      },
    ],
  },
  {
    id: "chat-mike",
    participantIds: ["player", "mike"],
    messages: [
      {
        id: "1",
        senderId: "mike",
        type: "text",
        text: "Cara, isso vai dar problema...",
        timestamp: "2026-03-01T22:15:00",
      },
      {
        id: "2",
        senderId: "player",
        type: "text",
        text: "Relaxa, ninguém vai perceber.",
        timestamp: "2026-03-01T22:18:00",
      },
      {
        id: "3",
        senderId: "mike",
        type: "text",
        text: "Espero que você esteja certo.",
        timestamp: "2026-03-01T22:20:00",
      },
    ],
  },
];
