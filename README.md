# Hacker Simulator

Jogo narrativo para navegador que simula uma área de trabalho. A demo atual cobre o prólogo, do menu inicial até a sessão de desktops navegáveis.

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
| [`src/game/Game.tsx`](src/game/Game.tsx) e [`gameProgress.ts`](src/game/gameProgress.ts) | Entrada jogável e reducer da partida. Controlam as etapas do prólogo e o desktop ativo. |
| [`src/content/cutscenes/prologue.ts`](src/content/cutscenes/prologue.ts) | Falas em ordem e pausas especiais do prólogo. O atraso padrão e a janela de 15 segundos ficam em `Game.tsx`. |
| [`src/apps/Messages/`](src/apps/Messages/) | Lista, histórico, cabeçalho e balões compartilhados. `MessagesLayout` recebe as conversas e a seleção de quem o monta. `Messages` conecta esse mesmo layout ao store para uso no desktop. |
| [`src/content/chats/`](src/content/chats/) e [`src/engine/messages/`](src/engine/messages/) | Contatos, conversas iniciais, tipos, repositório e store do mensageiro do desktop. O prólogo lê as conversas de fundo do repositório e mantém os diálogos da cena no reducer. |
| [`src/components/Window/`](src/components/Window/) | `WindowShell` é a estrutura visual compartilhada. `Window` a conecta ao gerenciador de janelas para mover, redimensionar e fechar. |
| [`src/game/GameSession/`](src/game/GameSession/) e [`src/components/Desktop/`](src/components/Desktop/) | Sessão de desktop já disponível no código, com ícones, barra de tarefas e gerenciador de janelas. O menu e a cutscene ficam sobre Meu computador. O aplicativo Acesso remoto lista as máquinas da empresa. A tela de bloqueio abre dentro dele e só depois o desktop do chefe é exibido. |
| [`src/engine/apps/registry.ts`](src/engine/apps/registry.ts) e [`src/engine/window/`](src/engine/window/) | Catálogo de aplicativos e estado das janelas por desktop. Abrir ou focar um aplicativo afeta o grupo de janelas daquele desktop. |
| [`src/engine/events/`](src/engine/events/) e [`src/engine/cutscenes/`](src/engine/cutscenes/) | Barramento de eventos e executor de cutscenes do desktop. O executor e o gatilho de demonstração estão disponíveis para cenas futuras. A sessão de desktops já informa de qual desktop veio um evento de abertura do mensageiro. |

## Continuar o desenvolvimento

- **Editar o prólogo.** Altere o texto e as pausas em `prologue.ts`. Para mudar quando o jogador pode digitar, abrir uma conversa ou avançar, ajuste as transições em `gameProgress.ts`.
- **Ampliar a investigação.** Configure os desktops e os aplicativos disponíveis em `src/content/desktops/desktops.ts`. As transições entre desktops e o estado da sessão remota ficam em `gameProgress.ts`. Use esse ponto para acrescentar condições de acesso, como a tela de bloqueio do chefe em `src/game/BossLock/`.
- **Adicionar um aplicativo.** Crie o componente em `src/apps/` e registre seu ID, título, ícone e tamanho inicial em `registry.ts`. Inclua o ID na lista do desktop desejado em `src/content/desktops/desktops.ts`.
- **Criar uma cena disparada no desktop.** Defina suas ações em `src/content/cutscenes/`. Tipifique o evento em `eventBus.ts`, emita-o na interação correspondente e registre o gatilho em `cutsceneTriggers.ts`. O executor já aceita abrir aplicativo, aguardar e enviar mensagem.
- **Compartilhar histórico entre prólogo e desktop.** A entrada de `GameSession` recebe as conversas montadas a partir do reducer. No desktop do chefe, o mensageiro mostra o mesmo diálogo da perspectiva dele.

## Conferir o prólogo

1. Selecione **Novo jogo** e aguarde o alerta da Flávia. Confira que uma resposta diferente de `sim` não avança. Envie `SIM` pelo botão ou com Enter.
2. Depois da última fala da Flávia, envie cinco mensagens. As quatro primeiras devem receber dois checks e a quinta, um check.
3. Aguarde o fim dos 15 segundos. Confira que o aviso do chefe aparece no topo da lista e que a conversa só abre ao clicar.
4. Quando o chefe pedir para abrir **Acesso remoto**, termine a conversa, selecione **Voltar à área de trabalho** e abra o programa em **Meu computador**.
5. Em **Computadores da empresa**, clique em **Conectar** no computador do chefe. Observe a foto de perfil, use a pista para desbloquear a sessão e confira que **Voltar ao meu computador** reabre a área de trabalho com o Acesso remoto aberto.
6. De volta a **Meu computador**, abra **Acesso remoto** e clique em **Desconectar**. O programa deve indicar que a sessão foi encerrada e oferecer **Voltar ao início**.


Para testar sem aguardar as falas, selecione **Pular** no canto inferior direito durante a cutscene. O jogo abre o desktop local e disponibiliza as falas completas no Mensagens. Respostas que o jogador já enviou são preservadas.
