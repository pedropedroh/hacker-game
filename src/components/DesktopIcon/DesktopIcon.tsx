import "./DesktopIcon.css";

import { useWindowStore } from "../../engine/window/windowStore";
import type { DesktopApp } from "../../engine/apps/types";

interface Props {
  app: DesktopApp;
}

export function DesktopIcon({ app }: Props) {
  const open = useWindowStore((state) => state.open);

  return (
    <button className="desktop-icon" onDoubleClick={() => open(app.id)}>
      <div className="desktop-icon-image">{app.icon}</div>

      <span>{app.title}</span>
    </button>
  );
}
