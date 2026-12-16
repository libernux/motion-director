# motion-director

Responda e escreva sempre em português do Brasil.

### Padrões do ecossistema (obrigatório)

Este sistema segue os padrões comuns de todos os sistemas Invertus em
docs/PADROES.md (cópia de https://ds.corpdata.com.br/padroes.md): visual com
tokens por papel e cor da marca, login no padrão Corpdata, peças de tela,
versão semântica com changelog, aviso de atualização com botão fixo e
publicação automática do PR pronto. Leia antes de mudar qualquer tela, o
changelog ou o deploy. Onde este arquivo e docs/PADROES.md divergirem, vale a
regra mais específica deste repositório.

### O que vale aqui

Este repositório é uma skill (Markdown e scripts), sem telas, servidor nem deploy. Dos padrões, valem:

- **Versão e changelog:** `CHANGELOG.md` na raiz, formato `### [X.Y.Z] — AAAA-MM-DD — Título` com blocos `#### Adicionado`, `#### Alterado`, `#### Corrigido`, `#### Segurança`. Toda mudança que muda o que a skill faz entra no mesmo PR, e a versão do `template.json` acompanha a primeira entrada. Conferir com `node --test scripts/qa/changelog.test.mjs`.
- **Ondas:** mudança que vale para vários sistemas é um PR por sistema.
- **Credenciais:** nunca mostre o valor de uma credencial.

Visual, login, peças de tela, banco de ideias e aviso de atualização não se aplicam (não há tela).

### Regras deste repositório acima de docs/PADROES.md

Até o dono decidir o contrário: sem merge automático nem deploy (o PR fica aberto para revisão) e sem copiar ou usar credenciais sem o dono pedir na conversa.

Este repositório é um fork público de `devton/motion-director`, sem licença declarada. O Studio usa a skill própria (`studio-director/skill`) desde 20/11/2026; mudanças de conteúdo da skill vão para lá.
