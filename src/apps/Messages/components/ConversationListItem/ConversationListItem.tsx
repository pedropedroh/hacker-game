import type { Contact, Conversation } from "../../../../engine/messages/types";
import "./ConversationListItem.css";

interface Props {
  contact: Contact;

  conversation: Conversation;

  selected: boolean;

  onClick(): void;
  disabled?: boolean;
  unread?: boolean;
}

export function ConversationListItem({
  contact,
  conversation,
  selected,
  onClick,
  disabled,
  unread,
}: Props) {
  const lastMessage = conversation.messages.at(-1);

  return (
    <button
      className={`conversation-list-item ${selected ? "selected" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-current={selected || undefined}
      data-unread={unread || undefined}
    >
      <img
        className="conversation-avatar"
        src={contact.avatar}
        alt=""
      />

      <div className="content">
        <strong>{contact.name}</strong>

        <span>{lastMessage?.text}</span>
      </div>
      {unread && <span className="unread-count" aria-label="1 mensagem não lida">1</span>}
    </button>
  );
}
