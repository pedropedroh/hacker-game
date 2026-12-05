import type { Message } from "../../../../engine/messages/types";
import "./MessageBubble.css";

interface Props {
  message: Message;

  startsGroup: boolean;
  onOpenLink?(): void;
}

export function MessageBubble({ message, startsGroup, onOpenLink }: Props) {
  const isMine = message.senderId === "player";

  return (
    <article
      className={["message-row", isMine && "mine", startsGroup && "starts-group"].filter(Boolean).join(" ")}
    >
      <div className="message-bubble">
        {message.type === "link" && onOpenLink ? (
          <button className="message-link" onClick={onOpenLink}>{message.text} ↗</button>
        ) : <p>{message.text}</p>}

        <time>
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
        {message.checks && (
          <span className="message-checks" role="img" aria-label={message.checks === 2 ? "Enviada e recebida" : "Enviada"}>
            {message.checks === 2 ? "✓✓" : "✓"}
          </span>
        )}
      </div>
    </article>
  );
}
