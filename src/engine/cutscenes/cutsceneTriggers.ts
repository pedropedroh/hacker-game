import { subscribeToEvents } from "../events/eventBus";
import { runCutscene } from "./cutsceneRunner";

import { introMessages } from "../../content/cutscenes/introMessages";

const executedCutscenes = new Set<string>();

export function initializeCutsceneTriggers() {
  return subscribeToEvents((event) => {
    if (event.type === "app.opened") {
      if (event.appId === "messages") {
        playOnce("intro-messages", introMessages);
      }
    }
  });
}

function playOnce(
  cutsceneId: string,
  cutscene: Parameters<typeof runCutscene>[0],
) {
  if (executedCutscenes.has(cutsceneId)) {
    return;
  }

  executedCutscenes.add(cutsceneId);

  void runCutscene(cutscene);
}
