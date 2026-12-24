// Textos da interface por idioma. EN-CA e ES-ES entram na etapa 2.
const DIAS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'];
const hora = (h) => { const [a, b] = h.split(':'); return `${Number(a)}h${b === '00' ? '' : b}`; };

export { DIAS };
export const TEXTOS = {
  'pt-BR': {
    agendar: 'Agendar horário', whatsapp: 'WhatsApp', ligar: 'Ligar', rota: 'Como chegar',
    fotos: 'Fotos', horario: 'Horário', endereco: 'Endereço', redes: 'Redes sociais', fechado: 'Fechado',
    feito: 'Feito pela Femik',
    demo: 'Modelo demonstrativo da Femik. Negócio, contatos e fotos são fictícios.',
    dias: { seg: 'Segunda', ter: 'Terça', qua: 'Quarta', qui: 'Quinta', sex: 'Sexta', sab: 'Sábado', dom: 'Domingo' },
    ate: ' a ', e: ' e ',
    periodo: (abre, fecha) => `${hora(abre)} às ${hora(fecha)}`,
  },
};
