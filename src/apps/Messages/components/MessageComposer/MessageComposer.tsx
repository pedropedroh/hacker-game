import type { FormEvent } from "react";

interface Props {
  draft?: string;
  enabled?: boolean;
  describedBy?: string;
  onDraftChange?(text: string): void;
  onSubmit?(event: FormEvent<HTMLFormElement>): void;
}

export function MessageComposer({ draft = "", enabled = false, describedBy, onDraftChange, onSubmit }: Props) {
  return (
    <form className="message-composer" onSubmit={onSubmit} aria-label="Envio de mensagem">
      <input
        className="orbit-input"
        aria-label="Mensagem"
        aria-describedby={describedBy}
        placeholder={onSubmit ? "Digite uma mensagem" : "Histórico da conversa"}
        disabled={!enabled}
        value={enabled ? draft : ""}
        onChange={(event) => onDraftChange?.(event.target.value)}
      />
      <button className="orbit-control" type="submit" disabled={!enabled || !draft.trim()}>
        Enviar <span aria-hidden="true">↑</span>
      </button>
    </form>
  );
}
