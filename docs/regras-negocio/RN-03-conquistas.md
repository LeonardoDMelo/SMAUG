# RN-03 — Conquistas

**Versão:** 1.0  
**Escopo:** desbloqueio automático e ações de teste (admin)

## Regras

### RN-03.1 — Catálogo
Conquistas seed: `FIRST_CONSOLE`, `FIRST_GAME`, `COLLECTOR_10`, `QUIZ_MASTER`.

### RN-03.2 — Desbloqueio automático
| Código | Condição |
|---|---|
| FIRST_CONSOLE | ≥ 1 console |
| FIRST_GAME | ≥ 1 jogo |
| COLLECTOR_10 | consoles + jogos ≥ 10 |
| QUIZ_MASTER | score 5/5 no quiz |

Não duplica: se já desbloqueada, não grava de novo.

### RN-03.3 — Feedback
Ao desbloquear, a API devolve `unlockedAchievements` e o frontend mostra toast + som.

### RN-03.4 — Ações de teste (admin)
Limpar / ativar / toggle só para `PRIMARY_ADMIN` ou `SECONDARY_ADMIN`.  
Usuário comum **não vê** a seção Admin/Teste nem botões Ativar/Desativar (teste).  
API correspondente responde **403** para comum.

## Critérios de aceite
- [ ] Comum não vê controles de teste em `/achievements`
- [ ] Admin vê seção Admin/Teste
- [ ] API de grant sem papel admin → 403

## Testes relacionados
- `e2e/tests/roles.spec.js`
- `e2e/tests/achievements-permissions.spec.js`
