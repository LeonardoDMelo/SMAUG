# RN-05 — Papéis e permissões

**Versão:** 1.0  
**Escopo:** categorias de conta e tela de usuários

## Papéis

| Papel | Valor no banco | Quem é |
|---|---|---|
| Adm principal | `PRIMARY_ADMIN` | Email fixo `leonardodavimelo@live.com` |
| Adm secundário | `SECONDARY_ADMIN` | Concedido pelo adm principal |
| Usuário comum | `USER` | Padrão de novos cadastros |

## Regras

### RN-05.1 — Bootstrap do adm principal
Em register/login/`/me`, se o email for o principal, o sistema **força** `PRIMARY_ADMIN`.

### RN-05.2 — O que cada papel pode ver/fazer

| Capacidade | Principal | Secundário | Comum |
|---|---|---|---|
| Funções teste (quiz reset, grant conquistas) | Sim | Sim | Não |
| Tela `/users` e menu Usuários | Sim | Não | Não |
| Conceder/remover adm secundário | Sim | Não | Não |
| Coleção / quiz normal / dashboard | Sim | Sim | Sim |

### RN-05.3 — Tela de usuários (só principal)
- Lista todos os cadastrados
- Checkbox “Adm secundário” + botão Salvar
- Não permite alterar o próprio papel do adm principal

### RN-05.4 — Proteção API
- Rotas de teste → `requireAdmin` (403 se comum)
- `/api/users` → `requirePrimaryAdmin` (403 se secundário ou comum)

## Critérios de aceite
- [ ] Comum sem menu Usuários e sem botões de teste
- [ ] Secundário com testes, sem Usuários
- [ ] Principal com Usuários + testes
- [ ] `GET /api/users` como comum/secundário → 403

## Testes relacionados
- `e2e/tests/roles.spec.js`
- `e2e/tests/users-admin.spec.js`
