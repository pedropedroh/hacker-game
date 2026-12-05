import { Explorer } from "../../apps/Explorer/Explorer";
import { Messages } from "../../apps/Messages/Messages";
import { Terminal } from "../../apps/Terminal/Terminal";
import type { DesktopApp } from "./types";

export type AppId = keyof typeof APPS;

export const APPS: Record<string, DesktopApp> = {
  terminal: {
    id: "terminal",
    title: "Terminal",
    icon: "💻",
    component: Terminal,

    defaultWidth: 700,
    defaultHeight: 500,
  },

  explorer: {
    id: "explorer",
    title: "Explorer",
    icon: "📁",
    component: Explorer,

    defaultWidth: 900,
    defaultHeight: 600,
  },

  messages: {
    id: "messages",
    title: "Messages",
    icon: "💬",
    component: Messages,

    defaultWidth: 900,
    defaultHeight: 500,
  },
};

export function getApp(appId: string) {
  return APPS[appId];
}
