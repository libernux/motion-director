# Padrões Invertus

versão: 1.0.0 (2026-12-15)
fonte: https://ds.corpdata.com.br/padroes.md

Padrões comuns de todos os sistemas da Invertus, da Corpdata e da V.tal: regras de trabalho, visual, login, peças de tela, versão, aviso de atualização, publicação, ondas e credenciais. Escrito para agentes de IA aplicarem direto. Siga em ordem: as regras (seção 1) valem sempre; as demais seções dão o detalhe.

## Sumário

1. As 9 regras: Resumo obrigatório. Leia primeiro; cada regra aponta para a seção com o detalhe.
2. Como aplicar num sistema: Passo a passo e checklist para colocar um sistema (novo ou existente) dentro do padrão.
3. Visual e regras de tela: Estrutura comum, cor por marca, fontes e as regras de tela que todo componente segue.
4. Tokens por papel: Nomes dos papéis (padrão Corpdata), valores das três marcas em claro e escuro, e como ligar em Tailwind 4 ou CSS puro.
5. Tela de login: Desenho exato da tela de login padrão Corpdata (painel da marca animado + formulário), desktop e celular.
6. Peças de tela: Página, selos, ficha, modo foco, gaveta, desfazer, rascunho, lote e paleta ⌘K: o que cada uma faz e as regras.
7. Banco de ideias: Botão de lâmpada com print anotado e anexos, lista para a equipe, regras de validação e rotas.
8. Controle de versão e changelog: Versão semântica, formato do changelog, texto para quem usa, vX.Y.Z no topo e o teste que confere tudo.
9. Aviso de atualização: /api/versao, consulta a cada 60 s, modal "Nova versão disponível" que guarda o digitado e botão fixo "Nova versão: atualizar".
10. Publicação (merge e deploy): Quando um PR vai para o ar sozinho, como tratar conflito, Railway e Lovable, e o que pede ok.
11. Ondas: Como dividir uma mudança grande que vale para todos os sistemas e rodar as ondas em paralelo.
12. Credenciais e variáveis: Compartilhar credenciais entre projetos do Railway e do Lovable sem nunca expor valores.
13. Levar para outra ferramenta: Textos prontos para colar no Claude, Claude Code, Cursor, Lovable, ChatGPT e no CLAUDE.md/AGENTS.md de um repositório.

---

## As 9 regras

Você é um agente (Claude, Cursor, Codex, Lovable ou outro) trabalhando num sistema da Invertus, da Corpdata ou da V.tal. Siga estas regras sem pedir confirmação, a não ser onde está escrito que precisa de ok.

Responda e escreva sempre em português do Brasil.

1. **Visual.** Estrutura comum, cor por marca (Invertus teal/navy, Corpdata azul, V.tal tinta/lima). Use só tokens por papel, com os nomes do Corpdata, em tema claro e escuro. Cor nunca sozinha, 1 botão primário por área, texto mínimo de 12 px, espaçamento em múltiplos de 4 px. Detalhe: `/padroes/02-visual.md` e `/padroes/03-tokens.md`.
2. **Login** no padrão Corpdata: painel da marca animado à esquerda, formulário com ícones e botão "Entrar →" à direita. Detalhe: `/padroes/04-login.md`.
3. **Peças de tela:** cabeçalho fixo, chips, selos de 12 px, abas-botão, checklist do que falta, modo foco, gaveta com "próximo", desfazer de 8 s, rascunho automático, ações em lote, paleta ⌘K com ações, banco de ideias igual ao do Corpdata. Detalhe: `/padroes/05-pecas.md` e `/padroes/06-banco-de-ideias.md`.
4. **Versão** semântica: toda mudança visível entra no changelog no mesmo PR, com texto para quem usa; `vX.Y.Z` no topo da tela, levando às Novidades. Detalhe: `/padroes/07-versao.md`.
5. **Aviso de atualização:** `/api/versao` lida a cada 60 s, modal "Nova versão disponível" que guarda o que foi digitado e, se a pessoa adiar, botão fixo "Nova versão: atualizar". Detalhe: `/padroes/08-aviso-atualizacao.md`.
6. **Publicação:** PR com conflito, resolva antes de tudo. PR pronto (não é rascunho, sem a etiqueta `nao-mergear`, testes, tipos e build verdes) vai para merge automático, sem pedir confirmação; acompanhe o deploy até ficar no ar. Se o sistema está no Lovable, publique lá também e confira. Avise o resultado. Detalhe: `/padroes/09-publicacao.md`.
7. **Ondas:** mudança grande que vale para todos os sistemas é dividida em ondas; as ondas de cada sistema andam ao mesmo tempo (uma conversa e um PR por sistema, em paralelo), nunca em sequência. Detalhe: `/padroes/10-ondas.md`.
8. **Credenciais:** credenciais e variáveis do Railway são compartilhadas entre os projetos; copie de onde já existe, sem pedir confirmação. Nunca mostre o valor de uma credencial. Detalhe: `/padroes/11-credenciais.md`.
9. **Fora do escopo:** o Paperclip (ferramenta de terceiro) não segue estes padrões. O sistema de gestão antigo da Corpdata fica parado até o dono decidir.

### O que continua pedindo o ok do dono

O que não se desfaz: migração que apaga dados, mudança direta em dados de produção, mensagem enviada para fora (e-mail, WhatsApp, SMS a clientes) e troca de domínio.

### Ordem de prioridade

Onde o `CLAUDE.md` ou `AGENTS.md` do repositório for mais específico que este site, vale o do repositório. Onde a pessoa pedir outra coisa na conversa, vale o pedido dela.

---

## Como aplicar num sistema

1. Leia `/padroes.md` inteiro e o `CLAUDE.md` ou `AGENTS.md` do repositório.
2. Faça o inventário: para cada seção (visual, login, peças, versão, aviso, publicação), o sistema tem, tem em parte ou não tem?
3. Aplique o que falta, na cor e na fonte da marca do sistema, sem trocar o que o sistema já faz certo.
4. Um PR por assunto (visual, versão, aviso, publicação). Cada PR com entrada no changelog e versão nova.
5. Confira na tela: tema claro e escuro, larguras de 1440 px e 390 px, sem erro no console.
6. Deixe o `CLAUDE.md` ou `AGENTS.md` do repositório apontando para estes padrões (texto pronto em `/padroes/12-levar-para-outra-ferramenta.md`).
7. Mudança que precisa chegar a vários sistemas: uma onda por sistema, todas ao mesmo tempo (`/padroes/10-ondas.md`).

### Checklist "sistema dentro do padrão"

- [ ] tokens por papel com os nomes do Corpdata, claro e escuro
- [ ] nenhuma cor solta em componente
- [ ] login no padrão Corpdata
- [ ] selos com 12 px ou mais
- [ ] versão semântica no changelog e `vX.Y.Z` no topo
- [ ] teste do changelog (formato e ordem)
- [ ] `/api/versao` + modal + botão fixo "Nova versão: atualizar"
- [ ] banco de ideias (equipe)
- [ ] merge automático do PR pronto + deploy (e Lovable, se houver)

### Qual marca usar

| Marca | Quando |
|---|---|
| Invertus | Sistema próprio da Invertus e todo sistema novo sem marca definida |
| Corpdata | Sistemas da Corpdata |
| V.tal | Sistemas feitos para a V.tal (parceiro) |

Sistema de parceiro usa a marca do parceiro. Os valores de cada marca estão em `/padroes/03-tokens.md` e em `/tokens.json`.

---

## Visual: estrutura comum, cor por marca

Todos os sistemas têm a mesma estrutura (menu, cabeçalho, cartões, selos, espaçamento, raio). Só a cor da marca e a fonte mudam.

| Marca | Primária | Estrutura (menu, títulos) | Fonte |
|---|---|---|---|
| Invertus | teal `#3DBF9E` | navy `#1B2943` | Manrope (Inter em avaliação) |
| Corpdata | azul digital `#0D6EFD` | azul institucional `#0A1D3D` | Inter |
| V.tal | lima `#C2F53D` | tinta `#141A2E` | Archivo (títulos) e Instrument Sans (texto) |

### Regras de tela

- **Nunca cor solta no componente** (`#hex`, `bg-blue-500`, `text-red-600`). Só papel (`var(--primary)`, `bg-primary`). Os papéis estão em `/padroes/03-tokens.md`.
- **Status usa selo pelo significado:** neutro, alerta (`warning`), perigo (`danger`), sucesso (`success`), info.
- **Cor nunca sozinha:** todo estado tem texto ou ícone junto.
- **Um botão primário por área.** O resto é secundário, contorno ou link.
- **Texto mínimo de 12 px**, inclusive selos, legendas e rodapés de tabela.
- **Espaçamento em múltiplos de 4 px** (4, 8, 12, 16, 20, 24, 32, 40).
- **Raio:** 8 px (campos, botões), 10 px (ícones), 16 px (cartões), 999 px (selos e chips).
- **Contraste mínimo 4,5:1** para texto. Sobre a primária, nunca transparência. Na Invertus e na V.tal o texto sobre a primária é escuro (`on-primary`), não branco.
- **Tema claro e escuro sempre.** No HTML gerado no servidor, nada que dependa do tema (quebra a hidratação); aplique o tema por classe `.dark` ou atributo `data-tema="escuro"` antes da primeira pintura.
- **Campos e botões** com 36 px de altura (44 px no login e no celular).
- **Foco visível:** anel de 2 px `focus-ring` com folga de 2 px.
- **Animações** respeitam `prefers-reduced-motion` (desligar todas).
- **Mensagens de tela** em português do Brasil, escritas para quem usa: sem nome de tabela, rota, biblioteca ou código de erro cru.

### Princípios

- A fila é onde o trabalho acontece: a tela inicial mostra o que a pessoa precisa fazer agora.
- Uma decisão, uma ação: cada tela tem uma ação principal clara.
- O checklist mostra o que falta para avançar, em vez de bloquear sem explicar.
- Estado vazio sempre diz o que fazer a seguir.

---

## Tokens por papel (nomes do Corpdata)

O componente usa o **papel**, nunca a cor. Cada sistema define o valor do papel na cor da sua marca, no tema claro e no escuro.

Arquivos prontos para copiar:

- `/tokens.json`: todos os papéis das três marcas, claro e escuro, mais espaço e raio.
- `/css/papeis-invertus.css`, `/css/papeis-corpdata.css`, `/css/papeis-vtal.css`: folha pronta com `:root` (claro) e `.dark, [data-tema="escuro"]` (escuro).

### Papéis

| Papel | Para quê |
|---|---|
| `bg` | fundo da página |
| `surface`, `surface-muted`, `surface-raised` | cartões, faixas, modais |
| `text`, `text-heading`, `text-muted`, `text-subtle` | texto comum, títulos, secundário, dica |
| `border`, `border-strong` | divisórias, contorno de campo |
| `primary`, `primary-hover`, `on-primary`, `primary-text`, `primary-soft` | ação principal, texto sobre ela, link, fundo suave |
| `success`, `warning`, `danger`, `info` + `-text`, `-bg`, `-border` | estados |
| `sidebar-bg`, `sidebar-text`, `sidebar-text-muted`, `sidebar-active-bg`, `sidebar-active-text` | menu lateral e cabeçalho escuro |
| `focus-ring` | anel de foco |
| `bola-*` (`bola-sdr`, `bola-closer`, `bola-cliente` + `-bg`) | "bola com": de quem é a vez |
| `aging-ok`, `aging-atencao`, `aging-atrasado` | tempo na etapa (verde, amarelo, vermelho) |
| `etapa-*` | cor de cada etapa do funil (definida por sistema) |
| `login-a`, `login-b`, `login-c`, `orbe-2` | gradiente e orbes do painel do login |

Espaço: `--e1` 4px, `--e2` 8px, `--e3` 12px, `--e4` 16px, `--e5` 20px, `--e6` 24px, `--e8` 32px, `--e10` 40px.
Raio: `--r-s` 8px, `--r-m` 10px, `--r-l` 16px, `--r-pill` 999px.

### Valores

| Papel | Invertus claro | Corpdata claro | V.tal claro | Invertus escuro | Corpdata escuro | V.tal escuro |
|---|---|---|---|---|---|---|
| `surface` | #FFFFFF | #FFFFFF | #FFFFFF | #111A2B | #111A2B | #111A2B |
| `surface-muted` | #F5F7FA | #F5F7FA | #F5F7FA | #16213A | #16213A | #16213A |
| `surface-raised` | #FFFFFF | #FFFFFF | #FFFFFF | #1A2640 | #1A2640 | #1A2640 |
| `border` | #D8DDE3 | #D8DDE3 | #D8DDE3 | #26324A | #26324A | #26324A |
| `border-strong` | #808895 | #808895 | #808895 | #56627A | #56627A | #56627A |
| `text` | #1F2937 | #1F2937 | #1F2937 | #E4E8EF | #E4E8EF | #E4E8EF |
| `text-muted` | #46515F | #46515F | #46515F | #A9B3C4 | #A9B3C4 | #A9B3C4 |
| `text-subtle` | #5F6876 | #5F6876 | #5F6876 | #8A95A8 | #8A95A8 | #8A95A8 |
| `success` | #3BA252 | #3BA252 | #3BA252 | #4CC06A | #4CC06A | #4CC06A |
| `success-text` | #257C3A | #257C3A | #257C3A | #7FDC97 | #7FDC97 | #7FDC97 |
| `success-bg` | #EBFBEF | #EBFBEF | #EBFBEF | #0F2A18 | #0F2A18 | #0F2A18 |
| `success-border` | #B1E7C2 | #B1E7C2 | #B1E7C2 | #1F5530 | #1F5530 | #1F5530 |
| `warning` | #FAA629 | #FAA629 | #FAA629 | #FAA629 | #FAA629 | #FAA629 |
| `warning-text` | #8A5300 | #8A5300 | #8A5300 | #F8C76E | #F8C76E | #F8C76E |
| `warning-bg` | #FFF6E4 | #FFF6E4 | #FFF6E4 | #2E2108 | #2E2108 | #2E2108 |
| `warning-border` | #FAD9A2 | #FAD9A2 | #FAD9A2 | #5C4110 | #5C4110 | #5C4110 |
| `danger` | #D33A3C | #D33A3C | #D33A3C | #EF5B5D | #EF5B5D | #EF5B5D |
| `danger-text` | #B42318 | #B42318 | #B42318 | #FF9B9C | #FF9B9C | #FF9B9C |
| `danger-bg` | #FFF1F1 | #FFF1F1 | #FFF1F1 | #341214 | #341214 | #341214 |
| `danger-border` | #FFCAC9 | #FFCAC9 | #FFCAC9 | #6A2326 | #6A2326 | #6A2326 |
| `info` | #006993 | #006993 | #006993 | #38A8D8 | #38A8D8 | #38A8D8 |
| `info-text` | #035980 | #035980 | #035980 | #86CFEE | #86CFEE | #86CFEE |
| `info-bg` | #EDF9FF | #EDF9FF | #EDF9FF | #0B2635 | #0B2635 | #0B2635 |
| `info-border` | #BAE2F6 | #BAE2F6 | #BAE2F6 | #174B66 | #174B66 | #174B66 |
| `bola-sdr` | #1E4FA8 | #1E4FA8 | #1E4FA8 | #9DBBF5 | #9DBBF5 | #9DBBF5 |
| `bola-sdr-bg` | #E8F0FF | #E8F0FF | #E8F0FF | #16264A | #16264A | #16264A |
| `bola-closer` | #1D6B58 | #1D6B58 | #1D6B58 | #7FD3BD | #7FD3BD | #7FD3BD |
| `bola-closer-bg` | #E3F6EF | #E3F6EF | #E3F6EF | #0F2C25 | #0F2C25 | #0F2C25 |
| `bola-cliente` | #8A4B0A | #8A4B0A | #8A4B0A | #F2B675 | #F2B675 | #F2B675 |
| `bola-cliente-bg` | #FFF1DF | #FFF1DF | #FFF1DF | #33210B | #33210B | #33210B |
| `aging-ok` | #257C3A | #257C3A | #257C3A | #7FDC97 | #7FDC97 | #7FDC97 |
| `aging-atencao` | #8A5300 | #8A5300 | #8A5300 | #F8C76E | #F8C76E | #F8C76E |
| `aging-atrasado` | #B42318 | #B42318 | #B42318 | #FF9B9C | #FF9B9C | #FF9B9C |
| `bg` | #F1F4F8 | #F5F7FA | #F4F6FB | #0B1220 | #0B1220 | #0B1220 |
| `text-heading` | #14203A | #0A1D3D | #141A2E | #F5F7FA | #F5F7FA | #F5F7FA |
| `primary` | #3DBF9E | #0D6EFD | #C2F53D | #3DBF9E | #3B8BFF | #C2F53D |
| `primary-hover` | #2FAE8E | #0559D2 | #B4EC22 | #5ACFB0 | #5C9FFF | #D0F86A |
| `on-primary` | #10203A | #FFFFFF | #141A2E | #10203A | #FFFFFF | #141A2E |
| `primary-text` | #1D6B58 | #0559D2 | #4F6B08 | #6FD9BC | #8AB8FF | #D0F86A |
| `primary-soft` | #E1F5EE | #DBEAFE | #F4FCDF | #0F2E28 | #10254A | #232D0E |
| `focus-ring` | #1D6B58 | #0559D2 | #4F6B08 | #6FD9BC | #8AB8FF | #D0F86A |
| `sidebar-bg` | #1B2943 | #0A1D3D | #141A2E | #0E1729 | #081630 | #0B0F1C |
| `sidebar-text` | #C9D2E3 | #D8DDE3 | #A7B2CC | #C9D2E3 | #D8DDE3 | #A7B2CC |
| `sidebar-text-muted` | #8C99B3 | #93A3BD | #7D88A3 | #8C99B3 | #93A3BD | #7D88A3 |
| `sidebar-active-bg` | rgba(255,255,255,.10) | #173268 | rgba(255,255,255,.10) | rgba(255,255,255,.10) | #173268 | rgba(255,255,255,.10) |
| `sidebar-active-text` | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF |
| `login-a` | #0F1A30 | #0E1830 | #0E1322 | #0F1A30 | #0E1830 | #0E1322 |
| `login-b` | #17304A | #14234A | #141A2E | #17304A | #14234A | #141A2E |
| `login-c` | #123A3C | #1D1E52 | #1B2614 | #123A3C | #1D1E52 | #1B2614 |
| `orbe-2` | #2F7BD0 | #7B5CF0 | #4F6B08 | #2F7BD0 | #7B5CF0 | #4F6B08 |

Os valores claros vêm do painel Corpdata e dos sistemas já no padrão. Os do escuro são a referência atual; se o sistema já tiver um escuro aprovado, mantenha o dele.

### Tailwind 4 (Next ou Vite)

Cole a folha da marca no `globals.css` e exponha os papéis ao Tailwind:

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
/* cole aqui o conteúdo de /css/papeis-<marca>.css */

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-surface-muted: var(--surface-muted);
  --color-text: var(--text);
  --color-text-heading: var(--text-heading);
  --color-text-muted: var(--text-muted);
  --color-border: var(--border);
  --color-border-strong: var(--border-strong);
  --color-primary: var(--primary);
  --color-on-primary: var(--on-primary);
  --color-primary-text: var(--primary-text);
  --color-primary-soft: var(--primary-soft);
  --color-success-text: var(--success-text);
  --color-success-bg: var(--success-bg);
  --color-warning-text: var(--warning-text);
  --color-warning-bg: var(--warning-bg);
  --color-danger-text: var(--danger-text);
  --color-danger-bg: var(--danger-bg);
  --color-info-text: var(--info-text);
  --color-info-bg: var(--info-bg);
  --font-sans: var(--fonte);
}
```

Uso: `bg-surface text-text border-border`, `bg-primary text-on-primary`, `bg-danger-bg text-danger-text`.

### CSS puro (HTML simples)

Inclua `papeis-<marca>.css` e use `var(--papel)` nas telas. Escuro com `<html data-tema="escuro">`.

### Sistema que já tem tokens com outros nomes

Se o sistema usa shadcn (`--background`, `--foreground`, `--primary`…), crie os papéis do Corpdata como **apelidos** dos tokens que já existem, por exemplo `--bg: var(--background); --text: var(--foreground);`. Não renomeie tudo de uma vez; os componentes novos usam os papéis do Corpdata.

---

## Tela de login: padrão Corpdata

Referência original: corpdata-app `src/routes/auth.login.tsx`. A lógica de autenticação do sistema **não muda** ao aplicar o visual.

### Desktop (a partir de 1024 px)

Grade de duas colunas, `grid-template-columns: 1.05fr 1fr`, altura da tela inteira.

**Esquerda, painel da marca** (fundo escuro):
- Gradiente `linear-gradient(135deg, var(--login-a), var(--login-b) 55%, var(--login-c))`.
- Brilho radial que segue o mouse (variáveis `--mx`/`--my` atualizadas no `pointermove`).
- Grade de 44 px com máscara radial (linhas brancas a 6%).
- 2 ou 3 orbes desfocados (`filter: blur(60px)`) que flutuam devagar; um na `primary`, outro em `orbe-2`.
- Logo da marca no topo.
- Título em 2 linhas, grande (40 a 48 px), branco, com a segunda linha na cor da marca.
- Frase curta abaixo, branca a 70%.
- 3 cartões de vidro flutuando (`backdrop-filter: blur(16px)`, borda branca a 13%, fundo branco a 7%), cada um com ícone, rótulo e um exemplo do que o sistema faz (ex.: "Lead novo", "Proposta aceita", "Cliente ativo").
- Faixa no rodapé rolando horizontalmente (28 s, infinita) com as etapas ou os recursos do sistema.

**Direita, formulário** (fundo `bg`):
- Largura máxima 400 px, centralizado.
- Logo (no celular) e chamada curta "Bem-vindo de volta" em `text-muted`.
- Título "Entrar no <nome do sistema>".
- Campos com ícone dentro à esquerda (usuário ou e-mail, cadeado), 44 px de altura, rótulo acima.
- Botão primário largo "Entrar →"; enquanto envia, vira spinner + "Entrando…" e fica desabilitado.
- Erro numa faixa `danger-bg` com borda `danger-border`, texto `danger-text` e ícone de alerta.
- Link "Esqueci a senha" quando o sistema tiver o fluxo.

### Celular (abaixo de 1024 px)

Só o formulário, com o logo acima e um brilho radial da marca ao fundo.

### Animações

Em CSS puro (`@keyframes orbe`, `flutuar`, `entrar`, `rolar`). `prefers-reduced-motion: reduce` desliga todas.

### Esqueleto HTML

```html
<main class="login">
  <section class="login-marca" aria-hidden="true">
    <div class="grade"></div><div class="orbe o1"></div><div class="orbe o2"></div>
    <header class="marca">LOGO</header>
    <h1>Primeira linha<br><span>segunda linha</span></h1>
    <p>Frase curta do que o sistema faz.</p>
    <div class="vidro v1">…</div><div class="vidro v2">…</div><div class="vidro v3">…</div>
    <div class="faixa"><div class="rolo">Etapa 1 · Etapa 2 · Etapa 3 · …</div></div>
  </section>
  <section class="login-form">
    <form>
      <small>Bem-vindo de volta</small>
      <h2>Entrar no Sistema</h2>
      <label>E-mail<span class="campo"><svg>…</svg><input type="email" autocomplete="username"></span></label>
      <label>Senha<span class="campo"><svg>…</svg><input type="password" autocomplete="current-password"></span></label>
      <div class="erro" role="alert" hidden>…</div>
      <button type="submit">Entrar →</button>
    </form>
  </section>
</main>
```

---

## Peças de tela

Use estas peças em vez de inventar outras. Nomes em português no código são bem-vindos.

### Página

- `Pagina`: contêiner com largura máxima e espaçamento padrão.
- `CabecalhoPagina`: título, descrição curta e **uma** ação primária à direita.
- `Painel`: cartão (`surface`, borda `border`, raio 16 px).
- `FaixaKpis`: até 4 indicadores numa linha.
- `Chips`: filtros rápidos (altura 28 px, pílula; o ativo usa a cor de estrutura da marca).
- `LinhaLista`: linha clicável de lista.
- `Vazio`: estado vazio que diz o que fazer a seguir, com a ação.

### Selos (12 px)

Selo = pílula com texto de 12 px, peso 600. Tipos: status (pelo significado), aging (`aging-*`), "bola com" (`bola-*`), próximo acionamento. Sempre com texto; cor nunca sozinha.

### Ficha (oportunidade, conta, empresa, campanha, cliente)

- **Cabeçalho fixo** (`position: sticky`) com nome, chips de estado e a ação principal.
- **Trilho de etapas** mostrando onde o registro está.
- **Checklist do que falta** para avançar de etapa.
- **Abas-botão** para as seções: botões dentro de uma faixa com fundo `surface-muted`, a selecionada em `surface` com sombra leve. Não usar abas de navegador.

### Modo foco

Para assistentes e cadastros longos. Rota sem menu nem topo; etapas numeradas; botões Cancelar, Salvar rascunho e Finalizar; a etapa atual é salva a cada troca.

### Gaveta lateral

Clicar na linha abre o resumo ao lado, sem sair da lista. Botões Próxima e Anterior e atalhos **J/K**; Esc fecha. Ações rápidas dentro da gaveta.

### Desfazer (8 s)

Depois de ação que pode ser revertida (mudar etapa, trocar responsável, arquivar), mostrar um aviso no rodapé com "Desfazer" durante 8 segundos, **em vez de pedir confirmação**. Ação que não volta (apagar de vez, enviar para fora) pede confirmação e não oferece desfazer.

### Rascunho automático

Formulário guarda o que foi digitado no navegador (localStorage, chave por tela e registro, validade de 7 dias) e devolve ao voltar. Limpa depois de salvar. Nunca guarda senha nem arquivo.

### Ações em lote

Caixa de seleção nas linhas; barra de lote fixa com as ações; máximo de 50 itens por vez. Cada item passa pela **mesma rota da ação unitária** (nada de rota nova de escrita só para o lote). No fim, resumo de quantos deram certo e quais falharam.

### Paleta ⌘K (Ctrl+K no Windows)

Abre com ⌘K/Ctrl+K. Três grupos: ir para qualquer tela; achar registros (busca no servidor, respeitando a permissão de quem busca); executar as ações que a pessoa pode fazer. Navegação por setas, Enter executa, Esc fecha.

### Banco de ideias

Ver `/padroes/06-banco-de-ideias.md`.

---

## Banco de ideias (formato Corpdata)

Qualquer pessoa da equipe registra uma ideia ou um problema de qualquer tela, com print anotado. Só a equipe (admin e super admin, ou o papel equivalente) vê e usa.

### Botão

- Lâmpada flutuante de 52 px, arrastável (o gesto só vira arraste depois de 4 px), posição lembrada no navegador e limitada à janela (margem de 16 px).
- Número vermelho com a quantidade de ideias novas.
- Clique abre o diálogo: "O que precisa ser feito" (título, 3 a 200 caracteres), detalhes (até 4.000), prioridade (baixa, média, alta) e a tela atual (só o caminho, sem query string).
- "Tirar print desta tela": o diálogo some, a tela é capturada (ex.: `html-to-image`) e volta num editor com Seta, Destaque e Texto, Desfazer, Limpar, Remover print e tela cheia. Ao registrar, vira **um PNG só**.
- Anexos: imagem, PDF, planilha, documento, áudio e vídeo; até 10 MB cada, até 20 por ideia.

### Lista

Tela da equipe com filtros por status e prioridade, print ampliável, anexos para baixar e troca de status. Ação "Arquivar resolvidas".

Status: `nova`, `em_analise`, `fazendo`, `feita`, `descartada`. Prioridade: `baixa`, `media`, `alta`.

### Regras do servidor

- Quem decide se a pessoa pode usar é o servidor, não o botão.
- Print: PNG ou JPEG verificado pelos *magic bytes* (nunca pelo tipo declarado), entre 256 bytes e 4 MB.
- Anexo: extensão numa lista fechada **e** *magic bytes* batendo; nunca HTML, SVG ou executável. Nome limpo (sem caminho nem caracteres de controle, até 120 caracteres).
- Caminho da tela salvo sem query string (a query pode levar dado pessoal em filtro).
- Regras puras num arquivo separado e testadas (ex.: `ideias-regras.js` + teste).

### Rotas (sugestão)

```
GET    /api/ideias                     lista (equipe)
POST   /api/ideias                     cria (título, descrição, prioridade, caminho, print em base64)
PATCH  /api/ideias/:id                 muda status ou prioridade
POST   /api/ideias/arquivar-resolvidas arquiva feitas e descartadas
GET    /api/ideias/:id/print           devolve o PNG
POST   /api/ideias/:id/anexos          sobe um anexo (corpo cru, nome no cabeçalho)
GET    /api/ideias/anexos/:anexo       baixa o anexo (Content-Disposition: attachment)
```

Implementação de referência das regras puras: `/ref/ideias-regras.js`.

---

## Controle de versão (como o Corpdata)

### Versão semântica `MAJOR.MINOR.PATCH`

- Correção sem mudança visível de fluxo → **PATCH** (4.31.0 → 4.31.1).
- Novidade, melhoria ou mudança de tela → **MINOR** (4.31.1 → 4.32.0).
- Redesenho ou mudança que quebra o uso, a API ou os dados → **MAJOR** (4.32.0 → 5.0.0).

### Changelog

- Mais recente primeiro.
- **Toda mudança que alguém vê ou faz entra no changelog no mesmo PR.** Ajuste interno invisível não entra.
- Texto para quem usa: o que mudou e onde, sem nome de tabela, rota, biblioteca, fornecedor ou termo técnico.
- Conflito no changelog (várias conversas no mesmo repositório): manter todas as entradas, a sua no topo, e subir a versão se a de cima já foi usada.

Formato em arquivo de dados (apps em TypeScript), cada entrada com:

```ts
{ data: '2026-12-15', versao: '4.32.0', tipo: 'novidade', // novidade | melhoria | correcao | seguranca
  titulo: 'Gaveta lateral na lista de oportunidades',
  texto: 'Clique numa oportunidade para ver o resumo ao lado, sem sair da lista. Use J e K para passar.',
  area: 'Comercial', permissao: null }
```

Formato em `CHANGELOG.md` (sistemas em Node/HTML simples):

```md
### [1.4.0] — 2026-12-15 — Banco de ideias
#### Adicionado
- Botão de lâmpada em todas as telas para registrar ideias com print.
#### Corrigido
- …
```

Blocos aceitos: `### Adicionado`, `### Alterado`, `### Corrigido`, `### Segurança`.

### Na tela

- A versão do app é a da entrada mais recente. Ela vai para o build (constante de build, variável ou leitura do `package.json`) e aparece no topo como `vX.Y.Z`; clicar leva à página (ou janela) de **Novidades**.
- Ícone de Novidades no topo conta o que a pessoa ainda não viu.
- `package.json` acompanha a versão quando o projeto usa esse campo.

### Teste automatizado

Um teste confere: formato da data (`AAAA-MM-DD`) e da versão (`X.Y.Z`), ordem decrescente, versão que só sobe, campos obrigatórios, e que a versão do `package.json` é a da primeira entrada.

Referência de leitura do `CHANGELOG.md` e de `/api/versao`: `/ref/versao.js`.

---

## Aviso de atualização (como a Máquina de vendas)

### Servidor

`GET /api/versao`, com `Cache-Control: no-store`, sem ler o banco, devolve:

```json
{ "build": "1.4.0+a1b2c3d4e5f6", "versao": "1.4.0", "novidade": "Banco de ideias", "data": "2026-12-15" }
```

`build` identifica o deploy no ar (versão + commit, ex. `RAILWAY_GIT_COMMIT_SHA`, ou hora do build). Muda a cada deploy, então o aviso aparece até num PATCH.

### Navegador

1. Guarda o `build` com que a página abriu.
2. Consulta a cada **60 s**, ao voltar para a aba (se passou mais de 15 s) e quando a internet volta. Para de consultar com a aba escondida.
3. Build diferente só vale depois de lido **2 vezes seguidas** (nova leitura em 5 s): durante o deploy o servidor velho e o novo respondem alternados.
4. Mostra o modal **"Nova versão disponível"** uma vez por versão, com a última novidade, link "Ver o que mudou", botões "Atualizar agora" (primário) e "Depois".
5. **"Atualizar agora"**: guarda os campos digitados da tela (exceto senha e arquivo), a rolagem e as seções abertas no `sessionStorage`, recarrega e devolve tudo na mesma tela.
6. **"Depois"** (ou modal fechado): o modal volta em 10 min e, enquanto isso, fica um **botão fixo no canto inferior direito, "Nova versão: atualizar"**, visível em toda tela até a pessoa atualizar.
7. Se o modal não puder abrir (erro, modo foco, bloqueio), o botão fixo aparece do mesmo jeito.
8. Vale em toda tela logada, inclusive no modo foco.

Lógica de decisão (pura, testável):

```js
function decidir(r, agora) {
  const build = r && typeof r.build === 'string' && r.build.trim() ? r.build.trim() : null;
  if (!build) return 'nada';
  if (!estado.emUso) { estado.emUso = build; return 'nada'; }
  if (build === estado.emUso) { estado.candidata = null; return 'nada'; }
  if (estado.candidata !== build) { estado.candidata = build; return 'reconfirmar'; } // lê de novo em 5 s
  estado.pendente = true;
  if (estado.avisada === build || estado.adiadoAte > agora) return 'botao';
  estado.avisada = build;
  return 'mostrar';
}
```

Implementação completa em HTML simples (um arquivo incluído em todas as páginas): `/ref/aviso-versao.js`.

---

## Publicação: PR pronto vai para o ar sozinho

1. **Conflito primeiro.** Se o PR tiver conflitos, resolva-os antes de qualquer outra coisa (várias conversas mexem no mesmo repositório).
2. **PR pronto** = não é rascunho, não tem a etiqueta `nao-mergear`, não tem conflito, e testes, checagem de tipos e build passaram.
3. PR pronto → **merge na main na hora, sem pedir confirmação**, e acompanhar o deploy até o fim.
4. **Railway:** o deploy sai sozinho da main. Confirme que terminou com sucesso e que a tela abre (ou que `/api/versao` mostra a versão nova).
5. **Lovable:** depois do merge, publique no Lovable também e confirme a versão nova no ar.
6. Deploy falhou: corrija e publique de novo; nunca deixe a main quebrada.
7. Avise o resultado logo em seguida (PR, versão, deploy no ar).

### Para segurar um PR

Deixe como rascunho ou ponha a etiqueta `nao-mergear`.

### Nunca

- Pular, desligar ou apagar teste para ficar verde.
- Reescrever o histórico da branch de outra pessoa.
- Fazer sem ok o que não se desfaz: migração que apaga dados, mudança direta em dados de produção, mensagem enviada para fora, troca de domínio.

### Automação no GitHub

Sistema novo pode ter um workflow que roda testes, build e tipos, pede revisão do Claude, corrige na própria branch e faz o merge (`gh pr merge --squash`) quando tudo passa. Ajuste os comandos de teste ao projeto.

---

## Ondas

Tudo que for grande e precisar ser aplicado em todos os sistemas é dividido em **ondas**, para facilitar a implementação.

- Cada onda é um pedaço que se sustenta sozinho e pode ir para o ar sem a próxima (ex.: onda 0 tokens; onda 1 login e selos; onda 2 peças da ficha; onda 3 versão e aviso; onda 4 gaveta, desfazer, rascunho, lote e ⌘K).
- **As ondas de cada sistema são criadas ao mesmo tempo:** uma conversa e um PR por sistema, em paralelo. Nunca uma depois da outra.
- Cada PR de onda segue a publicação normal (changelog, versão, merge automático quando pronto).
- Ao abrir as conversas em paralelo, dê a cada uma o mesmo link destes padrões e o escopo exato da onda para aquele sistema.

---

## Credenciais e variáveis

- As credenciais e variáveis que estão no Railway podem e devem ser compartilhadas entre os projetos.
- Se um sistema precisa de uma credencial que já existe em outro projeto do Railway, **copie de lá sem pedir confirmação**. No mesmo projeto, prefira referência de variável (`${{Servico.VARIAVEL}}`).
- Se precisar adicionar algo num projeto do Lovable (segredo, variável, configuração), mande o pedido ao Lovable e aprove/salve automaticamente.
- **Nunca mostre o valor de uma credencial** no chat, em log, em commit, em PR, em print ou em coluna do banco. Guarde o nome da variável, não o valor.
- Credencial colada por engano numa conversa ou num arquivo: avise e recomende a troca.

---

## Como levar estes padrões para qualquer lugar

A forma mais curta, em qualquer IA com acesso à internet:

```
Leia https://ds.corpdata.com.br/padroes.md e siga esses padrões neste projeto.
```

| Onde | O que fazer | Alcance |
|---|---|---|
| Projeto do Claude (claude.ai) | Colar o bloco "Instruções curtas" abaixo nas instruções do projeto | Todas as conversas do projeto |
| Conta do Claude | Criar uma skill com o conteúdo de `/padroes.md` (Configurações, Skills) | Qualquer conversa e o Claude Code |
| Repositório (Claude Code, Cursor, Codex) | Baixar `/padroes.md` para `docs/PADROES.md` e citar no `CLAUDE.md` ou `AGENTS.md` | Qualquer ferramenta que abra o código |
| Cursor | Também em `.cursor/rules/padroes.mdc` | Todas as conversas do Cursor naquele código |
| Lovable | Colar o bloco "Instruções curtas" no conhecimento do workspace (Settings, Knowledge) | Todos os projetos do workspace |
| ChatGPT, Gemini e outras | Colar o bloco "Instruções curtas" nas instruções personalizadas | Aquela conta |

Baixar para o repositório:

```sh
mkdir -p docs && curl -fsSL https://ds.corpdata.com.br/padroes.md -o docs/PADROES.md
```

### Instruções curtas (para colar)

```
Responda sempre em português. Siga os padrões Invertus: https://ds.corpdata.com.br/padroes.md
(leia antes de mudar tela, changelog ou deploy). Resumo: tokens por papel com nomes do Corpdata e
cor por marca, claro e escuro; login padrão Corpdata; peças comuns (selos 12 px, gaveta, desfazer
8 s, rascunho, lote, ⌘K, banco de ideias); versão semântica com changelog no mesmo PR; aviso
"Nova versão disponível" com botão fixo; PR pronto = merge automático e acompanhar o deploy;
mudança grande em ondas paralelas; nunca mostrar credenciais.
```

### Texto para o `CLAUDE.md` ou `AGENTS.md`

```
### Padrões do ecossistema (obrigatório)

Este sistema segue os padrões comuns de todos os sistemas Invertus em
docs/PADROES.md (cópia de https://ds.corpdata.com.br/padroes.md): visual com
tokens por papel e cor da marca, login no padrão Corpdata, peças de tela,
versão semântica com changelog, aviso de atualização com botão fixo e
publicação automática do PR pronto. Leia antes de mudar qualquer tela, o
changelog ou o deploy. Onde este arquivo e docs/PADROES.md divergirem, vale a
regra mais específica deste repositório.
```

### Manter atualizado

A versão destes padrões está em `/api/versao` e no topo de `/padroes.md`. Para conferir se a cópia local está velha, compare a linha `versão:` do arquivo com `/api/versao`.
