# Timelesslow
Abra index.html em um navegador moderno. Dados armazenados localmente no navegador. Lembretes funcionam com a página aberta. Mensagens são planejadas e enviadas manualmente; integração automática e sincronização entre dispositivos exigem backend e APIs autorizadas. Planilha suporta edição, linhas, colunas, SUM e exportação CSV. Não há login nesta versão.

Toques: importe áudio de até 30 segundos ao criar um lembrete. O áudio fica no IndexedDB local. A reprodução depende da página ativa e das permissões de reprodução do navegador. Não substitui o despertador nativo.

Nova aba Sobre o Timelesslow: propósito, origem, benefícios, limitações e atalhos para as ferramentas.

A identidade visual utiliza assets/images/logo.png (caracol em degradê laranja neon e vermelho), também usado como favicon.

## Publicação no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie o conteúdo desta pasta, mantendo a estrutura.
3. Em Settings > Pages, selecione Deploy from a branch, main e /(root). Salve.

## Estrutura

- `index.html`: estrutura da interface.
- `css/style.css`: estilos e responsividade.
- `js/script.js`: funcionalidades.
- `assets/images/logo.png`: identidade visual e favicon.

### Mensagens
WhatsApp: números brasileiros com DDD recebem +55 automaticamente; use +DDI para números internacionais. Instagram: abrir conversa via ig.me e copiar texto separadamente. O envio exige confirmação manual. Mensagens vencidas são sinalizadas ao retornar ao site.

## Contas conectadas
A seção de integrações informa o estado real (não conectado) e aponta para a documentação oficial. Não há autenticação OAuth, backend, envio automático ou coleta de credenciais nesta versão. Para implementar envio real, é necessário registrar um aplicativo Meta, obter permissões, implementar autorização oficial e armazenamento seguro no servidor, e criar um agendador persistente que respeite as regras de mensagens. Contas pessoais não são suportadas para esse tipo de envio pelas APIs oficiais. O fluxo manual anterior permanece.

## Layout responsivo
Menu em grade no celular, formulários em coluna, planilhas com rolagem própria e lembretes adaptados à altura da tela.

### Alarmes contínuos e notificações do dispositivo
- O toque personalizado (até 30 s) ou padrão repete até pressionar **Desativar alarme**. O teste padrão dura apenas 3 s. Alarmes simultâneos entram em fila.
- Clique em **Ativar notificações** e autorize no navegador. Uma notificação de teste confirma a configuração quando suportada. O service worker permite notificações nativas em navegadores móveis compatíveis via HTTPS (GitHub Pages). No iOS, pode ser necessário instalar o site na tela de início; suporte depende do navegador/sistema.
- O site precisa permanecer em execução para detectar horários. O navegador pode suspender abas em segundo plano e bloquear áudio automático; nesse caso use Reproduzir. Não há push remoto ou garantia de funcionamento com o site fechado ou aparelho bloqueado. Abrir a notificação retorna ao site; desligue o alarme no painel.

## Atualização de interface
Removidas animações de painel e rolagem suave; apenas os contornos dos botões animam. Os caminhos CSS/JS incluem versão para evitar cache antigo.

### Brilho com fade
O contorno dos botões aumenta e diminui suavemente em 1,5 segundo (750 ms de entrada e 750 ms de saída), sem animar o painel, alterar sua opacidade ou deslocar o conteúdo. Respeita a preferência por movimento reduzido. Atualize index.html e css/style.css juntos para evitar cache antigo.

## Timelesslow 2.0
Painel com rotina, métricas, calendário, tarefas, gráfico semanal, notas rápidas e timer. Menu por categorias, recolhível no celular. Modo foco com pausas configuráveis; notas com edição e pesquisa; rotina semanal (sem alarmes próprios); Kanban com arrastar e seletor; metas por etapas; finanças locais; estatísticas reais; personalização de cartões e exportação JSON (sem áudio e sem restauração automática). As notas usam texto simples; não há sons ambientes. O armazenamento `chronos` e o IndexedDB de áudio foram mantidos. Os novos módulos são `css/workspace.css` e `js/workspace.js`. Atualize todos os arquivos no GitHub, incluindo `sw.js`. O site continua sem login, sincronização ou envio automático. Alarmes exigem página ativa. O fade de borda de 1,5 s foi preservado.

## Identidade neon (2.0.2)
Paleta da referência: #FFAC04 → #FF5C00 → #FF0800. Caracol, botões principais e gráficos usam o degradê; links e textos de destaque usam tons laranja com contraste por tema. Mantidos o fade de borda de 1,5 s, os dados locais e as funcionalidades. Atualize todos os arquivos, incluindo a logo e o index.html (caminhos relativos versionados).

### Tema Blush (2.0.3)
Tema claro rosado com destaques suaves; tema escuro neon preservado. A troca de tema usa fade de 600 ms, somente no botão de alternância, e respeita a preferência por movimento reduzido.

### Timelesslow Pulse
Novo toque padrão original de 3 segundos, com oito notas, timbre digital suave e ritmo animado. O teste toca uma vez; lembretes repetem até desativar.

### Tema Pêssego (2.0.6)
Tema claro em pêssego pastel, com cartões creme e destaques terracota. Tema escuro, toque Pulse e fade de troca de tema de 1 segundo preservados.

## Cores nas anotações
A opção Pêssego foi substituída por Laranja; notas anteriormente pêssego passam a usar laranja automaticamente. O tema claro permanece pêssego.
Escolha uma das oito cores ao criar ou editar uma nota. O filtro combina cor e pesquisa. Notas antigas sem cor usam o padrão. As cores são salvas junto às notas no armazenamento local.

## Rodapé do criador
Contato editável na seção site-footer do index.html.

## Assinatura do rodapé
Adicionados © 2026, todos os direitos reservados e Timelesslow™. O símbolo ™ não indica registro oficial de marca. Atualize index.html e css/style.css.

## Notificações em segundo plano (Web Push)

A interface continua estática no GitHub Pages. O servidor Node separado deve ficar ligado continuamente, com HTTPS e volume persistente. Não use cookies: eles não executam tarefas.

1. Na pasta server, com Node 22.13+ instalado, execute `npm install` e `npm run keys`.
2. Configure no ambiente do servidor `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (mailto: de contato do administrador), `SITE_ORIGIN` (ex.: https://usuario.github.io, sem caminho), `DB_PATH` (arquivo SQLite em volume persistente) e `PORT` conforme a hospedagem. Nunca publique a chave privada nem o banco. Execute `npm start`. Use uma instância ativa, sem suspensão, atrás de HTTPS. Em produção configure limites no proxy, monitore uso e restrinja inscrições conforme necessário; este backend é uma base de projeto, não um serviço auditado.
3. Em `js/push-config.js`, coloque a URL HTTPS do servidor e publique o frontend completo no GitHub Pages. Não publique arquivos de dados do servidor.
4. Abra o site, clique em Ativar avisos com site fechado e conceda permissão. No iOS 16.4+ adicione à tela de início e abra por esse ícone primeiro. Crie um lembrete futuro, aguarde a confirmação de sincronização e feche a página. Teste com alguns minutos de antecedência.
5. Para desligar, use Desativar avisos enquanto estiver online. Alterações/exclusões só chegam ao servidor após sincronização; confira a confirmação antes de fechar. Cada navegador tem inscrição própria. Até 200 lembretes futuros por dispositivo, horizonte de um ano.

O servidor guarda identificadores aleatórios, inscrição Web Push e horários UTC; não recebe títulos nem áudios. A notificação é genérica por privacidade. O servidor verifica a fila a cada segundo e reenvia em falhas transitórias; a entrega do push pode atrasar, depende de internet, permissões e sistema operacional. O toque personalizado contínuo só é possível com a página ativa e reprodução permitida. O service worker não é um despertador nativo. O manifesto permite instalação, não garante funcionamento offline. O backend precisa ser configurado; enquanto isso, as notificações locais seguem disponíveis.

### Identificação das planilhas
Cabeçalhos fixos, linhas alternadas, destaque de linha e coluna e endereço da célula selecionada (A1, B2...). Os dados e fórmulas existentes permanecem no armazenamento local.

### Motion Update
Microinterações localizadas em `css/motion.css` e `js/motion.js`. Inclui foco, hover, paleta de notas, planilha, cronômetro, notificações e abertura de diálogos; não anima a entrada da tela a cada render. Respeita a preferência de movimento reduzido. Publique também os dois arquivos novos e o index.html.

## Transição entre abas
Fade de entrada de 420 ms com deslocamento vertical de 5 px, exclusivamente quando `go()` muda a aba ativa. Atualizações internas não reiniciam a animação. Respeita movimento reduzido e cancela transições anteriores em navegação rápida.


### Fundo animado (2.5)
Camada ambiente CSS com três luzes em movimento no desktop e duas no celular. Respeita movimento reduzido e acompanha o tema. A camada não recebe cliques nem altera a navegação. Publique index.html e css/ambient.css.

## Mobile Experience
Menu inferior, ferramentas em Mais, cartões recolhíveis, criação rápida, notificações e rodapé compactos em telas até 760 px.


## Atualização
- Emojis substituídos por ícones SVG personalizados em menu, cabeçalho, navegação mobile, alarme, botões principais e seção Sobre.


## Projeto final — Desafio Web Real
Landing page institucional com quatro seções de conteúdo (desafio, solução, benefícios, identidade e propósito), CTA para o painel e navegação por âncoras. No celular, o painel permanece prioritário e a apresentação fica acessível em Conheça o Timelesslow. Público-alvo: estudantes e profissionais que buscam organização e equilíbrio. As integrações externas mantêm suas limitações anteriores.


## Ícones personalizados v2
Conjunto de ícones SVG próprio do Timelesslow, aplicado no menu lateral, menu inferior mobile, botões de ação, calendário, tarefas, metas, mensagens, integração e seção Sobre. Símbolos soltos como ×, +, setas e emojis foram substituídos por ícones consistentes com a identidade do projeto.

## Calendário 3.4
Feriados nacionais brasileiros fixos e Paixão de Cristo calculada por ano, conforme calendário federal de 2026. Não inclui feriados estaduais, municipais ou pontos facultativos. Cores individuais, ícone SVG para aniversário e eventos sem alarme (sem push). Registros anteriores mantêm alarmes ativos e cor laranja por padrão.


## Cronômetros independentes (3.6)
Alternar entre foco e intervalo conserva o tempo restante de cada modo. O modo que sai da tela deixa de contar; ao voltar, retoma automaticamente se estava rodando, ou permanece pausado. A primeira visita ao intervalo aguarda Iniciar. Reiniciar afeta apenas o modo atual; alterar as durações reinicia ambos. Os estados são salvos com os demais dados locais.

## Limpar planilha
Na aba Planilhas, use Limpar planilha e confirme. Todos os valores e fórmulas são apagados, mantendo a quantidade de linhas e colunas. Exporte o CSV antes se desejar guardar uma cópia.

A opção Limpar planilha restaura uma grade vazia de 3 × 3, removendo todas as células adicionais e fórmulas.
