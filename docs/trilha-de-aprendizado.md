# Trilha de aprendizado: Meta Developer

Objetivo: construir competência prática que possa ser explicada, reproduzida e demonstrada em um portfólio. Trabalhe sempre em ambiente de desenvolvimento e com ativos de teste.

## Etapa 1 — Fundamentos e apps

- Entender apps, casos de uso, proprietários, funções de desenvolvedor/testador e modos.
- Mapear o fluxo de login, tokens, permissões e acesso avançado.
- Entregável: diagrama do ciclo de vida de um app e uma tabela que associe cada permissão ao dado e ação permitidos.
- Fonte: [criação de app](https://developers.facebook.com/documentation/development/create-an-app), [modos do app](https://developers.facebook.com/documentation/development/build-and-test/app-modes).

## Etapa 2 — Graph API

- Praticar chamadas GET versionadas, campos, paginação, erros e limites de volume.
- Fazer um diagnóstico de token sem salvar nem imprimir credenciais.
- Entregável: coleção de chamadas de leitura com dados sintéticos e explicação da resposta.
- Fonte: [Graph API](https://developers.facebook.com/docs/graph-api/overview/), [limites de volume](https://developers.facebook.com/docs/graph-api/overview/rate-limiting/).

## Etapa 3 — WhatsApp Business Platform

- Percorrer configuração de app/número de teste, envio de mensagem de teste e recebimento por webhook, sempre para destinatários de teste autorizados.
- Estudar templates, janela de atendimento, falhas, retries e idempotência antes de desenhar um fluxo real.
- Entregável: integração mínima com mock local de webhook e sequência de setup reproduzível.
- Fonte: [plataforma](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/).

## Etapa 4 — Instagram Platform e Messaging

- Distinguir Instagram Login e fluxos com Facebook Login/Página, requisitos de conta, permissões e host/API de cada um.
- Começar com leitura de perfil e mídia autorizados; depois estudar publicação e mensagens em fluxos de teste, respeitando permissões e políticas.
- Entregável: matriz dos fluxos de login e um exemplo compatível com um único fluxo escolhido.
- Fontes: [Instagram Platform](https://developers.facebook.com/documentation/instagram-platform), [Instagram Messaging](https://developers.facebook.com/documentation/business-messaging/instagram-messaging).

## Etapa 5 — Webhooks e operação

- Validar assinatura conforme os exemplos oficiais, responder rápido, processar eventos de modo idempotente e tolerar repetição/atraso.
- Planejar logs sem tokens nem conteúdo privado, monitoramento, limites, retries e rotação de segredos.
- Entregável: receptor de webhook testável com fixtures sintéticas e notas de observabilidade.
- Fonte: [Webhooks da Meta](https://developers.facebook.com/docs/graph-api/webhooks/).

## Etapa 6 — MCP oficial e ferramentas para agentes

- Ler o guia oficial do Meta Social Technologies MCP e listar ferramentas disponíveis, escopos e efeitos.
- Separar leitura de escrita, exigir revisão humana para operações que enviem conteúdo ou alterem ativos e usar app de teste.
- Entregável: inventário de capacidades e procedimento de uso com princípio do menor privilégio.
- Fonte: [Meta Social Technologies MCP](https://developers.facebook.com/documentation/mcp/devtools-mcp).

## Critério de conclusão

Para cada entregável, outra pessoa deve conseguir repetir o exercício sem acesso a credenciais suas, sem dados reais e sem depender de endpoints não documentados. Descreva decisões, limitações e fonte oficial.
