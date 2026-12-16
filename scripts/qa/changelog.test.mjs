// Confere o CHANGELOG.md no padrão Invertus (docs/PADROES.md): data AAAA-MM-DD, versão X.Y.Z, mais recente
// primeiro, versão que só sobe, blocos aceitos e template.json com a versão da primeira entrada.
// Rodar: node --test scripts/qa/changelog.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const raiz = new URL("../../", import.meta.url);
const texto = readFileSync(new URL("CHANGELOG.md", raiz), "utf8");
const CAB = /^### \[(\d+\.\d+\.\d+)\] — (\d{4}-\d{2}-\d{2}) — (.+)$/;
const ACEITOS = ["Adicionado", "Alterado", "Corrigido", "Segurança"];

const entradas = [];
for (const linha of texto.split("\n")) {
  const m = linha.match(CAB);
  if (m) { entradas.push({ versao: m[1], data: m[2], titulo: m[3], blocos: [], itens: 0 }); continue; }
  const e = entradas.at(-1);
  if (!e) continue;
  const b = linha.match(/^#### (.+)$/);
  if (b) e.blocos.push(b[1].trim());
  else if (/^- \S/.test(linha)) e.itens++;
}
const num = (v) => v.split(".").map(Number);
const maior = (a, b) => { const [x, y] = [num(a), num(b)]; for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };

test("tem ao menos uma entrada", () => assert.ok(entradas.length > 0));

test("cada entrada tem data válida, título, blocos aceitos e itens", () => {
  for (const e of entradas) {
    assert.ok(!Number.isNaN(Date.parse(e.data)), e.data);
    assert.ok(e.titulo.trim());
    assert.ok(e.itens > 0, `${e.versao} sem itens`);
    for (const b of e.blocos) assert.ok(ACEITOS.includes(b), `bloco não aceito: ${b}`);
  }
});

test("mais recente primeiro e versão que só sobe", () => {
  for (let i = 1; i < entradas.length; i++) {
    assert.ok(entradas[i - 1].data >= entradas[i].data);
    assert.ok(maior(entradas[i - 1].versao, entradas[i].versao), `${entradas[i - 1].versao} deve ser maior que ${entradas[i].versao}`);
  }
});

test("template.json acompanha a versão da primeira entrada", () => {
  const t = JSON.parse(readFileSync(new URL("template.json", raiz), "utf8"));
  assert.equal(t.version, entradas[0].versao);
});
