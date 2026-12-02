# Meta Dev Harness

Ambiente de estudo e desenvolvimento para integrações com **APIs oficiais da Meta** — preparado como portfólio técnico e como harness modular de agente.

**A adaptação Harness² está feita:** os oito componentes editáveis estão mapeados para system prompt, guardrails, memory, tool guidance, subagents, skills, scripts e plugins. A implementação é baseada em arquivos, com avaliação manual Propose–Probe–Compare–Compose; ela não executa o motor/benchmarks do Google Research nem exige Vertex AI. Veja [a pesquisa e adaptação](docs/adaptacao-harness2.md).

## Foco Meta

- Configuração e ciclo de vida de apps.
- Graph API, permissões, modos e revisão.
- WhatsApp Business Platform, incluindo webhooks e mensagens de teste.
- Instagram Platform e Messaging, com cada fluxo de login separado.
- Meta Social Technologies MCP oficial, começando por **Read**.
- Segurança, tratamento de erros e evidências reproduzíveis.

## Comece aqui

Requisitos para os scripts: Node.js 20.6 ou superior.

```bash
cp .env.example .env
# Edite .env localmente; nunca cole o token no chat ou no Git
npm run doctor
npm run smoke:graph
```

O smoke check faz somente uma solicitação **GET** à Graph API, usando `/me?fields=id`. Ele não envia mensagens, cria inscrições ou altera ativos e oculta o corpo da resposta. Esse exercício precisa de um token que tenha acesso a `/me`; **não valida credenciais de WhatsApp nem de Instagram**. Configure a versão atual indicada pela documentação oficial.

## Os oito componentes

| Componente | Arquivo/área |
|---|---|
| System prompt | `harness/components/system-prompt.md` |
| Guardrails | `harness/components/guardrails.md` e `AGENTS.md` |
| Memory | `harness/memory/lessons.md` |
| Tool guidance | `harness/components/tool-guidance.md` |
| Subagents | `harness/subagents/` |
| Skills | `harness/skills/` |
| Scripts | `scripts/` |
| Plugins | `harness/plugins.json` |

O perfil que amarra os arquivos está em `harness/profile.yaml`. Os casos sintéticos e a rubrica para comparar alterações estão em `harness/evals/`.

## Estrutura principal

- `AGENTS.md`: regras globais para agentes no projeto.
- `docs/fontes-oficiais.md`: índice de fontes Meta.
- `docs/trilha-de-aprendizado.md`: plano de especialização profissional.
- `docs/modelo-operacional.md`: fluxo de investigação e implementação.
- `docs/adaptacao-harness2.md`: pesquisa e limites da adaptação Harness².
- `docs/templates/`: brief e diário de experimento.
- `scripts/doctor.mjs`: verifica variáveis sem imprimir segredos.
- `scripts/graph-smoke.mjs`: leitura mínima da Graph API.

## Ciclo de melhoria

Escolha um caso em `harness/evals/cases.jsonl`, mude um único componente, compare a versão anterior e a proposta com a [rubrica](harness/evals/rubric.md), e só guarde a lição se houver evidência sem perda de segurança. Não use dados reais na avaliação.

## Fontes e segurança

Siga [a trilha](docs/trilha-de-aprendizado.md) e o [mapa de documentação oficial](docs/fontes-oficiais.md). Tokens, app secrets, OTPs, conversas e dados de clientes não entram no repositório. Consulte [SECURITY.md](SECURITY.md).

Projeto independente de estudo, não afiliado à Meta ou ao Google. Não é certificação nem produto oficial de nenhuma das empresas.

**Licença:** nenhuma licença de reutilização foi definida ainda.
