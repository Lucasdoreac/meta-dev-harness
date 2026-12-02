# Segurança

- Nunca abra um issue público com token, app secret, OTP, payload privado ou identificador de cliente.
- Não faça commit de `.env` nem de credenciais. O arquivo já é ignorado pelo Git.
- Use tokens de teste com menor privilégio e revogue-os no painel oficial quando deixarem de ser necessários.
- Remova dados pessoais de capturas, fixtures e logs.
- Para qualquer segredo publicado por acidente, revogue/rotacione primeiro pelo painel oficial da Meta; depois remova o histórico exposto e registre o incidente sem republicar o valor.
- Este repositório é público; não use informações privadas da sua conta nos exemplos.
