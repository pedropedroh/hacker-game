import "./CutsceneSkip.css";

export function CutsceneSkip({ onSkip }: { onSkip(): void }) {
  return (
    <button type="button" className="cutscene-skip" onClick={onSkip} aria-label="Pular cutscene">
      Pular <span aria-hidden="true">»</span>
    </button>
  );
}
