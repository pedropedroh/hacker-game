import { useEffect } from "react";
import { emitEvent } from "../../engine/events/eventBus";
import { MessagesLayout } from "./MessagesLayout";
import { useMessages } from "./hooks/useConversation";

export function Messages() {
  const { conversationPreviews, selectedConversationId, setSelectedConversationId } = useMessages();

  useEffect(() => {
    emitEvent({ type: "app.opened", appId: "messages" });
  }, []);

  return (
    <MessagesLayout
      conversations={conversationPreviews}
      selectedConversationId={selectedConversationId}
      onSelect={setSelectedConversationId}
    />
  );
}
