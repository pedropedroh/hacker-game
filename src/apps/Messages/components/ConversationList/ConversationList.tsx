import type { ConversationPreview } from "../../../../engine/messages/types";
import { ConversationListItem } from "../ConversationListItem/ConversationListItem";
import "./ConversationList.css";

interface Props {
  conversations: ConversationPreview[];

  selectedConversationId?: string;

  onSelect(conversationId: string): void;
  enabledId?: string;
  locked?: boolean;
  unreadId?: string;
  title?: string;
}

export function ConversationList({
  conversations,
  selectedConversationId,
  onSelect,
  enabledId,
  locked,
  unreadId,
  title,
}: Props) {
  return (
    <aside className="conversation-list scrollable" aria-label="Conversas">
      {title && <h2>{title}</h2>}
      {conversations.map(({ conversation, contact }) => (
        <ConversationListItem
          key={conversation.id}
          conversation={conversation}
          contact={contact}
          selected={conversation.id === selectedConversationId}
          disabled={locked && conversation.id !== enabledId}
          unread={conversation.id === unreadId}
          onClick={() => onSelect(conversation.id)}
        />
      ))}
    </aside>
  );
}
