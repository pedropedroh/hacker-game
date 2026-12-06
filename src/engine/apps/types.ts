import type { DesktopId } from "../../content/desktops/desktops";
import type { ConversationPreview } from "../messages/types";
import type { ComponentType } from "react";
import type { AppId } from "./registry";

export interface RemoteAccessControls {
  connected: boolean;
  bossLockOpen: boolean;
  openBoss(): void;
  cancelBossLock(): void;
  unlockBoss(code: string): boolean;
  disconnect(): void;
  restart(): void;
}

export interface DesktopAppProps {
  remoteAccess?: RemoteAccessControls;
  desktopId: DesktopId;
  conversations?: ConversationPreview[];
}

export interface DesktopApp {
  id: AppId;
  title: string;
  icon: string;
  component: ComponentType<DesktopAppProps>;

  defaultWidth: number;
  defaultHeight: number;
}

export interface DesktopWindow {
  id: string;

  appId: string;

  x: number;
  y: number;

  width: number;
  height: number;

  zIndex: number;

  isFocused: boolean;

  isMinimized: boolean;

  isMaximized: boolean;
}
