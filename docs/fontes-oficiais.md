# Mapa de fontes oficiais

Ponto de partida e índice. A documentação muda; confirme a página do produto e seu changelog antes de cada implementação. **Verificado em 2026-12-02.**

## Meta for Developers

- [Documentação para desenvolvedores da Meta](https://developers.facebook.com/docs/?locale=pt_BR)
- [Criar um app](https://developers.facebook.com/documentation/development/create-an-app)
- [Modos do app](https://developers.facebook.com/documentation/development/build-and-test/app-modes)
- [Graph API: visão geral](https://developers.facebook.com/docs/graph-api/overview/)
- [Webhooks da Meta](https://developers.facebook.com/docs/graph-api/webhooks/)
- [Webhooks: primeiros passos](https://developers.facebook.com/docs/graph-api/webhooks/getting-started/)
- [Limites de volume](https://developers.facebook.com/docs/graph-api/overview/rate-limiting/)

## WhatsApp Business Platform

- [Visão geral da plataforma](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview.md)
- [Cloud API: primeiros passos](https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started.md)
- [Webhooks: visão geral](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview.md)
- [Criar um endpoint de webhook](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint.md)
- [Políticas da plataforma](https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement.md)
- [Índice completo da documentação WhatsApp](https://developers.facebook.com/documentation/business-messaging/whatsapp/llms.txt)

## Instagram

- [Visão geral do Instagram Platform](https://developers.facebook.com/documentation/instagram-platform/overview.md)
- [Instagram API com Unified Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login.md)
- [Unified Login: primeiros passos](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login/get-started.md)
- [Instagram API com Instagram Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login.md)
- [Instagram Login: primeiros passos](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started.md)
- [Instagram API com Facebook Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login.md)
- [Webhooks do Instagram](https://developers.facebook.com/documentation/instagram-platform/webhooks.md)
- [Changelog do Instagram Platform](https://developers.facebook.com/docs/instagram/platform/instagram-api/changelog/)
- [Índice completo da documentação Instagram](https://developers.facebook.com/documentation/instagram-platform/llms.txt)

> Há mais de um fluxo de login e integração, com hosts, permissões e requisitos próprios. Selecione um fluxo documentado e não misture exemplos entre eles.

## MCP oficial da Meta

- [Meta Social Technologies MCP](https://developers.facebook.com/documentation/mcp/devtools-mcp)
- [Conectar um cliente MCP à Meta](https://developers.facebook.com/documentation/mcp/connect-an-mcp-client)

A documentação consultada descreve o servidor como beta, com transporte Streamable HTTP e endpoint `https://mcp.facebook.com/devtools`. Os escopos são **Read** (leitura) e **Manage** (inclui escrita); operações de Business Portfolio também podem exigir `business_management`. Confira a lista atual de clientes, ferramentas e escopos antes de conectar.

**Atenção ao efeito:** Manage permite criar, atualizar e remover inscrições de webhook e enviar um payload de teste que chega ao callback real. As ferramentas de ciclo de vida podem criar apps e adicionar casos de uso; a documentação consultada diz que um caso de uso adicionado não pode ser removido pela ferramenta. Comece por Read e só habilite capacidades de escrita quando houver um exercício definido e um app de teste.

## Ficha para cada implementação

Registre no brief ou diário de experimento:

- Produto e caso de uso.
- URL exata da documentação e data consultada.
- Versão da API e host base.
- Tipo de login/token e permissões necessárias.
- Modo do app e requisitos de acesso/revisão.
- Dados e ativos usados (teste ou produção).
- Limites, política relevante, expiração e plano de rotação de credenciais.
- Resultado observado e erros, sem incluir segredos ou dados pessoais.
