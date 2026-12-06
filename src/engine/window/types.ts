import type { DesktopId } from "../../content/desktops/desktops";
import type { AppId } from "../apps/registry";

export interface DesktopWindow {
  id: string;

  appId: AppId;
  desktopId: DesktopId;

  x: number;
  y: number;

  width: number;
  height: number;

  zIndex: number;

  isFocused: boolean;

  isMinimized: boolean;

  isMaximized: boolean;
}
