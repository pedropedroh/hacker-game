import { useState } from "react";
import { AppIcon } from "../../components/AppIcon/AppIcon";
import type { DesktopId } from "../../content/desktops/desktops";
import type { DesktopAppProps } from "../../engine/apps/types";
import "./Explorer.css";

interface Entry {
  name: string;
  text: string;
}

const folders: Record<DesktopId, Record<string, Entry[]>> = {
  local: { Documentos: [], Downloads: [] },
  boss: {
    Trabalho: [{ name: "Pauta da reunião.txt", text: "Revisar o cronograma de transição da equipe com a diretoria." }],
    Pessoal: [{ name: "Aniversário do Floquinho.txt", text: "Separar as fotos do aniversário. Floquinho fez cinco anos!" }],
  },
};

export function Explorer({ desktopId }: DesktopAppProps) {
  const availableFolders = folders[desktopId];
  const [folder, setFolder] = useState<string>();
  const [file, setFile] = useState<Entry>();

  function openFolder(name?: string) {
    setFolder(name);
    setFile(undefined);
  }

  return (
    <section className="file-explorer" aria-label="Explorador de arquivos">
      <nav className="explorer-path" aria-label="Caminho atual">
        <button className="orbit-control" type="button" onClick={() => openFolder()} disabled={!folder}>Pastas</button>
        {folder && <button className="orbit-control" type="button" onClick={() => openFolder(folder)} disabled={!file}>{folder}</button>}
        {file && <span>{file.name}</span>}
      </nav>
      <div className="explorer-body">
        <nav aria-label="Pastas">
          {Object.keys(availableFolders).map((name) => (
            <button className="orbit-control" type="button" key={name} aria-current={folder === name || undefined} onClick={() => openFolder(name)}>
              <AppIcon kind="explorer" /> <span className="explorer-folder-name">{name}</span>
            </button>
          ))}
        </nav>
        <div className="explorer-files">
          {file ? <article><h2>{file.name}</h2><p>{file.text}</p></article> : (
            <>
              <h2>{folder ?? "Pastas"}</h2>
              {folder && availableFolders[folder].length === 0 && <p>Esta pasta está vazia.</p>}
              <ul>
                {folder ? availableFolders[folder].map((entry) => (
                  <li key={entry.name}>
                    <button className="orbit-control" type="button" onClick={() => setFile(entry)}>{entry.name}<small>Documento de texto</small></button>
                  </li>
                )) : Object.keys(availableFolders).map((name) => (
                  <li key={name}>
                    <button className="orbit-control" type="button" onClick={() => openFolder(name)}><AppIcon kind="explorer" /> <span className="explorer-folder-name">{name}</span></button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
