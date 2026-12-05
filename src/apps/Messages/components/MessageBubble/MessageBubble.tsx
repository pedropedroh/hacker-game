import clsx from "clsx";
import type { Message } from "../../../../engine/messages/types";
import "./MessageBubble.css";

interface Props {
  message: Message;

  startsGroup: boolean;
}

export function MessageBubble({ message, startsGroup }: Props) {
  const isMine = message.senderId === "player";

  return (
    <article
      className={clsx(
        "message-row",
        isMine && "mine",
        startsGroup && "starts-group",
      )}
    >
      <div className="message-bubble">
        <p>{message.text}</p>

        <time>
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
      </div>
    </article>
  );
}
