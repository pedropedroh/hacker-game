import { create } from "zustand";

import type { Conversation, Message } from "./types";
import { getConversations } from "./repository";

interface MessagesStore {
  conversations: Conversation[];

  sendMessage(conversationId: string, message: Message): void;
}

export const useMessagesStore = create<MessagesStore>((set) => ({
  conversations: getConversations(),

  sendMessage(conversationId, message) {
    set((state) => ({
      conversations: state.conversations.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              messages: [...conversation.messages, message],
            }
          : conversation,
      ),
    }));
  },
}));
