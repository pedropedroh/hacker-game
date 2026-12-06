import type { DesktopId } from "../content/desktops/desktops";
import { bossLines, flaviaLines, opening } from "../content/cutscenes/prologue";
import type { Message } from "../engine/messages/types";

type Scene = "menu" | "opening" | "tutorial" | "flavia" | "silence" | "unread" | "boss" | "handoff" | "phase";
type State = { scene: Scene; desktopId: DesktopId; remoteConnected: boolean; bossLockOpen: boolean; bossUnlocked: boolean; flavia: Message[]; boss: Message[]; line: number; sent: number };
type Action =
  | { type: "start" | "continue" | "open" | "disconnect" | "restart" | "cancelBossLock" | "openBoss" | "returnLocal" }
  | { type: "skip"; timestamp: string }
  | { type: "unlockBoss"; code: string }
  | { type: "tick"; timestamp: string }
  | { type: "send"; text: string; timestamp: string };

export const initial: State = { scene: "menu", desktopId: "local", remoteConnected: true, bossLockOpen: false, bossUnlocked: false, flavia: [], boss: [], line: 0, sent: 0 };
const sequences = {
  opening: { lines: opening, next: "tutorial", contact: "flavia" },
  flavia: { lines: flaviaLines, next: "silence", contact: "flavia" },
  boss: { lines: bossLines, next: "handoff", contact: "boss" },
} as const;

export function sequenceFor(scene: Scene) {
  if (scene === "opening" || scene === "flavia" || scene === "boss") return sequences[scene];
}

function makeMessage(senderId: string, text: string, timestamp: string, index: number): Message {
  return { id: String(index), senderId, text, timestamp, type: "text" };
}

export function matchesBossCode(code: string) {
  return code.trim().toLowerCase() === "floquinho";
}

export function update(state: State, action: Action): State {
  if (action.type === "start" && state.scene === "menu") return { ...initial, scene: "opening" };
  if (action.type === "open" && state.scene === "unread") return { ...state, scene: "boss", line: 1 };
  if (action.type === "continue" && state.scene === "handoff") return { ...state, scene: "phase" };
  if (action.type === "restart" && !state.remoteConnected) return initial;
  if (action.type === "disconnect" && state.scene === "phase" && state.desktopId === "local") {
    return { ...state, remoteConnected: false, bossLockOpen: false };
  }

  if (action.type === "openBoss" && state.scene === "phase" && state.desktopId === "local" && state.remoteConnected) {
    return state.bossUnlocked
      ? { ...state, desktopId: "boss" }
      : { ...state, bossLockOpen: true };
  }
  if (action.type === "returnLocal" && state.desktopId === "boss") return { ...state, desktopId: "local" };

  if (action.type === "cancelBossLock" && state.bossLockOpen) {
    return { ...state, bossLockOpen: false };
  }
  if (action.type === "unlockBoss" && state.bossLockOpen && matchesBossCode(action.code)) {
    return { ...state, bossLockOpen: false, bossUnlocked: true, desktopId: "boss" };
  }

  if (action.type === "skip" && state.scene !== "menu" && state.scene !== "phase") {
    const flaviaReceived = state.flavia.filter((message) => message.senderId === "flavia").length;
    const remainingFlavia = [...opening, ...flaviaLines].slice(flaviaReceived);
    return {
      ...state,
      scene: "phase",
      flavia: [
        ...state.flavia,
        ...remainingFlavia.map((text, index) => makeMessage("flavia", text, action.timestamp, state.flavia.length + index)),
      ],
      boss: [
        ...state.boss,
        ...bossLines.slice(state.boss.length).map((text, index) =>
          makeMessage("boss", text, action.timestamp, state.boss.length + index),
        ),
      ],
    };
  }

  if (action.type === "send") {
    const text = action.text.trim();
    const message = makeMessage("player", text, action.timestamp, state.flavia.length);
    if (state.scene === "tutorial" && text.toLowerCase() === "sim") {
      return { ...state, scene: "flavia", line: 0, flavia: [...state.flavia, { ...message, checks: 2 }] };
    }
    if (state.scene === "silence" && text) {
      const checks = state.sent < 4 ? 2 : 1;
      return { ...state, sent: state.sent + 1, flavia: [...state.flavia, { ...message, checks }] };
    }
  }

  if (action.type === "tick") {
    if (state.scene === "silence") {
      return { ...state, scene: "unread", boss: [makeMessage("boss", bossLines[0], action.timestamp, 0)] };
    }
    const sequence = sequenceFor(state.scene);
    if (sequence) {
      const { contact, lines, next } = sequence;
      const line = state.line + 1;
      const messages = [...state[contact], makeMessage(contact, lines[state.line], action.timestamp, state[contact].length)];
      return {
        ...state,
        scene: line === lines.length ? next : state.scene,
        line,
        [contact]: messages,
      };
    }
  }

  return state;
}
