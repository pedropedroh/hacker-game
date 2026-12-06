import { useRef } from "react";
import type { Contact } from "../../../../engine/messages/types";
import "./ChatHeader.css";

interface Props {
  contact: Contact;
  readOnly?: boolean;
}

export function ChatHeader({ contact, readOnly }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const avatar = <img className="chat-avatar" src={contact.avatar} alt="" />;

  return (
    <>
      <header className="chat-header">
        {readOnly ? avatar : (
          <button
            type="button"
            className="chat-avatar-button"
            aria-label={`Ampliar foto de ${contact.name}`}
            onClick={() => dialog.current?.showModal()}
          >
            {avatar}
          </button>
        )}

        <div className="chat-info">
          <strong>{contact.name}</strong>
          {!readOnly && <span>online</span>}
        </div>
      </header>

      {!readOnly && (
        <dialog
          ref={dialog}
          className="image-modal"
          aria-label={`Foto de ${contact.name}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <header className="image-modal-header">
            <strong>{contact.name}</strong>
            <button
              type="button"
              className="image-modal-close"
              aria-label="Fechar foto"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </header>
          <img
            src={contact.avatar}
            alt={contact.avatarDescription ?? `Foto de perfil de ${contact.name}`}
            className="image-modal-content"
          />
        </dialog>
      )}
    </>
  );
}
