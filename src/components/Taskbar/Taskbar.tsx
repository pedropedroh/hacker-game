import { useShallow } from "zustand/react/shallow";
import { desktops, type DesktopId } from "../../content/desktops/desktops";
import { getApp } from "../../engine/apps/registry";
import { useWindowStore } from "../../engine/window/windowStore";
import { AppIcon } from "../AppIcon/AppIcon";
import "./Taskbar.css";

interface Props {
  desktopId: DesktopId;
  locked?: boolean;
}

export function Taskbar({ desktopId, locked }: Props) {
  const windows = useWindowStore(useShallow((state) => state.windows.filter((window) => window.desktopId === desktopId)));
  const focus = useWindowStore((state) => state.focus);

  return (
    <footer className="taskbar" inert={locked}>
      <span className="taskbar-system"><AppIcon kind="orbit" /> {desktops[desktopId].name}</span>
      {windows.length > 0 && (
        <div className="taskbar-apps" aria-label="Janelas abertas">
          {windows.map((window) => (
            <button type="button" key={window.id} aria-pressed={window.isFocused} onClick={() => focus(window.id)}>
              <AppIcon kind={window.appId} /> {getApp(window.appId).title}
            </button>
          ))}
        </div>
      )}
    </footer>
  );
}
