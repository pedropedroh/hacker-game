import { useEffect } from "react";

import { Desktop } from "../../components/Desktop/Desktop";
import { initializeCutsceneTriggers } from "../../engine/cutscenes/cutsceneTriggers";
import { useCutsceneStore } from "../../engine/cutscenes/cutsceneStore";

import "./GameSession.css";

export function GameSession() {
  const isPlaying = useCutsceneStore((state) => state.isPlaying);

  useEffect(() => {
    const unsubscribe = initializeCutsceneTriggers();

    return unsubscribe;
  }, []);

  return (
    <div className="game-session">
      <Desktop />

      {isPlaying && <div className="cutscene-overlay" />}
    </div>
  );
}
