# RN-04 — Quiz diário

**Versão:** 1.0  
**Escopo:** geração diária, submit, reset demo

## Regras

### RN-04.1 — Um quiz por usuário por dia
O “dia” é calculado em **UTC** (`getTodayUtcRange`).  
Se já existe registro do dia, reutiliza; senão cria 5 perguntas sorteadas.

### RN-04.2 — Gabarito oculto
Antes de responder, a API **não** envia `correctAnswer`.  
Depois de `answered = true`, devolve para feedback.

### RN-04.3 — Submit
- Exige array de 5 índices
- Se já respondido → **400**
- Score 5 → tenta conceder `QUIZ_MASTER`

### RN-04.4 — Reset (demo / teste)
- Disponível só para admins (`PRIMARY_ADMIN` / `SECONDARY_ADMIN`)
- Apaga o quiz do dia e gera outro conjunto, evitando perguntas recentes
- Usuário comum **não vê** o botão “Resetar quiz (demo)”
- API `POST /api/quiz/reset` → **403** para comum

## Critérios de aceite
- [ ] Comum não vê botão de reset
- [ ] Admin vê e pode resetar
- [ ] Reset sem admin na API → 403

## Testes relacionados
- `e2e/tests/roles.spec.js`
- `e2e/tests/quiz-permissions.spec.js`
