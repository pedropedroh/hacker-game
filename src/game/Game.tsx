import { useEffect, useReducer, useRef, useState, type FormEvent } from "react";
import { MessageComposer } from "../apps/Messages/components/MessageComposer/MessageComposer";
import { MessagesLayout } from "../apps/Messages/MessagesLayout";
import { WindowShell } from "../components/Window/WindowShell";
import { floquinhoPhoto, floquinhoPhotoDescription, pausesBefore } from "../content/cutscenes/prologue";
import { getContacts, getConversations } from "../engine/messages/repository";
import type { Contact, ConversationPreview, Message } from "../engine/messages/types";
import { useWindowStore } from "../engine/window/windowStore";
import { MainMenu } from "./MainMenu/MainMenu";
import { GameSession } from "./GameSession/GameSession";
import { CutsceneSkip } from "../components/CutsceneSkip/CutsceneSkip";
import { initial, matchesBossCode, sequenceFor, update } from "./gameProgress";
import "./Game.css";

const flavia: Contact = { id: "flavia", name: "FLÁVIA PROGAMADORA", avatar: import.meta.env.BASE_URL + "avatars/alice.jfif" };
const boss: Contact = { id: "boss", name: "CHEFINHO FDP", avatar: floquinhoPhoto, avatarDescription: floquinhoPhotoDescription };
const archive = getConversations().flatMap((conversation) => {
  const contact = getContacts().find(({ id }) => conversation.participantIds.includes(id) && id !== "player");
  return contact && contact.id !== "alice" && contact.id !== "bob" ? [{ conversation, contact }] : [];
});

function chat(contact: Contact, messages: Message[]): ConversationPreview {
  return { contact, conversation: { id: contact.id, participantIds: ["player", contact.id], messages } };
}

export function Game() {
  const [state, dispatch] = useReducer(update, initial);
  const { scene, line } = state;
  const endHeading = useRef<HTMLHeadingElement>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(false);
  const bossChat = scene === "boss" || scene === "handoff";
  const canSend = scene === "tutorial" || scene === "silence";
  const chatting = scene !== "menu";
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
    if (scene === "disconnected") endHeading.current?.focus();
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

  const player: Contact = {
    id: "player",
    name: "Funcionário",
    avatar: import.meta.env.BASE_URL + "avatars/player.jfif",
  };
  const bossConversation: ConversationPreview = {
    contact: player,
    conversation: {
      id: "boss-player",
      participantIds: ["boss", "player"],
      messages: state.boss,
    },
  };

  function restart() {
    useWindowStore.setState({ windows: [] });
    setDraft("");
    setError(false);
    dispatch({ type: "restart" });
  }

  if (scene === "disconnected") {
    return (
      <main className="session-ended" aria-labelledby="session-ended-title">
        <section>
          <h1 id="session-ended-title" ref={endHeading} tabIndex={-1}>Conexão encerrada</h1>
          <p>Você encerrou o acesso remoto. A área de trabalho desta sessão foi fechada.</p>
          <button type="button" className="primary-action" onClick={restart}>Voltar ao menu</button>
        </section>
      </main>
    );
  }

  const overlay = scene !== "phase" && (
    <div className="prologue-desktop" role="dialog" aria-modal="true" aria-label={title}>
      <section className={`window prologue-window ${chatting ? "messenger-window" : "launcher-window"}`}>
        <WindowShell title={title} icon={chatting ? "messages" : "orbit"}>
          {scene === "menu" && <MainMenu onNewGame={() => dispatch({ type: "start" })} />}
          {chatting && (
            <MessagesLayout
              conversations={conversations}
              selectedConversationId={bossChat ? boss.id : state.flavia.length ? flavia.id : undefined}
              onSelect={() => dispatch({ type: "open" })}
              locked
              unreadId={scene === "unread" ? boss.id : undefined}

              footer={
                scene === "handoff" ? (
                  <div className="message-composer">
                    <button type="button" className="primary-action" onClick={() => dispatch({ type: "continue" })}>
                      Voltar à área de trabalho
                    </button>
                  </div>
                ) : <>
                  {scene === "tutorial" && (
                    <div className="prologue-alert" id="send-instructions" role="status">
                      Clique com o cursor na caixa de texto e digite com seu teclado: <strong>sim</strong>. Então clique em enviar.
                      {error && <div className="send-error">Digite “sim” para continuar.</div>}
                    </div>
                  )}
                  <MessageComposer
                    enabled={canSend}
                    draft={draft}
                    describedBy={scene === "tutorial" ? "send-instructions" : undefined}
                    onDraftChange={(text) => { setDraft(text); setError(false); }}
                    onSubmit={send}
                  />
                </>
              }
            />
          )}
        </WindowShell>
      </section>
      {chatting && (
        <CutsceneSkip onSkip={() => dispatch({ type: "skip", timestamp: new Date().toISOString() })} />
      )}
    </div>
  );

  return (
    <GameSession
      desktopId={state.desktopId}
      onReturn={() => dispatch({ type: "returnLocal" })}
      localConversations={conversations}
      bossConversations={[bossConversation]}
      remoteAccess={{
        bossLockOpen: state.bossLockOpen,
        openBoss: () => dispatch({ type: "openBoss" }),
        cancelBossLock: () => dispatch({ type: "cancelBossLock" }),
        unlockBoss: (code) => {
          if (!matchesBossCode(code)) return false;
          dispatch({ type: "unlockBoss", code });
          return true;
        },
        disconnect: () => dispatch({ type: "disconnect" }),
      }}
      overlay={overlay || undefined}
    />
  );
}
