import { create } from "zustand";

interface CutsceneStore {
  isPlaying: boolean;
  isTyping: boolean;

  start(): void;
  finish(): void;
  startTyping(): void;
  stopTyping(): void;
}

export const useCutsceneStore = create<CutsceneStore>((set) => ({
  isPlaying: false,
  isTyping: false,

  start() {
    set({
      isPlaying: true,
      isTyping: false,
    });
  },

  finish() {
    set({
      isPlaying: false,
      isTyping: false,
    });
  },

  startTyping() {
    set({ isTyping: true });
  },

  stopTyping() {
    set({ isTyping: false });
  },
}));
