import type { ReactNode } from "react";
import type { ConversationPreview } from "../../engine/messages/types";
import { ConversationList } from "./components/ConversationList/ConversationList";
import { ConversationView } from "./components/ConversationView/ConversationView";
import "./Messages.css";

interface Props {
  conversations: ConversationPreview[];
  selectedConversationId?: string;
  onSelect(id: string): void;
  locked?: boolean;
  unreadId?: string;
  footer?: ReactNode;
  onOpenLink?(): void;
}

export function MessagesLayout({
  conversations,
  selectedConversationId,
  onSelect,
  locked,
  unreadId,
  footer,
  onOpenLink,
}: Props) {
  const selected = conversations.find(({ conversation }) => conversation.id === selectedConversationId);

  return (
    <div className="messages-app">
      <ConversationList
        conversations={conversations}
        selectedConversationId={selectedConversationId}
        onSelect={onSelect}
        locked={locked}
        enabledId={unreadId}
        unreadId={unreadId}
        title={locked ? "Conversas" : undefined}
      />
      <ConversationView
        conversation={selected?.conversation}
        contact={selected?.contact}
        readOnlyHeader={locked}
        emptyText={locked ? "Aguardando novas mensagens…" : undefined}
        footer={footer}
        onOpenLink={onOpenLink}
      />
    </div>
  );
}
