import { useEffect, useState } from "react";
import type { DesktopAppProps } from "../../engine/apps/types";
import { emitEvent } from "../../engine/events/eventBus";
import { MessagesLayout } from "./MessagesLayout";
import { useMessages } from "./hooks/useConversation";

export function Messages({ desktopId, conversations }: DesktopAppProps) {
  const { conversationPreviews } = useMessages();
  const previews = conversations ?? conversationPreviews;
  const [selectedId, setSelectedId] = useState(previews[0]?.conversation.id);

  useEffect(() => {
    emitEvent({ type: "app.opened", appId: "messages", desktopId });
  }, [desktopId]);

  return (
    <MessagesLayout
      conversations={previews}
      selectedConversationId={selectedId}
      onSelect={setSelectedId}
      viewerId={desktopId === "boss" ? "boss" : "player"}
    />
  );
}
