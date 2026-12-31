// O que o gerador, a conferência e os layouts usam em comum.
export const DIAS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'];

export const REDES = {
  instagram: { nome: 'Instagram', url: (u) => `https://www.instagram.com/${u}/` },
  facebook: { nome: 'Facebook', url: (u) => `https://www.facebook.com/${u}` },
  tiktok: { nome: 'TikTok', url: (u) => `https://www.tiktok.com/@${u}` },
};

export const esc = (v) => String(v).replace(/[&<>"']/g, (x) => `&#${x.charCodeAt(0)};`);
