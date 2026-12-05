import { APPS } from "../../engine/apps/registry";
import { DesktopIcon } from "../DesktopIcon/DesktopIcon";

export function DesktopIcons() {
  return (
    <div className="desktop-icons">
      {Object.values(APPS).map((app) => (
        <DesktopIcon key={app.id} app={app} />
      ))}
    </div>
  );
}
