import { create } from "zustand";
import { desktops, type DesktopId } from "../../content/desktops/desktops";
import { getApp, type AppId } from "../apps/registry";
import type { DesktopWindow } from "./types";

interface WindowStore {
  windows: DesktopWindow[];
  open(appId: AppId, desktopId?: DesktopId): void;
  focus(windowId: string): void;
  close(windowId: string): void;
  minimize(windowId: string): void;
  toggleMaximize(windowId: string): void;
  move(windowId: string, x: number, y: number): void;
  resize(windowId: string, width: number, height: number, x: number, y: number): void;
}

function focusWindow(windows: DesktopWindow[], target: DesktopWindow) {
  const highest = Math.max(0, ...windows
    .filter((window) => window.desktopId === target.desktopId)
    .map((window) => window.zIndex));

  return windows.map((window) => {
    if (window.desktopId !== target.desktopId) return window;
    const isFocused = window.id === target.id;
    return { ...window, isFocused, isMinimized: isFocused ? false : window.isMinimized, zIndex: isFocused ? highest + 1 : window.zIndex };
  });
}

function focusTopWindow(windows: DesktopWindow[], desktopId: DesktopId) {
  const next = windows
    .filter((window) => window.desktopId === desktopId && !window.isMinimized)
    .reduce<DesktopWindow | undefined>((highest, window) =>
      !highest || window.zIndex > highest.zIndex ? window : highest, undefined);
  return next ? focusWindow(windows, next) : windows;
}

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],

  open(appId, desktopId = "local") {
    const app = getApp(appId);
    const availableApps: readonly AppId[] = desktops[desktopId].apps;
    if (!app || !availableApps.includes(appId)) return;

    set(({ windows }) => {
      const existing = windows.find((window) => window.desktopId === desktopId && window.appId === appId);
      if (existing) return { windows: focusWindow(windows, existing) };

      const offset = (windows.filter((window) => window.desktopId === desktopId).length % 5) * 24;
      const window: DesktopWindow = {
        id: crypto.randomUUID(),
        desktopId,
        appId,
        x: 112 + offset,
        y: 32 + offset,
        width: app.defaultWidth,
        height: app.defaultHeight,
        zIndex: 0,
        isFocused: false,
        isMinimized: false,
        isMaximized: false,
      };
      return { windows: focusWindow([...windows, window], window) };
    });
  },

  focus(windowId) {
    set((state) => {
      const target = state.windows.find((window) => window.id === windowId);
      return target ? { windows: focusWindow(state.windows, target) } : state;
    });
  },

  minimize(windowId) {
    set((state) => {
      const target = state.windows.find((window) => window.id === windowId);
      if (!target) return state;
      const windows = state.windows.map((window) =>
        window.id === windowId ? { ...window, isMinimized: true, isFocused: false } : window,
      );
      return { windows: focusTopWindow(windows, target.desktopId) };
    });
  },

  toggleMaximize(windowId) {
    set((state) => {
      const target = state.windows.find((window) => window.id === windowId);
      if (!target) return state;
      const windows = focusWindow(state.windows, target);
      return {
        windows: windows.map((window) =>
          window.id === windowId ? { ...window, isMaximized: !window.isMaximized } : window,
        ),
      };
    });
  },

  close(windowId) {
    set((state) => {
      const target = state.windows.find((window) => window.id === windowId);
      if (!target) return state;
      const windows = state.windows.filter((window) => window.id !== windowId);
      return { windows: target.isFocused ? focusTopWindow(windows, target.desktopId) : windows };
    });
  },

  move(windowId, x, y) {
    set(({ windows }) => ({
      windows: windows.map((window) => window.id === windowId ? { ...window, x, y } : window),
    }));
  },

  resize(windowId, width, height, x, y) {
    set(({ windows }) => ({
      windows: windows.map((window) => window.id === windowId ? { ...window, width, height, x, y } : window),
    }));
  },
}));
