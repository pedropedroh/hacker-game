import { useEffect, useRef, useState } from "react";
import { desktops, type DesktopId } from "../../content/desktops/desktops";
import type { RemoteAccessControls } from "../../engine/apps/types";
import type { ConversationPreview } from "../../engine/messages/types";
import { AppIcon } from "../AppIcon/AppIcon";
import { DesktopIcons } from "../DesktopIcons/DesktopIcons";
import { Taskbar } from "../Taskbar/Taskbar";
import { WindowManager } from "../WindowManager/WindowManager";
import "./Desktop.css";

interface Props {
  desktopId: DesktopId;
  onReturn(): void;
  conversations?: ConversationPreview[];
  remoteAccess?: RemoteAccessControls;
  locked?: boolean;
}

export function Desktop({ desktopId, onReturn, conversations, remoteAccess, locked }: Props) {
  const surface = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const desktop = desktops[desktopId];

  useEffect(() => {
    const element = surface.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width: Math.floor(width), height: Math.floor(height) });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="desktop" data-desktop={desktopId}>
      <header className="desktop-session-header" inert={locked}>
        <div className="desktop-session-label">
          <AppIcon kind={desktopId === "local" ? "orbit" : "remoteAccess"} />
          {desktopId === "boss" ? "Acesso remoto" : desktop.description}
        </div>
        <h1>{desktop.name}</h1>
        {desktopId !== "local" && (
          <button type="button" className="desktop-back" onClick={onReturn}>
            Voltar ao meu computador
          </button>
        )}
      </header>
      <div className="desktop-surface" ref={surface} inert={locked}>
        <DesktopIcons desktopId={desktopId} />
        {size.width > 0 && size.height > 0 && (
          <WindowManager desktopId={desktopId} size={size} conversations={conversations} remoteAccess={remoteAccess} />
        )}
      </div>
      <Taskbar desktopId={desktopId} locked={locked} />
    </main>
  );
}
