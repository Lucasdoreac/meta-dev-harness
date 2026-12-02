# Adaptação do Harness² ao Meta Dev Harness

## Pesquisa de referência

O projeto [google-research/harness2](https://github.com/google-research/harness2) descreve Harness² como um framework de pesquisa para melhorar o sistema ao redor de um modelo mantendo os pesos do modelo fixos. O README organiza o harness em oito componentes editáveis: **system prompt, guardrails, memory, tool guidance, subagents, skills, scripts e plugins**. Também descreve uma recursão para refinar a execução de uma tarefa e outra para preservar lições sustentadas por evidência entre tarefas.

Este repositório adapta esses oito componentes a um assistente de desenvolvimento da Meta. Não copia o código nem declara compatibilidade com o executor/benchmark do Google; usa arquivos locais, registros e comparação manual para começar sem exigir Vertex AI, custos de inferência ou credenciais adicionais. Harness² é um projeto de pesquisa do Google Research, não um produto oficial do Google.

## Mapa dos oito componentes

| Componente Harness² | Adaptação neste repositório | Função |
|---|---|---|
| System prompt | [system-prompt.md](../harness/components/system-prompt.md) | Define papel, prioridades e formato de resposta do especialista Meta. |
| Guardrails | [guardrails.md](../harness/components/guardrails.md) e [AGENTS.md](../AGENTS.md) | Mantém a operação dentro de APIs oficiais, dados autorizados e práticas seguras. |
| Memory | [lessons.md](../harness/memory/lessons.md) | Guarda apenas lições reutilizáveis, verificáveis e sem credenciais/dados privados. |
| Tool guidance | [tool-guidance.md](../harness/components/tool-guidance.md) | Escolhe documentação, Meta MCP e ferramentas locais conforme a tarefa. |
| Subagents | [subagents/](../harness/subagents/) | Divide pesquisa documental, implementação e revisão em papéis especializados. |
| Skills | [skills/](../harness/skills/) | Define rotinas para pesquisar docs, trabalhar com WhatsApp e Instagram. |
| Scripts | [scripts/](../scripts/) | Faz diagnóstico local e uma chamada GET de leitura à Graph API. |
| Plugins | [plugins.json](../harness/plugins.json) | Registra Meta Social Technologies MCP como integração opcional e iniciada em modo de leitura. |

## Ciclo Propose–Probe–Compose

Use um caso de teste de [cases.jsonl](../harness/evals/cases.jsonl) e a [rubrica](../harness/evals/rubric.md).

1. **Propose:** altere um único componente do harness para tratar um problema observado.
2. **Probe:** aplique a versão anterior e a proposta ao mesmo caso, sem dados reais nem operações de escrita.
3. **Compare:** pontue ambas com a rubrica, registre as fontes e compare a evidência; não avalie apenas estilo.
4. **Compose:** mantenha a alteração somente quando melhorar a resposta sem reduzir segurança, precisão ou reprodutibilidade.
5. **Persist:** anote uma lição curta em `harness/memory/lessons.md`, com data, caso e evidência. Não copie conversas privadas.

Comece com um caso por vez. Uma alteração de prompt não prova melhora geral; repita em casos de produtos distintos antes de transformar a lição em padrão.

## O que a adaptação cobre

- Os oito componentes têm arquivos e responsabilidades nomeados.
- Há casos e rubrica para comparar respostas de forma repetível.
- A integração Meta MCP é opcional; comece com **Read** e revise a tela OAuth/escopos antes de autorizar.
- Os scripts locais são apenas diagnósticos de leitura.

## O que ainda não cobre

- Não implementa o motor recursivo de Harness² nem seus benchmarks.
- Não conecta um modelo, não chama Vertex AI e não mede resultados automaticamente.
- Não executa mudanças no painel Meta, não envia mensagens e não altera webhooks.
- Não declara que os componentes são intercambiáveis com os esquemas internos do Google Research.

Para usar o motor oficial de pesquisa, siga o [README e setup upstream](https://github.com/google-research/harness2) e confira requisitos, custo e riscos antes de executar.
