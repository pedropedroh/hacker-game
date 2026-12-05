import { useEffect, useReducer, useRef, useState, type FormEvent } from "react";
import { MessagesLayout } from "../apps/Messages/MessagesLayout";
import { WindowShell } from "../components/Window/WindowShell";
import { bossLines, flaviaLines, opening, pausesBefore } from "../content/cutscenes/prologue";
import { getContacts, getConversations } from "../engine/messages/repository";
import type { Contact, ConversationPreview, Message } from "../engine/messages/types";
import { MainMenu } from "./MainMenu/MainMenu";
import "./Game.css";

type Scene = "menu" | "opening" | "tutorial" | "flavia" | "silence" | "unread" | "boss" | "link" | "phase";
type State = { scene: Scene; flavia: Message[]; boss: Message[]; line: number; sent: number };
type Action =
  | { type: "start" | "follow" | "open" }
  | { type: "tick"; timestamp: string }
  | { type: "send"; text: string; timestamp: string };

const initial: State = { scene: "menu", flavia: [], boss: [], line: 0, sent: 0 };
const sequences = {
  opening: { lines: opening, next: "tutorial", contact: "flavia" },
  flavia: { lines: flaviaLines, next: "silence", contact: "flavia" },
  boss: { lines: bossLines, next: "link", contact: "boss" },
} as const;

function sequenceFor(scene: Scene) {
  if (scene === "opening" || scene === "flavia" || scene === "boss") return sequences[scene];
}

function makeMessage(senderId: string, text: string, timestamp: string, index: number): Message {
  return { id: String(index), senderId, text, timestamp, type: "text" };
}

function update(state: State, action: Action): State {
  if (action.type === "start" && state.scene === "menu") return { ...initial, scene: "opening" };
  if (action.type === "open" && state.scene === "unread") return { ...state, scene: "boss", line: 1 };
  if (action.type === "follow" && state.scene === "link") return { ...state, scene: "phase" };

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
      if (contact === "boss" && line === lines.length) {
        messages.push({
          ...makeMessage(contact, "Desconectar acesso remoto", action.timestamp, messages.length),
          type: "link",
        });
      }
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

const flavia: Contact = { id: "flavia", name: "FLÁVIA PROGAMADORA", avatar: import.meta.env.BASE_URL + "avatars/alice.jfif" };
const boss: Contact = { id: "boss", name: "CHEFINHO FDP", avatar: import.meta.env.BASE_URL + "avatars/bob.jfif" };
const archive = getConversations().flatMap((conversation) => {
  const contact = getContacts().find(({ id }) => conversation.participantIds.includes(id) && id !== "player");
  return contact && contact.avatar !== flavia.avatar && contact.avatar !== boss.avatar ? [{ conversation, contact }] : [];
});

function chat(contact: Contact, messages: Message[]): ConversationPreview {
  return { contact, conversation: { id: contact.id, participantIds: ["player", contact.id], messages } };
}

export function Game() {
  const [state, dispatch] = useReducer(update, initial);
  const { scene, line } = state;
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(false);
  const phaseTitle = useRef<HTMLHeadingElement>(null);
  const bossChat = scene === "boss" || scene === "link";
  const canSend = scene === "tutorial" || scene === "silence";
  const chatting = scene !== "menu" && scene !== "phase";
  const title = chatting ? "Mensagens" : "Hacker Simulator";

  useEffect(() => {
    const nextLine = sequenceFor(scene)?.lines[line];
    const delay = scene === "silence" ? 15_000 : nextLine
      ? pausesBefore[nextLine] ?? Math.min(5200, 800 + nextLine.length * 33)
      : undefined;
    if (delay === undefined) return;
    const timer = window.setTimeout(() => dispatch({ type: "tick", timestamp: new Date().toISOString() }), delay);
    return () => window.clearTimeout(timer);
  }, [scene, line]);

  useEffect(() => {
    if (scene === "phase") phaseTitle.current?.focus();
  }, [scene]);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSend || !draft.trim()) return;
    if (scene === "tutorial" && draft.trim().toLowerCase() !== "sim") {
      setError(true);
      return;
    }
    if (scene === "silence") event.currentTarget.querySelector("input")?.focus();
    dispatch({ type: "send", text: draft, timestamp: new Date().toISOString() });
    setDraft("");
    setError(false);
  }

  const conversations = [
    ...(state.boss.length ? [chat(boss, state.boss)] : []),
    ...(state.flavia.length ? [chat(flavia, state.flavia)] : []),
    ...archive,
  ];

  return (
    <main className="prologue-desktop">
      <div className="desktop-top"><span className="system-mark" aria-hidden="true">◈</span> ORBIT OS</div>
      <section className={`window prologue-window ${chatting ? "messenger-window" : "launcher-window"}`} aria-label={title}>
        <WindowShell title={title} icon={chatting ? "▤" : ">_"}>
          {scene === "menu" && <MainMenu onNewGame={() => dispatch({ type: "start" })} />}
          {chatting && (
            <MessagesLayout
              conversations={conversations}
              selectedConversationId={bossChat ? boss.id : state.flavia.length ? flavia.id : undefined}
              onSelect={() => dispatch({ type: "open" })}
              locked
              unreadId={scene === "unread" ? boss.id : undefined}
              onOpenLink={() => dispatch({ type: "follow" })}
              footer={
                <>
                  {scene === "tutorial" && (
                    <div className="prologue-alert" id="send-instructions" role="status">
                      Clique com o cursor na caixa de texto e digite com seu teclado: <strong>sim</strong>. Então clique em enviar.
                      {error && <div className="send-error">Digite “sim” para continuar.</div>}
                    </div>
                  )}
                  <form className="prologue-compose" onSubmit={send}>
                    <input aria-label="Mensagem" aria-describedby={scene === "tutorial" ? "send-instructions" : undefined}
                      placeholder="Digite uma mensagem" disabled={!canSend} value={canSend ? draft : ""}
                      onChange={(event) => { setDraft(event.target.value); setError(false); }} />
                    <button className="primary-action" disabled={!canSend || !draft.trim()}>
                      Enviar <span aria-hidden="true">↑</span>
                    </button>
                  </form>
                </>
              }
            />
          )}
          {scene === "phase" && (
            <div className="prologue-launcher phase-screen">
              <div className="launcher-symbol" aria-hidden="true">◈</div>
              <h1 ref={phaseTitle} tabIndex={-1}>Primeira fase</h1>
            </div>
          )}
        </WindowShell>
      </section>
      <div className="desktop-bottom" aria-hidden="true"><span className="task-app">{chatting ? "▤  Mensagens" : ">_  Hacker Simulator"}</span></div>
    </main>
  );
}
