import type { Cutscene, CutsceneAction } from "./types";

import { useWindowStore } from "../window/windowStore";
import { useMessagesStore } from "../messages/messageStore";
import { useCutsceneStore } from "./cutsceneStore";

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function executeAction(action: CutsceneAction) {
  switch (action.type) {
    case "openApp": {
      useWindowStore.getState().open(action.appId);
      break;
    }

    case "wait": {
      await wait(action.duration);
      break;
    }

    case "sendMessage": {
      const { startTyping, stopTyping } = useCutsceneStore.getState();

      startTyping();

      await wait(1000);

      const sendMessage = useMessagesStore.getState().sendMessage;

      sendMessage(action.conversationId, {
        id: crypto.randomUUID(),
        senderId: action.senderId,
        type: "text",
        text: action.text,
        timestamp: new Date().toISOString(),
      });

      stopTyping();

      break;
    }
  }
}
export async function runCutscene(cutscene: Cutscene) {
  const { start, finish } = useCutsceneStore.getState();

  start();

  try {
    for (const action of cutscene.actions) {
      await executeAction(action);
    }
  } finally {
    finish();
  }
}
