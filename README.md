# Hacker Simulator

Jogo narrativo para navegador que simula uma área de trabalho. A demo atual cobre o prólogo, do menu inicial até a entrada da primeira fase.

## Rodar localmente

Use Node.js 20.19+ na linha 20 ou Node.js 22.12+ na linha 22 ou superior. Na raiz do projeto, execute:

```sh
npm ci
npm run dev
```

Abra o endereço local que o Vite imprimir. O jogo roda em uma aba do navegador. **Carregar jogo salvo** é um placeholder.

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com atualização automática |
| `npm run lint` | Verificação com ESLint |
| `npm run build` | Verificação TypeScript e build em `dist/` |
| `npm run preview` | Conferência local do build, depois de gerá-lo |

## Publicar no GitHub Pages

No repositório do GitHub, abra **Settings → Pages** e selecione **GitHub Actions** como fonte de publicação. O [workflow de Pages](.github/workflows/pages.yml) verifica o código, gera `dist/` e publica o site a cada push na `main`. Também é possível executá-lo manualmente pela aba **Actions**.

Depois que o workflow concluir, abra o endereço informado no ambiente `github-pages`. Para reproduzir localmente o build de um site publicado em `/hacker-game/`, use `npm run build -- --base /hacker-game/` e `npm run preview -- --base /hacker-game/`.

## Arquitetura

| Caminho | Responsabilidade |
| --- | --- |
| [`src/game/Game.tsx`](src/game/Game.tsx) | Entrada jogável. O reducer governa o menu, as etapas do prólogo, os eventos do jogador e a chegada à primeira fase. |
| [`src/content/cutscenes/prologue.ts`](src/content/cutscenes/prologue.ts) | Falas em ordem e pausas especiais do prólogo. O atraso padrão e a janela de 15 segundos ficam em `Game.tsx`. |
| [`src/apps/Messages/`](src/apps/Messages/) | Lista, histórico, cabeçalho e balões compartilhados. `MessagesLayout` recebe as conversas e a seleção de quem o monta. `Messages` conecta esse mesmo layout ao store para uso no desktop. |
| [`src/content/chats/`](src/content/chats/) e [`src/engine/messages/`](src/engine/messages/) | Contatos, conversas iniciais, tipos, repositório e store do mensageiro do desktop. O prólogo lê as conversas de fundo do repositório e mantém os diálogos da cena no reducer. |
| [`src/components/Window/`](src/components/Window/) | `WindowShell` é a estrutura visual compartilhada. `Window` a conecta ao gerenciador de janelas para mover, redimensionar e fechar. |
| [`src/game/GameSession/`](src/game/GameSession/) e [`src/components/Desktop/`](src/components/Desktop/) | Sessão de desktop já disponível no código, com ícones, barra de tarefas e gerenciador de janelas. A tela final do prólogo ainda é um ponto de entrada para a fase. |
| [`src/engine/apps/registry.ts`](src/engine/apps/registry.ts) e [`src/engine/window/`](src/engine/window/) | Catálogo de aplicativos e estado das janelas. |
| [`src/engine/events/`](src/engine/events/) e [`src/engine/cutscenes/`](src/engine/cutscenes/) | Barramento de eventos e executor de cutscenes do desktop. `GameSession` registra os gatilhos ao montar. O gatilho de demonstração atual reage à abertura do mensageiro. |

## Continuar o desenvolvimento

- **Editar o prólogo.** Altere o texto e as pausas em `prologue.ts`. Para mudar quando o jogador pode digitar, abrir uma conversa ou avançar, ajuste as transições do reducer em `Game.tsx`.
- **Começar a primeira fase.** O clique no link do chefe dispara a ação `follow` e coloca o jogo em `phase`. Substitua a tela provisória desse estado pelo componente da fase. Para usar o desktop interativo, monte `GameSession` nesse ponto e revise o gatilho de demonstração `intro-messages` antes de registrar as cenas da fase.
- **Adicionar um aplicativo.** Crie o componente em `src/apps/` e registre seu ID, título, ícone e tamanho inicial em `registry.ts`. O desktop usa esse catálogo para abrir e renderizar as janelas.
- **Criar uma cena disparada no desktop.** Defina suas ações em `src/content/cutscenes/`. Tipifique o evento em `eventBus.ts`, emita-o na interação correspondente e registre o gatilho em `cutsceneTriggers.ts`. O executor já aceita abrir aplicativo, aguardar e enviar mensagem.
- **Compartilhar histórico entre prólogo e desktop.** Se a fase precisar mostrar as mensagens do prólogo, passe as conversas da cena no momento da transição ou carregue-as explicitamente no store. Hoje o histórico do prólogo pertence ao reducer.

## Conferir o prólogo

1. Selecione **Novo jogo** e aguarde o alerta da Flávia. Confira que uma resposta diferente de `sim` não avança. Envie `SIM` pelo botão ou com Enter.
2. Depois da última fala da Flávia, envie cinco mensagens. As quatro primeiras devem receber dois checks e a quinta, um check.
3. Aguarde o fim dos 15 segundos. Confira que o aviso do chefe aparece no topo da lista e que a conversa só abre ao clicar.
4. Aguarde o diálogo do chefe e abra **Desconectar acesso remoto**. O jogo deve mostrar **Primeira fase**.
