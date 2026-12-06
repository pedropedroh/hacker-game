import { Rnd } from "react-rnd";
import type { DesktopWindow } from "../../engine/window/types";
import { useWindowStore } from "../../engine/window/windowStore";
import { WindowShell } from "./WindowShell";

interface Props {
  window: DesktopWindow;
  title: string;
  icon: string;
  contentMinHeight?: number;
  bounds: { width: number; height: number };
  children: React.ReactNode;
}

export function Window({ window, title, icon, bounds, contentMinHeight = 180, children }: Props) {
  const focus = useWindowStore((state) => state.focus);
  const close = useWindowStore((state) => state.close);
  const minimize = useWindowStore((state) => state.minimize);
  const toggleMaximize = useWindowStore((state) => state.toggleMaximize);
  const move = useWindowStore((state) => state.move);
  const resize = useWindowStore((state) => state.resize);

  const width = window.isMaximized ? bounds.width : Math.min(window.width, bounds.width);
  const height = window.isMaximized ? bounds.height : Math.min(Math.max(window.height, contentMinHeight), bounds.height);

  return (
    <Rnd
      className={window.isFocused ? "window is-focused" : "window"}
      dragHandleClassName="window-header"
      cancel=".window-controls"
      disableDragging={window.isMaximized}
      enableResizing={!window.isMaximized}
      bounds="parent"
      minWidth={Math.min(300, bounds.width)}
      maxWidth={bounds.width}
      minHeight={Math.min(contentMinHeight, bounds.height)}
      maxHeight={bounds.height}
      position={{
        x: Math.min(window.x, bounds.width - width),
        y: Math.min(window.y, bounds.height - height),
      }}
      size={{
        width,
        height,
      }}
      onDragStart={() => focus(window.id)}
      onMouseDownCapture={() => focus(window.id)}
      onDragStop={(_, data) => {
        move(window.id, data.x, data.y);
      }}
      onResizeStop={(_, __, ref, ___, position) => {
        resize(
          window.id,
          Number(ref.style.width.replace("px", "")),
          Number(ref.style.height.replace("px", "")),
          position.x,
          position.y,
        );
      }}
      style={{
        zIndex: window.zIndex,
        display: window.isMinimized ? "none" : undefined,
      }}
    >
      <WindowShell
        title={title}
        icon={icon}
        maximized={window.isMaximized}
        onMinimize={() => minimize(window.id)}
        onMaximize={() => toggleMaximize(window.id)}
        onClose={() => close(window.id)}
      >
        {children}
      </WindowShell>
    </Rnd>
  );
}
