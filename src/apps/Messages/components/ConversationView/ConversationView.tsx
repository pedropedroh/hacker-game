import { useEffect, useRef, type ReactNode } from "react";

import type { Contact, Conversation } from "../../../../engine/messages/types";
import { useCutsceneStore } from "../../../../engine/cutscenes/cutsceneStore";

import "./ConversationView.css";

import { ChatHeader } from "../ChatHeader/ChatHeader";
import { MessageComposer } from "../MessageComposer/MessageComposer";
import { MessageBubble } from "../MessageBubble/MessageBubble";

interface Props {
  conversation?: Conversation;
  contact?: Contact;
  readOnlyHeader?: boolean;
  footer?: ReactNode;
  emptyText?: string;
  onOpenLink?(): void;
  viewerId?: string;
}

export function ConversationView({ conversation, contact, readOnlyHeader, footer, emptyText = "Selecione uma conversa", onOpenLink, viewerId }: Props) {
  const messagesRef = useRef<HTMLElement>(null);

  const isPlaying = useCutsceneStore((state) => state.isPlaying);
  const isTyping = useCutsceneStore((state) => state.isTyping);

  useEffect(() => {
    if (!messagesRef.current) {
      return;
    }

    const messages = messagesRef.current;

    const frame = requestAnimationFrame(() => {
      messages.scrollTop = messages.scrollHeight;
    });
    return () => cancelAnimationFrame(frame);
  }, [conversation?.id, conversation?.messages.length, isPlaying, isTyping]);

  return (
    <section className="conversation-view" aria-label={contact?.name ?? "Mensagens"}>
      {contact && <ChatHeader contact={contact} readOnly={readOnlyHeader} />}

      <section ref={messagesRef} className="messages scrollable" role="log" aria-label="Histórico da conversa">
        {!conversation && <p className="empty-chat">{emptyText}</p>}
        {conversation?.messages.map((message, index) => {
          const previous = conversation.messages[index - 1];

          const startsGroup = previous?.senderId !== message.senderId;

          return (
            <MessageBubble
              key={message.id}
              message={message}
              startsGroup={startsGroup}
              onOpenLink={onOpenLink}
              viewerId={viewerId}
            />
          );
        })}

        {isTyping && (
          <div className="typing-indicator">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </div>
        )}
      </section>
      <div className="conversation-footer">{footer ?? <MessageComposer />}</div>
    </section>
  );
}
