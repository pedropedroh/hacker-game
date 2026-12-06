import type { ReactNode } from "react";
import { AppIcon } from "../AppIcon/AppIcon";
import "./Window.css";

interface Props {
  title: string;
  icon?: string;
  onMinimize?(): void;
  onMaximize?(): void;
  maximized?: boolean;
  onClose?(): void;
  children: ReactNode;
}

export function WindowShell({ title, icon, onMinimize, onMaximize, maximized, onClose, children }: Props) {
  return (
    <div className="window-shell">
      <header className="window-header">
        {icon && <AppIcon kind={icon} />}
        <span className="window-title">{title}</span>
        {onClose && (
          <div className="window-controls">
            <button type="button" onClick={onMinimize} aria-label="Minimizar" title="Minimizar">−</button>
            <button type="button" onClick={onMaximize} aria-label={maximized ? "Restaurar tamanho" : "Maximizar"} title={maximized ? "Restaurar tamanho" : "Maximizar"}>{maximized ? "❐" : "□"}</button>
            <button type="button" className="window-close" onClick={onClose} aria-label="Fechar" title="Fechar">×</button>
          </div>
        )}
      </header>
      <div className="window-content">{children}</div>
    </div>
  );
}
