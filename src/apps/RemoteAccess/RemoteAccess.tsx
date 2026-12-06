import { AppIcon } from "../../components/AppIcon/AppIcon";
import type { DesktopAppProps } from "../../engine/apps/types";
import { BossLock } from "../../game/BossLock/BossLock";
import "./RemoteAccess.css";

export function RemoteAccess({ remoteAccess }: DesktopAppProps) {
  if (!remoteAccess) return null;
  if (remoteAccess.bossLockOpen) {
    return <BossLock onBack={remoteAccess.cancelBossLock} onSubmit={remoteAccess.unlockBoss} />;
  }

  return (
    <section className="remote-access" aria-label="Acesso remoto">
      <header className="remote-access-session">
        <div>
          <h2>Sessão da empresa</h2>
          <p role="status" data-connected={remoteAccess.connected}>
            {remoteAccess.connected ? "Conectada" : "Encerrada"}
          </p>
        </div>
        {remoteAccess.connected && <button type="button" onClick={remoteAccess.disconnect}>Desconectar</button>}
      </header>
      {remoteAccess.connected ? (
        <section className="remote-access-resources" aria-label="Computadores da empresa">
          <h3>Computadores da empresa</h3>
          <ul>
            <li>
              <AppIcon kind="remoteAccess" />
              <span className="remote-device"><strong>Computador do chefe</strong><small>Disponível</small></span>
              <button type="button" onClick={remoteAccess.openBoss}>Conectar</button>
            </li>
            {["Estação de testes", "Estação de produção"].map((name) => (
              <li key={name} className="remote-device-unavailable">
                <AppIcon kind="remoteAccess" />
                <span className="remote-device"><strong>{name}</strong><small>Indisponível</small></span>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <>
          <p>Você seguiu a instrução do chefe e encerrou o acesso aos computadores da empresa.</p>
          <button type="button" onClick={remoteAccess.restart}>Voltar ao início</button>
        </>
      )}
    </section>
  );
}
