import type { AppId } from "../apps/registry";

export interface DesktopWindow {
  id: string;

  appId: AppId;

  x: number;
  y: number;

  width: number;
  height: number;

  zIndex: number;

  isFocused: boolean;

  isMinimized: boolean;

  isMaximized: boolean;
}
