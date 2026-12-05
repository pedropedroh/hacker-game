import type { ConversationPreview } from "../../../../engine/messages/types";
import { ConversationListItem } from "../ConversationListItem/ConversationListItem";
import "./ConversationList.css";

interface Props {
  conversations: ConversationPreview[];

  selectedConversationId?: string;

  onSelect(conversationId: string): void;
}

export function ConversationList({
  conversations,
  selectedConversationId,
  onSelect,
}: Props) {
  return (
    <aside className="conversation-list scrollable">
      {conversations.map(({ conversation, contact }) => (
        <ConversationListItem
          key={conversation.id}
          conversation={conversation}
          contact={contact}
          selected={conversation.id === selectedConversationId}
          onClick={() => onSelect(conversation.id)}
        />
      ))}
    </aside>
  );
}
