import type { ComponentType } from "react";
import type { AppId } from "./registry";

export interface DesktopApp {
  id: AppId;
  title: string;
  icon: string;
  component: ComponentType;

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
