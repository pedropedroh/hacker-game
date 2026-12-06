import type { ReactNode } from "react";
import { Desktop } from "../../components/Desktop/Desktop";
import type { DesktopId } from "../../content/desktops/desktops";
import type { RemoteAccessControls } from "../../engine/apps/types";
import type { ConversationPreview } from "../../engine/messages/types";
import "./GameSession.css";

interface Props {
  desktopId: DesktopId;
  onReturn(): void;
  localConversations: ConversationPreview[];
  bossConversations: ConversationPreview[];
  remoteAccess: RemoteAccessControls;
  overlay?: ReactNode;
}

export function GameSession({ desktopId, onReturn, localConversations, bossConversations, remoteAccess, overlay }: Props) {
  const conversations = desktopId === "local" ? localConversations : bossConversations;

  return (
    <div className="game-session">
      <Desktop
        desktopId={desktopId}
        onReturn={onReturn}
        conversations={conversations}
        remoteAccess={remoteAccess}
        locked={Boolean(overlay)}
      />
      {overlay}
    </div>
  );
}
