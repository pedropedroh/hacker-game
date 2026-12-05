import { DesktopIcons } from "../DesktopIcons/DesktopIcons";
import { Taskbar } from "../Taskbar/Taskbar";
import { WindowManager } from "../WindowManager/WindowManager";
import "./Desktop.css";

export function Desktop() {
  return (
    <main className="desktop">
      <DesktopIcons />

      <WindowManager />

      <Taskbar />
    </main>
  );
}
