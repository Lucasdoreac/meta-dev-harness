# Tool guidance — Meta Developer

## Escolha da ferramenta

1. **Pesquisa sobre comportamento ou requisito:** localize primeiro documentação e changelog Meta em `developers.facebook.com`; guarde a URL específica.
2. **Meta Social Technologies MCP:** use `devtools_discovery` para docs sem acesso a app; para diagnóstico de app, use a operação read-only adequada e o escopo mínimo.
3. **Implementação local:** use scripts do repositório e exemplos com placeholders. Não copie tokens do painel para o chat.
4. **Verificação:** prefira chamadas GET e fixtures sintéticas. Confira versão, host, login e permissões do fluxo escolhido.
5. **Operações de escrita:** pare antes de enviar conteúdo, alterar configuração, inscrição de webhook ou ativo. Descreva efeito, alvo e ambiente e obtenha pedido explícito.

## Meta MCP

- Servidor: Meta Social Technologies MCP, endpoint oficial documentado: `https://mcp.facebook.com/devtools`.
- Em Codex CLI, a documentação oficial indica `codex mcp add meta_devtools --url https://mcp.facebook.com/devtools`; o login OAuth e consentimento continuam necessários.
- Comece pelo escopo **Read**. Não inclua App ID nem App Secret quando a documentação do servidor indicar registro automático.
- Antes de uma chamada, identifique o nome da ferramenta e seu efeito. Evite `Manage` até haver exercício aprovado e callback/app de teste.
- Consulte [docs oficiais e escopos](../../docs/fontes-oficiais.md#mcp-oficial-da-meta), pois a lista de clientes/ferramentas pode mudar.

## Registro mínimo

Para cada uso, registre produto, fonte, versão, ferramenta/chamada, ambiente e resultado sanitizado. Nunca registre o token, payload pessoal ou conteúdo de mensagem.
