# Hacker Simulator

Projeto web em React, TypeScript e Vite.

## Ambiente de desenvolvimento

Use Node.js 20.19+ na linha 20 ou Node.js 22.12+ na linha 22 ou superior. Na raiz do projeto, execute:

```sh
npm ci
npm run dev
```

O Vite imprime o endereço local no terminal.

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com atualização automática |
| `npm run lint` | Verificação com ESLint |
| `npm run build` | Verificação TypeScript e geração dos arquivos estáticos em `dist/` |
| `npm run preview` | Prévia local do build de produção |

## Arquitetura

| Caminho | Responsabilidade |
| --- | --- |
| [`src/game/`](src/game/) | Componentes de entrada e sessão. `gameProgress.ts` concentra o estado e as transições da partida. |
| [`src/content/`](src/content/) | Dados narrativos e configuração dos desktops. |
| [`src/apps/`](src/apps/) | Aplicativos da interface simulada. Componentes recebem o contexto do desktop pela interface `DesktopAppProps`. |
| [`src/engine/apps/registry.ts`](src/engine/apps/registry.ts) | Registro de aplicativos com identificador, componente e dimensões iniciais. |
| [`src/components/Desktop/`](src/components/Desktop/) e [`src/components/Window/`](src/components/Window/) | Área de trabalho e estrutura compartilhada de janelas. |
| [`src/engine/window/`](src/engine/window/) | Store Zustand de janelas por desktop, com foco, dimensões e posição. |
| [`src/engine/messages/`](src/engine/messages/) | Tipos, repositório e store do mensageiro. |
| [`src/engine/events/`](src/engine/events/) e [`src/engine/cutscenes/`](src/engine/cutscenes/) | Barramento de eventos e executor de cenas. |
| [`public/`](public/) | Arquivos estáticos copiados para o build. Passe caminhos usados no React por `import.meta.env.BASE_URL` para respeitar o subdiretório de publicação. |

Para adicionar um aplicativo, registre o componente em `src/engine/apps/registry.ts` e inclua seu identificador no desktop correspondente em `src/content/desktops/desktops.ts`. Mantenha as transições de partida no reducer e o estado visual das janelas no store de janelas.

## Deploy no GitHub Pages

Em **Settings → Pages**, selecione **GitHub Actions** como fonte da publicação. O [workflow de Pages](.github/workflows/pages.yml) executa lint e build, envia `dist/` como artefato e publica a cada push na `main`. Ele também pode ser executado manualmente pela aba **Actions**.

O workflow obtém o caminho base do GitHub Pages antes de compilar. Para reproduzir localmente o build do projeto publicado em `/hacker-game/`, execute:

```sh
npm run build -- --base /hacker-game/
npm run preview -- --base /hacker-game/
```

A URL publicada aparece no ambiente `github-pages` ao final da execução.
