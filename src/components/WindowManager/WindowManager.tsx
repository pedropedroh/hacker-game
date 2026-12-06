import { useShallow } from "zustand/react/shallow";
import type { DesktopId } from "../../content/desktops/desktops";
import { getApp } from "../../engine/apps/registry";
import type { RemoteAccessControls } from "../../engine/apps/types";
import type { ConversationPreview } from "../../engine/messages/types";
import { useWindowStore } from "../../engine/window/windowStore";
import { Window } from "../Window/Window";

interface Props {
  desktopId: DesktopId;
  size: { width: number; height: number };
  conversations?: ConversationPreview[];
  remoteAccess?: RemoteAccessControls;
}

export function WindowManager({ desktopId, size, conversations, remoteAccess }: Props) {
  const windows = useWindowStore(useShallow((state) => state.windows.filter((window) => window.desktopId === desktopId)));

  return (
    <>
      {windows.map((window) => {
        const app = getApp(window.appId);
        const Component = app.component;

        return (
          <Window
            key={window.id}
            window={window}
            title={app.title}
            icon={app.id}
            bounds={size}
            contentMinHeight={window.appId === "remoteAccess" && remoteAccess?.bossLockOpen ? 400 : undefined}
          >
            <Component desktopId={desktopId} conversations={conversations} remoteAccess={remoteAccess} />
          </Window>
        );
      })}
    </>
  );
}
