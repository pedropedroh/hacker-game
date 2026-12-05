import type { Contact, Conversation } from "../../../../engine/messages/types";
import "./ConversationListItem.css";

interface Props {
  contact: Contact;

  conversation: Conversation;

  selected: boolean;

  onClick(): void;
}

export function ConversationListItem({
  contact,
  conversation,
  selected,
  onClick,
}: Props) {
  const lastMessage = conversation.messages.at(-1);

  return (
    <button
      className={`conversation-list-item ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <img
        className="conversation-avatar"
        src={contact.avatar}
        alt={contact.name}
      />

      <div className="content">
        <strong>{contact.name}</strong>

        <span>{lastMessage?.text}</span>
      </div>
    </button>
  );
}
