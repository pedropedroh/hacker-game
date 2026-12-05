import { create } from "zustand";
import type { DesktopWindow } from "./types";
import { getApp, type AppId } from "../apps/registry";

interface WindowStore {
  windows: DesktopWindow[];

  open(appId: AppId): void;

  focus(windowId: string): void;

  close(windowId: string): void;

  move(windowId: string, x: number, y: number): void;

  resize(
    windowId: string,
    width: number,
    height: number,
    x: number,
    y: number,
  ): void;
}

function updateWindows(
  windows: DesktopWindow[],
  updater: (window: DesktopWindow) => DesktopWindow,
) {
  return windows.map(updater);
}

function focusWindow(
  windows: DesktopWindow[],
  windowId: string,
): DesktopWindow[] {
  const highest = Math.max(...windows.map((w) => w.zIndex), 0);

  return windows.map((window) => ({
    ...window,
    isFocused: window.id === windowId,
    zIndex: window.id === windowId ? highest + 1 : window.zIndex,
  }));
}

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],

  open(appId) {
    const app = getApp(appId);

    if (!app) {
      return;
    }

    set((state) => {
      const existingWindow = state.windows.find(
        (window) => window.appId === appId,
      );

      if (existingWindow) {
        const highest = Math.max(
          ...state.windows.map((window) => window.zIndex),
          0,
        );

        return {
          windows: updateWindows(state.windows, (window) => ({
            ...window,
            isFocused: window.id === existingWindow.id,
            isMinimized:
              window.id === existingWindow.id ? false : window.isMinimized,
            zIndex:
              window.id === existingWindow.id ? highest + 1 : window.zIndex,
          })),
        };
      }

      return {
        windows: [
          ...state.windows,
          {
            id: crypto.randomUUID(),

            appId,

            x: 200,
            y: 100,

            width: app.defaultWidth,
            height: app.defaultHeight,

            zIndex: state.windows.length + 1,

            isFocused: true,

            isMinimized: false,
            isMaximized: false,
          },
        ],
      };
    });
  },

  focus(windowId) {
    set((state) => ({
      windows: focusWindow(state.windows, windowId),
    }));
  },

  close(windowId) {
    set((state) => ({
      windows: state.windows.filter((window) => window.id !== windowId),
    }));
  },

  move(windowId, x, y) {
    set((state) => ({
      windows: updateWindows(state.windows, (window) =>
        window.id === windowId ? { ...window, x, y } : window,
      ),
    }));
  },

  resize(windowId, width, height, x, y) {
    set((state) => ({
      windows: updateWindows(state.windows, (window) =>
        window.id === windowId
          ? {
              ...window,
              width,
              height,
              x,
              y,
            }
          : window,
      ),
    }));
  },
}));
