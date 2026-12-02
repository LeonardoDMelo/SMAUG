# RN-01 — Autenticação e sessão

**Versão:** 1.0  
**Escopo:** registro, login, JWT, rotas privadas

## Regras

### RN-01.1 — Registro
- **Dado** um email ainda não cadastrado  
- **Quando** o usuário envia nome, email e senha válidos  
- **Então** a API cria a conta, devolve `token` + `user` (sem senha) e o frontend entra logado

### RN-01.2 — Email único
- **Dado** um email já existente  
- **Quando** alguém tenta registrar de novo  
- **Então** a API responde **409** com mensagem de email já cadastrado

### RN-01.3 — Login válido
- **Dado** credenciais corretas  
- **Quando** o usuário faz login  
- **Então** recebe JWT e é redirecionado ao Dashboard

### RN-01.4 — Login inválido
- **Dado** senha ou email incorretos  
- **Quando** tenta logar  
- **Então** vê mensagem de erro (ex.: “Credenciais inválidas”) e **não** acessa área logada

### RN-01.5 — Rotas protegidas (frontend)
- **Dado** usuário deslogado  
- **Quando** acessa `/`, `/games`, `/consoles`, `/quiz`, `/achievements`, `/users`  
- **Então** é redirecionado para `/login`

### RN-01.6 — Rotas protegidas (API)
- **Dado** request sem `Authorization: Bearer <token>`  
- **Quando** chama endpoint privado  
- **Então** a API responde **401**

### RN-01.7 — Logout
- **Dado** usuário logado  
- **Quando** clica em Sair  
- **Então** o token é removido e novas tentativas de área privada voltam ao login

## Critérios de aceite (testes)
- [ ] Cadastro com email único entra no Dashboard
- [ ] Login com senha errada mostra erro
- [ ] Deslogado não permanece em rota privada
- [ ] API privada sem token retorna 401

## Testes relacionados
- `e2e/tests/auth.spec.js`
- `e2e/tests/protected-routes.spec.js`
