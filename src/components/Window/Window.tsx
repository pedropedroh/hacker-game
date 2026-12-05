import { Rnd } from "react-rnd";
import type { DesktopWindow } from "../../engine/window/types";
import { useWindowStore } from "../../engine/window/windowStore";
import { WindowShell } from "./WindowShell";

interface Props {
  window: DesktopWindow;
  title: string;
  children: React.ReactNode;
}

export function Window({ window, title, children }: Props) {
  const focus = useWindowStore((state) => state.focus);
  const close = useWindowStore((state) => state.close);
  const move = useWindowStore((state) => state.move);
  const resize = useWindowStore((state) => state.resize);

  return (
    <Rnd
      className="window"
      dragHandleClassName="window-header"
      minWidth={640}
      minHeight={320}
      position={{
        x: window.x,
        y: window.y,
      }}
      size={{
        width: window.width,
        height: window.height,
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
      }}
    >
      <WindowShell title={title} onClose={() => close(window.id)}>
        {children}
      </WindowShell>
    </Rnd>
  );
}
