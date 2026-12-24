import { DIAS } from '../../gerador/textos.mjs';
import { ICONES } from './icones.mjs';

const esc = (v) => String(v).replace(/[&<>"']/g, (x) => `&#${x.charCodeAt(0)};`);
const wa = (numero, msg) => `https://wa.me/${numero}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
const REDE = {
  instagram: ['Instagram', (u) => `https://www.instagram.com/${u}/`],
  facebook: ['Facebook', (u) => `https://www.facebook.com/${u}`],
  tiktok: ['TikTok', (u) => `https://www.tiktok.com/@${u}`],
};

/** Junta dias seguidos com o mesmo horário: "Terça a sexta". */
export function linhasDeHorario(horarios, t) {
  const doDia = (d) => horarios.filter((h) => h.dias.includes(d)).map((h) => t.periodo(h.abre, h.fecha)).join(t.e) || t.fechado;
  const grupos = [];
  for (const d of DIAS) {
    const valor = doDia(d), g = grupos.at(-1);
    if (g?.valor === valor) g.dias.push(d); else grupos.push({ valor, dias: [d] });
  }
  return grupos.map(({ dias, valor }) => {
    const [a, z] = [t.dias[dias[0]], t.dias[dias.at(-1)].toLowerCase()];
    return [dias.length === 1 ? a : a + (dias.length === 2 ? t.e : t.ate) + z, valor];
  });
}

export function pagina({ c, css, tema, t, base }) {
  const url = `${base}/${c.slug}/`;
  const vars = Object.entries(tema.cores).map(([k, v]) => `--${k}:${v}`).join(';');
  const ag = c.agendamento;
  const agendar = ag && (ag.tipo === 'link' ? ag.url : wa(c.whatsapp.numero, ag.mensagem));
  const acoes = [
    c.whatsapp && ['whatsapp', wa(c.whatsapp.numero, c.whatsapp.mensagem), ICONES.mensagem, t.whatsapp],
    c.telefone && ['ligar', `tel:${c.telefone}`, ICONES.ligar, t.ligar],
    c.endereco && ['rota', `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.endereco)}`, ICONES.rota, t.rota],
  ].filter(Boolean);
  const redes = Object.entries(c.redes ?? {}).filter(([, u]) => u);
  // Nome comprido ocupa a largura toda, para não quebrar no meio da palavra.
  const longo = c.nome.length > 20 || c.nome.split(/\s+/).some((x) => x.length > 8);
  const secao = (id, titulo, corpo) => `<section aria-labelledby="${id}"><h2 id="${id}">${titulo}</h2>${corpo}</section>`;

  return `<!doctype html>
<html lang="${c.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.nome)}</title>
<meta name="description" content="${esc(c.descricao)}">
<meta name="theme-color" content="${tema.cores.destaque}">
${c.demonstracao ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(c.nome)}">
<meta property="og:description" content="${esc(c.descricao)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}${c.foto}">
<link rel="icon" href="${c.foto}">
<link rel="preload" href="../fontes/${tema.fonte.arquivo}" as="font" type="font/woff" crossorigin>
<style>
@font-face{font-family:"${tema.fonte.familia}";src:url(../fontes/${tema.fonte.arquivo}) format("woff");font-weight:400 700;font-display:swap}
:root{${vars};--fonte:"${tema.fonte.familia}";--moldura:${tema.moldura}}
${css}</style>
</head>
<body>
${c.demonstracao ? `<p class="demo">${t.demo}</p>\n` : ''}<header>
<div class="coluna${longo ? ' longo' : ''}">
<h1>${esc(c.nome)}</h1>
<p>${esc(c.descricao)}</p>
<img src="${c.foto}" alt="" width="120" height="144">
</div>
</header>
<main class="coluna">
<div class="acoes" style="--n:${acoes.length}">
${agendar ? `<a class="principal" data-evento="agendar" href="${esc(agendar)}">${ICONES.agendar}${t.agendar}</a>\n` : ''}${acoes.map(([ev, href, icone, nome]) => `<a class="acao" data-evento="${ev}" href="${esc(href)}">${icone}${nome}</a>`).join('\n')}
</div>
${c.links?.length ? `<ul class="links">${c.links.map((l) => `<li><a data-evento="link:${l.id}" href="${esc(l.url)}">${esc(l.texto)}</a></li>`).join('')}</ul>` : ''}
${c.fotos?.length ? secao('fotos', t.fotos, `<div class="fotos">${c.fotos.map((f) => `<img src="${f.arquivo}" alt="${esc(f.descricao)}" width="360" height="480" loading="lazy">`).join('')}</div>`) : ''}
${c.horarios?.length ? secao('horario', t.horario, `<dl>${linhasDeHorario(c.horarios, t).map(([d, h]) => `<div><dt>${d}</dt><dd>${h}</dd></div>`).join('')}</dl>`) : ''}
${c.endereco ? secao('endereco', t.endereco, `<p>${esc(c.endereco)}</p>`) : ''}
${redes.length ? secao('redes', t.redes, `<p class="redes">${redes.map(([r, u]) => `<a data-evento="${r}" href="${REDE[r][1](u)}">${REDE[r][0]}</a>`).join('')}</p>`) : ''}
</main>
${c.rodape_femik ? `<footer><a data-evento="femik" href="https://femik.ca/">${t.feito}</a></footer>` : ''}
</body>
</html>
`;
}
