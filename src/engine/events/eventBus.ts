export type GameEvent = {
  type: "app.opened";
  appId: string;
};

type EventListener = (event: GameEvent) => void;

const listeners = new Set<EventListener>();

export function subscribeToEvents(listener: EventListener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function emitEvent(event: GameEvent) {
  listeners.forEach((listener) => {
    listener(event);
  });
}
