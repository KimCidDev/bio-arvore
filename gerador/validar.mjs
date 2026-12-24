import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { DIAS, TEXTOS } from './textos.mjs';

export const RESERVADOS = ['api', 'admin', 'assets', 'fontes', 'ajuda', 'femik'];
export const LIMITES = { fotos: 6, links: 8, bytesPorFoto: 300 * 1024 };
export const REDES = ['instagram', 'facebook', 'tiktok'];

const texto = (v) => typeof v === 'string' && v.trim() !== '';
const https = (v) => { try { return new URL(v).protocol === 'https:'; } catch { return false; } };
const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Devolve a lista de erros; vazia quando a página pode ser publicada. */
export function validar(c, pasta, { temas, layouts }) {
  const erros = [];
  const exige = (ok, msg) => { if (!ok) erros.push(msg); };
  const imagem = (nome, campo) => {
    if (!/^[a-z0-9][a-z0-9_-]*\.(webp|jpg|png)$/.test(nome ?? '')) return exige(false, `${campo}: nome de arquivo inválido`);
    const caminho = join(pasta, nome);
    if (!existsSync(caminho)) return exige(false, `${campo}: arquivo ${nome} não encontrado`);
    exige(statSync(caminho).size <= LIMITES.bytesPorFoto, `${campo}: ${nome} passa de 300 KB`);
  };

  exige(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug ?? '') && c.slug.length <= 40, 'slug: use até 40 letras minúsculas, números e hífens');
  exige(!RESERVADOS.includes(c.slug), `slug: "${c.slug}" é reservado`);
  exige(texto(c.nome), 'nome: obrigatório');
  exige(texto(c.segmento), 'segmento: obrigatório');
  exige(texto(c.descricao), 'descricao: obrigatória');
  exige(Object.hasOwn(TEXTOS, c.idioma), `idioma: "${c.idioma}" ainda não existe`);
  exige(temas.includes(c.tema), `tema: "${c.tema}" não existe`);
  exige(layouts.includes(c.layout), `layout: "${c.layout}" não existe`);
  imagem(c.foto, 'foto');

  if (c.whatsapp) exige(/^\d{8,15}$/.test(c.whatsapp.numero ?? ''), 'whatsapp.numero: só números, com código do país');
  if (c.telefone) exige(/^\+\d{8,15}$/.test(c.telefone), 'telefone: use + e código do país, sem espaços');
  exige(c.whatsapp || c.telefone, 'contato: informe WhatsApp ou telefone');
  if (c.agendamento) {
    const { tipo, url } = c.agendamento;
    exige(['whatsapp', 'link'].includes(tipo), 'agendamento.tipo: use "whatsapp" ou "link"');
    if (tipo === 'link') exige(https(url), 'agendamento.url: precisa começar com https://');
    if (tipo === 'whatsapp') exige(c.whatsapp, 'agendamento: falta o número de WhatsApp');
  }

  const vistos = new Set();
  for (const h of c.horarios ?? []) {
    exige(HORA.test(h.abre) && HORA.test(h.fecha), 'horarios: use o formato 09:00');
    for (const d of h.dias ?? []) exige(DIAS.includes(d), `horarios: dia "${d}" inválido`);
  }
  const links = c.links ?? [];
  exige(links.length <= LIMITES.links, `links: máximo de ${LIMITES.links}`);
  for (const l of links) {
    exige(/^[a-z0-9-]+$/.test(l.id ?? '') && !vistos.has(l.id), `links: id "${l.id}" inválido ou repetido`);
    vistos.add(l.id);
    exige(texto(l.texto), `links: "${l.id}" está sem texto`);
    exige(https(l.url), `links: "${l.id}" precisa começar com https://`);
  }
  for (const [rede, usuario] of Object.entries(c.redes ?? {})) {
    exige(REDES.includes(rede), `redes: "${rede}" não é suportada`);
    if (usuario) exige(/^[\w.-]+$/.test(usuario), `redes.${rede}: só o nome de usuário, sem @ nem link`);
  }
  const fotos = c.fotos ?? [];
  exige(fotos.length <= LIMITES.fotos, `fotos: máximo de ${LIMITES.fotos}`);
  for (const f of fotos) { imagem(f.arquivo, 'fotos'); exige(texto(f.descricao), `fotos: ${f.arquivo} está sem descrição`); }
  return erros;
}
