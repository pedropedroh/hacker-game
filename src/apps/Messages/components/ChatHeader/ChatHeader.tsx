import { useState } from "react";
import type { Contact } from "../../../../engine/messages/types";
import "./ChatHeader.css";

interface Props {
  contact: Contact;
  readOnly?: boolean;
}

export function ChatHeader({ contact, readOnly }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="chat-header">
        <img
          className="chat-avatar"
          src={contact.avatar}
          alt={contact.name}
          onClick={readOnly ? undefined : () => setIsOpen(true)}
        />

        <div className="chat-info">
          <strong>{contact.name}</strong>
          {!readOnly && <span>online</span>}
        </div>
      </header>

      {isOpen && (
        <div className="image-modal" onClick={() => setIsOpen(false)}>
          <div
            className="image-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="image-modal-close"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            <img
              src={contact.avatar}
              alt={contact.name}
              className="image-modal-content"
            />
          </div>
        </div>
      )}
    </>
  );
}
