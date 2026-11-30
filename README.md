# Timelesslow
Abra index.html em um navegador moderno. Dados armazenados localmente no navegador. Lembretes funcionam com a página aberta. Mensagens são planejadas e enviadas manualmente; integração automática e sincronização entre dispositivos exigem backend e APIs autorizadas. Planilha suporta edição, linhas, colunas, SUM e exportação CSV. Não há login nesta versão.

Toques: importe áudio de até 30 segundos ao criar um lembrete. O áudio fica no IndexedDB local. A reprodução depende da página ativa e das permissões de reprodução do navegador. Não substitui o despertador nativo.

Nova aba Sobre o Timelesslow: propósito, origem, benefícios, limitações e atalhos para as ferramentas.

A identidade visual utiliza assets/images/logo.png (caracol azul), também usado como favicon.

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
