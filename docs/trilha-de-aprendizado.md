# Trilha de aprendizado: Meta Developer

Objetivo: construir competência prática que possa ser explicada, reproduzida e demonstrada em um portfólio. Trabalhe em ambiente de desenvolvimento e com ativos de teste.

## Etapa 1 — Fundamentos e apps

- Entender apps, casos de uso, proprietários, funções de desenvolvedor/testador e modos.
- Mapear login, tokens, permissões e requisitos de acesso/revisão.
- Entregável: diagrama do ciclo de vida de um app e uma tabela que associe cada permissão ao dado e ação permitidos.
- Fonte: [criação de app](https://developers.facebook.com/documentation/development/create-an-app), [modos do app](https://developers.facebook.com/documentation/development/build-and-test/app-modes).

## Etapa 2 — Graph API

- Praticar chamadas GET versionadas, campos, paginação, erros e limites de volume.
- Fazer diagnóstico sem salvar nem imprimir credenciais.
- Entregável: coleção de chamadas de leitura com dados sintéticos e explicação da resposta.
- Fonte: [Graph API](https://developers.facebook.com/docs/graph-api/overview/), [limites de volume](https://developers.facebook.com/docs/graph-api/overview/rate-limiting/).

## Etapa 3 — WhatsApp Business Platform

- Percorrer configuração de app e número de teste, webhooks e fluxo de mensagens para destinatários de teste autorizados.
- Estudar templates, janelas de atendimento, falhas, retries e idempotência antes de desenhar um fluxo real.
- Entregável: integração mínima com mock local de webhook e sequência de setup reproduzível.
- Fontes: [primeiros passos](https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started.md), [webhooks](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview.md).

## Etapa 4 — Instagram Platform e Messaging

- Comparar os fluxos oficiais publicados (Unified Login, Instagram Login e Facebook Login), requisitos de conta, permissões e host de cada API.
- Escolher e documentar um fluxo antes de implementar; não combinar tokens, endpoints ou permissões entre fluxos.
- Começar com leitura autorizada. Estudar publicação e mensagens após revisar requisitos, políticas e modo de teste.
- Entregável: matriz de login e um exemplo compatível com um fluxo.
- Fontes: [Instagram Platform](https://developers.facebook.com/documentation/instagram-platform/overview.md), [índice oficial](https://developers.facebook.com/documentation/instagram-platform/llms.txt).

## Etapa 5 — Webhooks e operação

- Validar assinatura conforme os exemplos oficiais, responder rápido, processar eventos de modo idempotente e tolerar repetição/atraso.
- Planejar logs sem tokens nem conteúdo privado, monitoramento, limites, retries e rotação de segredos.
- Entregável: receptor testável com fixtures sintéticas e notas de observabilidade.
- Fontes: [Webhooks da Meta](https://developers.facebook.com/docs/graph-api/webhooks/), [webhooks WhatsApp](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview.md).

## Etapa 6 — MCP oficial e ferramentas para agentes

- Ler o guia do Meta Social Technologies MCP; distinguir Read de Manage e mapear o efeito de cada ferramenta.
- Para aprender, começar com Read e um app de teste. Não configure inscrição, envie payload a callback ou adicione caso de uso sem objetivo explícito.
- Entregável: inventário de ferramentas, escopos e riscos.
- Fonte: [Meta Social Technologies MCP](https://developers.facebook.com/documentation/mcp/devtools-mcp).

## Etapa 7 — Calibrar o harness com Harness²

- Use a adaptação local dos oito componentes descrita em [adaptacao-harness2.md](adaptacao-harness2.md).
- Rode manualmente os casos sintéticos da rubrica: altere um componente, compare respostas e mantenha só mudanças apoiadas por evidência.
- Registre lições sem credenciais, dados pessoais ou transcrições privadas.
- Entregável: dois ciclos documentados de melhoria em casos de produtos diferentes.
- Referência: [Google Research Harness²](https://github.com/google-research/harness2).

## Critério de conclusão

Outra pessoa deve conseguir repetir cada exercício sem suas credenciais ou dados reais e sem depender de endpoints não documentados. Descreva decisões, limitações e fontes oficiais.
