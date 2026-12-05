import "./MainMenu.css";

interface Props {
  onNewGame(): void;
}

export function MainMenu({ onNewGame }: Props) {
  return (
    <main className="main-menu">
      <div className="main-menu-content">
        <h1>HACKER</h1>

        <nav className="main-menu-options">
          <button onClick={onNewGame}>Novo Jogo</button>

          <button disabled>Carregar Jogo</button>

          <button disabled>Configurações</button>
        </nav>
      </div>
    </main>
  );
}
