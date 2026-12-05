import { useState } from "react";

import "./Game.css";
import { MainMenu } from "./MainMenu/MainMenu";
import { GameSession } from "./GameSession/GameSession";

type GameScreen = "menu" | "session";

export function Game() {
  const [screen, setScreen] = useState<GameScreen>("menu");

  function startNewGame() {
    setScreen("session");
  }

  if (screen === "menu") {
    return <MainMenu onNewGame={startNewGame} />;
  }

  return <GameSession />;
}
