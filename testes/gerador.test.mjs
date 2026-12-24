import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { validar } from '../gerador/validar.mjs';
import { TEXTOS } from '../gerador/textos.mjs';
import { linhasDeHorario, pagina } from '../layouts/v1/pagina.mjs';

const pasta = fileURLToPath(new URL('../exemplos/studio-aurora/', import.meta.url));
const base = () => JSON.parse(readFileSync(`${pasta}config.json`, 'utf8'));
const tema = JSON.parse(readFileSync(new URL('../temas/beleza-rosa.json', import.meta.url), 'utf8'));
const ok = (c) => validar(c, pasta, { temas: ['beleza-rosa'], layouts: ['v1'] });
const html = (c) => pagina({ c, css: '', tema, t: TEXTOS['pt-BR'], base: 'https://x.test' });

test('o exemplo é válido', () => assert.deepEqual(ok(base()), []));
test('recusa link inseguro, endereço reservado, foto fora da pasta e telefone mal escrito', () => {
  for (const muda of [
    (c) => { c.links[0].url = 'javascript:alert(1)'; }, (c) => { c.links[0].url = 'http://a.com'; },
    (c) => { c.slug = 'admin'; }, (c) => { c.slug = 'Com Espaço'; },
    (c) => { c.fotos[0].arquivo = '../../package.json'; }, (c) => { c.fotos[0].arquivo = 'nao-existe.webp'; },
    (c) => { c.whatsapp.numero = '+55 (00) 9'; }, (c) => { c.links[1].id = 'precos'; },
    (c) => { c.redes.instagram = 'https://instagram.com/x'; }, (c) => { delete c.nome; },
  ]) { const c = base(); muda(c); assert.ok(ok(c).length > 0, muda.toString()); }
});
test('agrupa dias seguidos com o mesmo horário', () => assert.deepEqual(linhasDeHorario(base().horarios, TEXTOS['pt-BR']), [
  ['Segunda', 'Fechado'], ['Terça a sexta', '9h às 18h'], ['Sábado', '9h às 13h'], ['Domingo', 'Fechado']]));
test('texto do cliente nunca vira código', () => {
  const c = base(); c.nome = '<script>x</script>'; c.fotos[0].descricao = '" onerror="x';
  assert.ok(!html(c).includes('<script')); assert.ok(!html(c).includes('" onerror="'));
});
test('campo vazio não gera botão nem seção', () => {
  const c = base();
  delete c.telefone; delete c.endereco; delete c.agendamento; c.links = []; c.fotos = []; c.horarios = []; c.redes = {}; c.rodape_femik = false; c.demonstracao = false;
  const h = html(c);
  for (const x of ['tel:', 'maps', 'principal', '<section', '<footer', 'noindex', 'undefined']) assert.ok(!h.includes(x), x);
});
