import { useState, type FormEvent } from "react";
import { floquinhoPhoto, floquinhoPhotoDescription } from "../../content/cutscenes/prologue";
import "./BossLock.css";

interface Props {
  onBack(): void;
  onSubmit(code: string): boolean;
}

export function BossLock({ onBack, onSubmit }: Props) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(!onSubmit(code));
  }

  return (
    <section className="boss-lock-body" aria-label="Computador do chefe bloqueado">
      <h2>Computador do chefe</h2>
      <img className="boss-lock-photo" src={floquinhoPhoto} alt={floquinhoPhotoDescription} />
      <div className="boss-lock-controls">
        <h3>Sessão bloqueada</h3>
        <form onSubmit={submit}>
          <label htmlFor="boss-code">Código da sessão</label>
          <input className="orbit-input" id="boss-code" type="password" value={code} onChange={(event) => { setCode(event.target.value); setError(false); }} />
          {error && <p role="alert">Código incorreto.</p>}
          <button className="orbit-control" type="submit" disabled={!code.trim()}>Desbloquear</button>
        </form>
        <button className="orbit-control" type="button" onClick={onBack}>Voltar aos computadores</button>
      </div>
    </section>
  );
}
