# RN-02 — Coleção (consoles e jogos)

**Versão:** 1.0  
**Escopo:** CRUD, isolamento, versão digital, busca externa

## Regras

### RN-02.1 — Isolamento por usuário
- Cada console/jogo pertence a um `userId`
- Usuário A **não** vê, edita ou apaga itens do usuário B
- Update/delete inexistente ou de outro dono → **404**

### RN-02.2 — Console
Campos obrigatórios: nome, data, fabricante, geração, mídia, preço pago, valor estimado, nota.

### RN-02.3 — Jogo
- Obrigatórios: nome, data, desenvolvedora, pelo menos 1 gênero, `consoleName`, preços, nota
- `consoleId` é opcional (liga automaticamente se o usuário já tem console com o mesmo nome)
- `isDigital = true` marca versão somente digital e aparece como “· Digital” na listagem

### RN-02.4 — Busca ao cadastrar jogo
Ordem de fontes: catálogo local de clássicos → RAWG → Steam (fallback).

## Critérios de aceite
- [ ] Criar console e jogo autentica e lista só do usuário
- [ ] Jogo digital exibe indicação na UI
- [ ] Sem gênero, o formulário impede o envio

## Testes relacionados
- `e2e/tests/collection.spec.js`
