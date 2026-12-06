import { desktops } from "../../content/desktops/desktops";
import type { DesktopAppProps } from "../../engine/apps/types";

export function Terminal({ desktopId }: DesktopAppProps) {
  return (
    <section aria-label="Status do terminal" className="desktop-terminal">
      <p>Orbit OS</p>
      <p>Ambiente: {desktops[desktopId].name}</p>
      <p>Sessão ativa</p>
    </section>
  );
}
