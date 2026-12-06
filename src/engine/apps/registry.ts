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
    defaultWidth: 480,
    defaultHeight: 385,
  },

  terminal: {
    id: "terminal",
    title: "Terminal",
    icon: "💻",
    component: Terminal,

    defaultWidth: 600,
    defaultHeight: 380,
  },

  explorer: {
    id: "explorer",
    title: "Arquivos",
    icon: "📁",
    component: Explorer,

    defaultWidth: 780,
    defaultHeight: 480,
  },

  messages: {
    id: "messages",
    title: "Mensagens",
    icon: "💬",
    component: Messages,

    defaultWidth: 800,
    defaultHeight: 460,
  },
};

export function getApp(appId: string) {
  return APPS[appId];
}
