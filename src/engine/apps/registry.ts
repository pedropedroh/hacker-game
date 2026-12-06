import { Explorer } from "../../apps/Explorer/Explorer";
import { Messages } from "../../apps/Messages/Messages";
import { RemoteAccess } from "../../apps/RemoteAccess/RemoteAccess";
import { Terminal } from "../../apps/Terminal/Terminal";
import type { DesktopApp } from "./types";

export type AppId = keyof typeof APPS;

export const APPS: Record<string, DesktopApp> = {
  remoteAccess: {
    id: "remoteAccess",
    title: "Acesso remoto",
    icon: "🖧",
    component: RemoteAccess,
    defaultWidth: 550,
    defaultHeight: 420,
  },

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
    title: "Arquivos",
    icon: "📁",
    component: Explorer,

    defaultWidth: 960,
    defaultHeight: 600,
  },

  messages: {
    id: "messages",
    title: "Mensagens",
    icon: "💬",
    component: Messages,

    defaultWidth: 960,
    defaultHeight: 500,
  },
};

export function getApp(appId: string) {
  return APPS[appId];
}
