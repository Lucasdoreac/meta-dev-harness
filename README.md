# Meta Dev Harness

Um ambiente de estudo e desenvolvimento para construir integrações com **APIs oficiais da Meta**, documentar experimentos e transformar aprendizado em projetos demonstráveis.

O foco inicial acompanha seu trabalho recente com Meta for Developers: configuração de apps, WhatsApp Business Platform, Instagram Platform/Messaging, Graph API, webhooks e servidores MCP oficiais da Meta.

## Princípios

- Usar documentação, produtos, endpoints e SDKs publicados pela Meta.
- Registrar produto, versão da API, permissões necessárias, modo do app e data em cada experimento.
- Começar em contas, números e dados de teste; não enviar mensagens nem publicar conteúdo sem uma tarefa explícita.
- Guardar tokens e segredos fora do Git. O harness nunca imprime valores de credenciais.
- Confirmar na documentação vigente se um fluxo ainda é suportado antes de reutilizar exemplos.

## Comece aqui

Requisitos: Node.js 20.6 ou superior.

```bash
cp .env.example .env
# Edite .env localmente, sem compartilhar seu token
npm run doctor
npm run smoke:graph
```

O smoke check faz somente uma solicitação **GET** à Graph API, usando `/me?fields=id`. Ele não envia mensagens, cria inscrições ou altera ativos. Configure uma versão de API atual indicada pela documentação oficial. Tokens inadequados ou expirados falham sem revelar o valor do token.

## Estrutura

- `AGENTS.md`: instruções para agentes que trabalham neste repositório.
- `docs/fontes-oficiais.md`: mapa de documentação Meta por produto.
- `docs/trilha-de-aprendizado.md`: plano prático para desenvolver especialização demonstrável.
- `docs/modelo-operacional.md`: padrão para investigar, implementar e revisar integrações.
- `docs/templates/`: modelos de brief e diário de experimento.
- `scripts/doctor.mjs`: verifica variáveis locais sem exibir segredos.
- `scripts/graph-smoke.mjs`: teste de leitura para a Graph API.

## Configuração

Copie `.env.example` para `.env` e preencha apenas localmente:

- `META_GRAPH_API_VERSION`: versão vigente, no formato `vNN.0`.
- `META_ACCESS_TOKEN`: token de desenvolvimento com o menor conjunto de permissões necessário.

O script inicial exercita a Graph API. WhatsApp e Instagram podem usar fluxos, hosts, permissões e tipos de token específicos; consulte as fontes correspondentes antes de reaproveitar uma configuração.

## Trilha de profissionalização

Siga [a trilha prática](docs/trilha-de-aprendizado.md). Cada etapa deve gerar um artefato verificável: mapa de permissões, exemplo reproduzível, tratamento de webhook, registro de erros e explicação das escolhas.

## Segurança

Nunca faça commit de `.env`, tokens, app secrets, códigos de verificação, dados de clientes ou payloads reais. Use dados sintéticos nos exemplos. Consulte [SECURITY.md](SECURITY.md).

## Aviso

Projeto independente de estudo. Não é afiliado, patrocinado nem certificado pela Meta. Marcas e produtos pertencem aos respectivos titulares.

## Licença

Nenhuma licença de reutilização foi definida ainda. Consulte o mantenedor antes de reutilizar os arquivos.
