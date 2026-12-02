# Instruções do harness Meta Dev

## Fontes e precisão

1. Para fatos sobre produtos Meta, use primeiro páginas de `developers.facebook.com`, documentação do Graph API e changelogs oficiais.
2. Vincule a fonte exata e anote quando foi consultada. Se a documentação não responder, marque a lacuna; não invente endpoints, permissões, limites ou requisitos de aprovação.
3. Registre a versão da API e revalide exemplos antes de os tratar como atuais.
4. Diferencie requisitos publicados pela Meta, observações de teste e hipóteses.

## Segurança por padrão

- Nunca peça, leia, copie, imprima ou faça commit de app secrets, access tokens, OTPs ou credenciais.
- Use variáveis locais ignoradas pelo Git; mostre apenas se uma variável está presente.
- Use contas e ativos de teste. Não envie mensagens, publique mídia, altere webhooks, permissões ou ativos sem pedido explícito para essa operação.
- Solicite somente as permissões mínimas. Explique qual dado cada permissão permite acessar.
- Não extraia dados de contas, seguidores, contatos ou conversas fora do uso autorizado e documentado pelas APIs oficiais.
- Não sugira scraping de interfaces, endpoints privados, engenharia reversa ou formas de contornar limites/revisão.
- Para o Meta Social Technologies MCP, comece pelo escopo Read. Manage pode alterar inscrições de webhook e enviar payloads a callbacks reais; ferramentas de ciclo de vida podem criar apps e adicionar casos de uso. Consulte a documentação oficial e avalie cada efeito antes de conectar ou agir.

## Implementação

- Prefira operações de leitura para diagnósticos.
- Para qualquer operação de escrita, descreva o efeito, o ativo alvo, o ambiente (teste/produção) e a forma de reversão antes de executá-la.
- Nunca registre payloads, IDs pessoais ou conteúdo de conversa real em fixtures; sintetize os exemplos.
- Inclua tratamento para erros, limites de volume, reenvio seguro de webhooks e idempotência quando aplicável.
- Preserve exemplos pequenos, reproduzíveis e vinculados a uma fonte oficial.
