import "./DesktopIcon.css";
import { AppIcon } from "../AppIcon/AppIcon";
import type { DesktopId } from "../../content/desktops/desktops";

import { useWindowStore } from "../../engine/window/windowStore";
import type { DesktopApp } from "../../engine/apps/types";

interface Props {
  app: DesktopApp;
  desktopId: DesktopId;
}

export function DesktopIcon({ app, desktopId }: Props) {
  const open = useWindowStore((state) => state.open);

  return (
    <button className="desktop-icon" onClick={() => open(app.id, desktopId)}>
      <AppIcon kind={app.id} />

      <span>{app.title}</span>
    </button>
  );
}
