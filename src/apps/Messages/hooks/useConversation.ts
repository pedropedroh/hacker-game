import { useMemo, useState } from "react";

import { getContacts } from "../../../engine/messages/repository";
import { useMessagesStore } from "../../../engine/messages/messageStore";
import type { ConversationPreview } from "../../../engine/messages/types";

export function useMessages() {
  const contacts = getContacts();

  const conversations = useMessagesStore((state) => state.conversations);

  const [selectedConversationId, setSelectedConversationId] = useState(
    conversations[0]?.id,
  );

  const selectedConversation = useMemo(
    () =>
      conversations.find(
        (conversation) => conversation.id === selectedConversationId,
      ),
    [conversations, selectedConversationId],
  );

  const selectedContact = useMemo(() => {
    if (!selectedConversation) {
      return undefined;
    }

    const contactId = selectedConversation.participantIds.find(
      (id) => id !== "player",
    );

    return contacts.find((contact) => contact.id === contactId);
  }, [contacts, selectedConversation]);

  const conversationPreviews = useMemo(() => {
    return conversations
      .map((conversation) => {
        const contactId = conversation.participantIds.find(
          (id) => id !== "player",
        );

        const contact = contacts.find((contact) => contact.id === contactId);

        if (!contact) {
          return undefined;
        }

        return {
          conversation,
          contact,
        };
      })
      .filter(
        (preview): preview is ConversationPreview => preview !== undefined,
      );
  }, [contacts, conversations]);

  return {
    contacts,
    conversations,

    selectedConversation,
    selectedContact,

    selectedConversationId,

    setSelectedConversationId,

    conversationPreviews,
  };
}
