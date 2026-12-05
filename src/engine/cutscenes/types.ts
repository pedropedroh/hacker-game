import type { AppId } from "../apps/registry";

export type CutsceneAction =
  | {
      type: "openApp";
      appId: AppId;
    }
  | {
      type: "wait";
      duration: number;
    }
  | {
      type: "sendMessage";
      conversationId: string;
      senderId: string;
      text: string;
    };

export interface Cutscene {
  id: string;

  actions: CutsceneAction[];
}
