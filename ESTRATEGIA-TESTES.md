# Estratégia de testes — SMAUG (Playwright)

Este documento explica **como** testamos o SMAUG, **o que** cada camada cobre e **como** rodar os testes.  
As regras de negócio versionadas ficam em [`docs/regras-negocio/`](./docs/regras-negocio/).

---

## 1. Pirâmide / camadas usadas no projeto

```
        ┌─────────────────────┐
        │  E2E (Playwright)   │  ← navegador real + UI + API
        │  pasta: e2e/        │
        └─────────┬───────────┘
                  │
        ┌─────────▼───────────┐
        │  API checks no E2E  │  ← fetch direto em /api (401/403/CRUD)
        └─────────┬───────────┘
                  │
        ┌─────────▼───────────┐
        │  Specs de negócio   │  ← docs/regras-negocio/*.md (fonte da verdade)
        └─────────────────────┘
```

| Camada | Ferramenta | Objetivo |
|---|---|---|
| Especificação | Markdown versionado | Descrever regras (dado/quando/então) |
| E2E | Playwright | Simular usuário no Chrome: login, menus, botões de teste, redirects |
| API no E2E | `fetch` helpers | Validar status HTTP (401/403/201) sem depender só da UI |
| Manual | Swagger | Exploração e demo em aula (`/api-docs`) |

> Ainda não há suíte unitária isolada (Jest/Vitest). A prioridade acadêmica aqui é **E2E + regras documentadas**.

---

## 2. O que é o Playwright (em português claro)

O Playwright abre um **navegador controlado por código**.  
O teste:

1. abre `http://localhost:5173`
2. preenche formulários (`data-testid`)
3. clica em botões
4. verifica se a URL / texto / elemento apareceu ou sumiu

Também chama a API (`http://localhost:3000/api`) para:

- criar usuários de teste rapidamente
- promover adm secundário
- afirmar que comum recebe **403** em rotas admin

Assim cobrimos **frontend + backend + permissões** de ponta a ponta.

---

## 3. Ligação regra → teste

| Regra | Teste |
|---|---|
| RN-01 autenticação | `e2e/tests/auth.spec.js` |
| RN-01 rotas protegidas | `e2e/tests/protected-routes.spec.js` |
| RN-02 coleção | `e2e/tests/collection.spec.js` |
| RN-03 / RN-04 / RN-05 papéis e testes | `e2e/tests/roles.spec.js` |

Cada arquivo `.spec.js` cita o código da regra no comentário do `describe`.

---

## 4. Estrutura dos arquivos de teste

```
e2e/
├── package.json              # dependência @playwright/test
├── playwright.config.js      # baseURL, browser, timeouts
├── helpers/
│   ├── api.js                # register/login/promote via HTTP
│   └── ui.js                 # login/register/logout pela tela
└── tests/
    ├── auth.spec.js
    ├── protected-routes.spec.js
    ├── roles.spec.js
    └── collection.spec.js
```

**Helpers** evitam repetir código. Exemplo mental:

- `registerUser()` → POST `/auth/register` e devolve `{ token, user, password }`
- `loginViaUi(page, …)` → preenche `login-email` / `login-password` e clica em Entrar

**`data-testid`** nos componentes (Login, Register, Navbar, Quiz, Achievements, Dashboard) deixa os seletores estáveis — não quebram se mudar o CSS.

---

## 5. Como os testes de papel funcionam (o mais importante)

### Usuário comum
1. API registra email único (`e2e....@smaug.test`)
2. UI faz login
3. Assertivas:
   - `#quiz-reset-button` **não existe**
   - `#achievements-admin-panel` **não existe**
   - menu Usuários **não existe**
4. API: `POST /quiz/reset` e `POST /achievements/grant-all` → **403**

### Adm secundário
1. Login do adm principal (env ou padrão local)
2. Registra usuário novo e promove com `PATCH /users/:id/role`
3. Login do secundário na UI
4. Vê botões de teste; **não** vê Usuários; `GET /users` → **403**

### Adm principal
1. Login com `leonardodavimelo@live.com`
2. Vê menu Usuários + painéis de teste

Variáveis opcionais:

```bash
E2E_ADMIN_EMAIL=leonardodavimelo@live.com
E2E_ADMIN_PASSWORD=123456
E2E_BASE_URL=http://localhost:5173
E2E_API_URL=http://localhost:3000/api
```

Se o adm principal não existir no banco, os testes que dependem dele fazem **skip** (não falham a suíte inteira).

---

## 6. Como rodar

### Pré-requisitos
1. PostgreSQL + migrations + seed  
2. Backend: `cd backend && npm run dev` → `:3000`  
3. Frontend: `cd frontend && npm run dev` → `:5173`  

Se as portas padrão estiverem ocupadas por outro projeto:

```bash
# backend
cd backend
$env:PORT=3010; npm run dev

# frontend (aponta para a API acima)
cd frontend
$env:VITE_PORT=5180
$env:VITE_API_URL="http://localhost:3010/api"
npm run dev

# e2e
cd e2e
$env:E2E_BASE_URL="http://localhost:5180"
$env:E2E_API_URL="http://localhost:3010/api"
npm test
```

### Instalar Playwright (primeira vez)

```bash
cd e2e
npm install
npx playwright install chromium
```

### Executar

```bash
cd e2e
npm test                 # headless
npm run test:headed      # vê o browser
npm run test:ui          # modo interativo Playwright
npm run report           # abre relatório HTML da última execução
```

---

## 7. Fluxo de um teste (passo a passo)

Exemplo: *“comum não vê reset do quiz”*

1. Playwright sobe Chromium  
2. `registerUser()` cria conta via API (rápido, sem UI)  
3. `loginViaUi()` autentica na tela e grava o JWT no `localStorage` (via fluxo real do app)  
4. `page.goto('/quiz')`  
5. `expect(getByTestId('quiz-reset-button')).toHaveCount(0)`  
6. Chamada API com o token do comum em `/quiz/reset` → espera 403  

Se algum passo falhar, o Playwright salva **screenshot** e, se configurado, **trace/vídeo**.

---

## 8. Boas práticas adotadas

- Emails únicos por execução (`Date.now`) → evita conflito 409  
- Um worker (`workers: 1`) → menos corrida em dados compartilhados  
- Specs curtos e nomeados com o código da RN  
- Dupla verificação UI + API nas permissões (esconder botão **e** bloquear endpoint)  
- Regras de negócio em Git → mudanças de produto ficam rastreáveis

---

## 9. O que ainda pode evoluir

- Testes unitários de `quizService` / `achievementService`  
- CI (GitHub Actions) subindo Postgres + app + Playwright  
- Fixture que limpa dados E2E periodicamente  
- Mais cenários de coleção (filtros, delete confirm)

---

## 10. Resumo em uma frase

**As regras de negócio ficam escritas em Markdown versionado; o Playwright valida essas regras abrindo o sistema como um usuário real e checando também as respostas da API (principalmente 401/403).**
