# Regras de Negócio — SMAUG

Este diretório versiona a **especificação funcional** do sistema.  
Cada arquivo `RN-XX-*.md` descreve regras que o produto deve obedecer e que os testes (Playwright / API) devem validar.

| Código | Arquivo | Tema |
|---|---|---|
| RN-01 | [RN-01-autenticacao.md](./RN-01-autenticacao.md) | Registro, login, JWT, rotas protegidas |
| RN-02 | [RN-02-colecao.md](./RN-02-colecao.md) | Consoles, jogos, isolamento por usuário |
| RN-03 | [RN-03-conquistas.md](./RN-03-conquistas.md) | Desbloqueio e feedback de achievements |
| RN-04 | [RN-04-quiz.md](./RN-04-quiz.md) | Quiz diário e reset de demonstração |
| RN-05 | [RN-05-papeis-e-permissoes.md](./RN-05-papeis-e-permissoes.md) | Adm principal, secundário e usuário comum |

**Como usar**

1. Leia a regra (dado / quando / então).
2. Localize o teste Playwright correspondente em `e2e/tests/`.
3. Se mudar a regra no código, atualize o `.md` **e** o teste no mesmo commit.

Estratégia completa: [`../../ESTRATEGIA-TESTES.md`](../../ESTRATEGIA-TESTES.md)
