import { useWindowStore } from "../../engine/window/windowStore";
import { Window } from "../Window/Window";
import { getApp } from "../../engine/apps/registry";

export function WindowManager() {
  const windows = useWindowStore((state) => state.windows);

  return (
    <>
      {windows.map((window) => {
        const app = getApp(window.appId);

        if (!app) return null;

        const Component = app.component;

        return (
          <Window key={window.id} window={window} title={app.title}>
            <Component />
          </Window>
        );
      })}
    </>
  );
}
