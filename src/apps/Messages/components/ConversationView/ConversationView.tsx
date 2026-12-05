import { useEffect, useRef } from "react";

import type { Contact, Conversation } from "../../../../engine/messages/types";
import { useCutsceneStore } from "../../../../engine/cutscenes/cutsceneStore";

import "./ConversationView.css";

import { ChatHeader } from "../ChatHeader/ChatHeader";
import { MessageBubble } from "../MessageBubble/MessageBubble";

interface Props {
  conversation?: Conversation;
  contact?: Contact;
}

export function ConversationView({ conversation, contact }: Props) {
  const messagesRef = useRef<HTMLElement>(null);

  const isPlaying = useCutsceneStore((state) => state.isPlaying);
  const isTyping = useCutsceneStore((state) => state.isTyping);

  useEffect(() => {
    if (!isPlaying || !messagesRef.current) {
      return;
    }

    const messages = messagesRef.current;

    requestAnimationFrame(() => {
      messages.scrollTop = messages.scrollHeight;
    });
  }, [conversation?.messages.length, isPlaying, isTyping]);

  if (!conversation || !contact) {
    return (
      <main className="conversation-view empty">Selecione uma conversa</main>
    );
  }

  return (
    <main className="conversation-view">
      <ChatHeader contact={contact} />

      <section ref={messagesRef} className="messages scrollable">
        {conversation.messages.map((message, index) => {
          const previous = conversation.messages[index - 1];

          const startsGroup = previous?.senderId !== message.senderId;

          return (
            <MessageBubble
              key={message.id}
              message={message}
              startsGroup={startsGroup}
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
    </main>
  );
}
