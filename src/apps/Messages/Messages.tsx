import { useEffect } from "react";
import { emitEvent } from "../../engine/events/eventBus";
import "./Messages.css";

import { ConversationList } from "./components/ConversationList/ConversationList";
import { ConversationView } from "./components/ConversationView/ConversationView";
import { useMessages } from "./hooks/useConversation";

export function Messages() {
  const {
    conversationPreviews,
    selectedConversation,
    selectedContact,
    selectedConversationId,
    setSelectedConversationId,
  } = useMessages();

  useEffect(() => {
    emitEvent({
      type: "app.opened",
      appId: "messages",
    });
  }, []);

  return (
    <div className="messages-app">
      <ConversationList
        conversations={conversationPreviews}
        selectedConversationId={selectedConversationId}
        onSelect={setSelectedConversationId}
      />

      <ConversationView
        conversation={selectedConversation}
        contact={selectedContact}
      />
    </div>
  );
}
