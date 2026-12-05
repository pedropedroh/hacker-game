import "./MainMenu.css";

interface Props {
  onNewGame(): void;
}

export function MainMenu({ onNewGame }: Props) {
  return (
    <div className="prologue-launcher">
      <div className="launcher-symbol" aria-hidden="true">◈</div>
      <h1>Hacker<br />Simulator</h1>
      <button className="primary-action" onClick={onNewGame}>
        Novo jogo <span aria-hidden="true">→</span>
      </button>
      <button className="secondary-action" disabled>Carregar jogo salvo</button>
    </div>
  );
}
