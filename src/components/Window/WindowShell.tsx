import type { ReactNode } from "react";
import "./Window.css";

interface Props {
  title: string;
  icon?: string;
  onClose?(): void;
  children: ReactNode;
}

export function WindowShell({ title, icon, onClose, children }: Props) {
  return (
    <div className="window-shell">
      <header className="window-header">
        {icon && <span className="window-app-icon" aria-hidden="true">{icon}</span>}
        <span className="window-title">{title}</span>
        {onClose && (
          <button className="window-close" onClick={onClose} aria-label="Fechar">
            ✕
          </button>
        )}
      </header>
      <div className="window-content">{children}</div>
    </div>
  );
}
