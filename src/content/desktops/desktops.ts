import type { AppId } from "../../engine/apps/registry";

export const desktops = {
  local: {
    name: "Meu computador",
    description: "Área de trabalho pessoal",
    apps: ["messages", "explorer", "terminal", "remoteAccess"],
  },
  boss: {
    name: "Computador do chefe",
    description: "Estação de trabalho remota",
    apps: ["messages", "explorer"],
  },
} as const satisfies Record<string, {
  name: string;
  description: string;
  apps: readonly AppId[];
}>;

export type DesktopId = keyof typeof desktops;
