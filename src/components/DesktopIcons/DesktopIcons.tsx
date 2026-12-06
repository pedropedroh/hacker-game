import { desktops, type DesktopId } from "../../content/desktops/desktops";
import { getApp } from "../../engine/apps/registry";
import { DesktopIcon } from "../DesktopIcon/DesktopIcon";

export function DesktopIcons({ desktopId }: { desktopId: DesktopId }) {
  return (
    <div className="desktop-icons" aria-label="Aplicativos">
      {desktops[desktopId].apps.map((appId) => (
        <DesktopIcon key={appId} app={getApp(appId)} desktopId={desktopId} />
      ))}
    </div>
  );
}
