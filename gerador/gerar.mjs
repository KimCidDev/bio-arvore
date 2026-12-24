// Uso: node gerador/gerar.mjs [--clientes exemplos] [--saida docs] [--base https://...]
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { validar } from './validar.mjs';
import { TEXTOS } from './textos.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const { values: op } = parseArgs({ options: {
  clientes: { type: 'string', default: join(raiz, 'exemplos') },
  saida: { type: 'string', default: join(raiz, 'docs') },
  base: { type: 'string', default: 'https://kimciddev.github.io/bio-arvore' },
} });
const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const pastas = (d) => readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
const saida = resolve(op.saida);
if (existsSync(saida) && readdirSync(saida).length && !existsSync(join(saida, '.gerado'))) {
  console.error(`${saida} tem arquivos que o gerador não criou. Escolha outra pasta em --saida.`);
  process.exit(1);
}

const temas = readdirSync(join(raiz, 'temas')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
const layouts = pastas(join(raiz, 'layouts'));

// 1. Lê e confere tudo antes de gravar qualquer coisa.
const clientes = [];
let falhou = false;
for (const nome of pastas(op.clientes)) {
  const pasta = join(op.clientes, nome);
  let erros, c;
  try { c = json(join(pasta, 'config.json')); erros = validar(c, pasta, { temas, layouts }); }
  catch (e) { erros = [`config.json: ${e.message}`]; }
  if (c && c.slug !== nome) erros.push(`slug: "${c.slug}" é diferente do nome da pasta`);
  if (erros.length) { falhou = true; console.error(`\n${nome}\n${erros.map((e) => `  - ${e}`).join('\n')}`); }
  else clientes.push({ c, pasta });
}
if (falhou) { console.error('\nNada foi gerado. Corrija os itens acima.'); process.exit(1); }

// 2. Grava as páginas.
rmSync(saida, { recursive: true, force: true });
mkdirSync(saida, { recursive: true });
writeFileSync(join(saida, '.gerado'), 'Pasta criada pelo gerador. Não edite à mão.\n');
writeFileSync(join(saida, '.nojekyll'), '');
cpSync(join(raiz, 'temas', 'fontes'), join(saida, 'fontes'), { recursive: true });

for (const { c, pasta } of clientes) {
  const { pagina } = await import(`../layouts/${c.layout}/pagina.mjs`);
  const css = readFileSync(join(raiz, 'layouts', c.layout, 'estilo.css'), 'utf8');
  const destino = join(saida, c.slug);
  mkdirSync(destino);
  writeFileSync(join(destino, 'index.html'), pagina({ c, css, tema: json(join(raiz, 'temas', `${c.tema}.json`)), t: TEXTOS[c.idioma], base: op.base.replace(/\/$/, '') }));
  for (const f of new Set([c.foto, ...(c.fotos ?? []).map((x) => x.arquivo)])) cpSync(join(pasta, f), join(destino, f));
  console.log(`ok  ${c.slug}`);
}

// 3. Lista dos exemplos na raiz (só entram páginas marcadas como demonstração).
const itens = clientes.filter(({ c }) => c.demonstracao).map(({ c }) => `<li><a href="${c.slug}/">${c.nome.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</a></li>`).join('');
if (itens) writeFileSync(join(saida, 'index.html'), `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Exemplos Presença | Femik</title><style>body{font:18px/1.6 system-ui;max-width:32rem;margin:3rem auto;padding:0 1.25rem}a{display:inline-block;padding:.5rem 0}</style><h1>Exemplos do Presença</h1><p>Modelos demonstrativos da Femik, com negócios fictícios.</p><ul>${itens}</ul></html>\n`);
