# Modelo operacional

Use este fluxo em cada experimento ou integração.

1. **Defina o caso de uso.** Especifique ator, ativo, dado necessário e resultado esperado.
2. **Encontre a fonte oficial.** Guarde URL exata, data de consulta, versão da API e changelog relevante.
3. **Desenhe autorização mínima.** Identifique login/token, permissões, papéis e modo do app. Não solicite permissões por conveniência.
4. **Use ambiente de teste.** Confirme que o app, número, Página ou conta são de teste antes de executar qualquer escrita.
5. **Implemente e registre.** Remova segredos de logs; trate paginação, limites, timeouts, retries e idempotência conforme o fluxo.
6. **Revise política e acesso.** Verifique políticas, revisão de app, uso permitido e limites atuais.
7. **Registre evidência reproduzível.** Use fixtures sintéticas e anote resultado, erro e próximos passos.

## Antes de uma operação que escreve

Escreva uma confirmação local no brief contendo:

- Ação que será realizada.
- ID/nome do ativo de teste (sem segredos).
- Destinatário ou público, quando houver.
- Efeito esperado e forma de reversão.
- Evidência de que a operação é permitida no produto e política atuais.

Não automatize envios de mensagens, publicação, alteração de permissões, webhooks ou ativos de produção como parte de smoke tests.
