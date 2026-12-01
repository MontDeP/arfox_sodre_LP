/** Dados do escritório. Troque aqui quando a cliente confirmar as informações. */
export const site = {
  nome: 'Arfox Sodré Advocacia',
  titulo: 'Arfox Sodré Advocacia | Advogadas em Cuiabá/MT',
  descricao:
    'Escritório em Cuiabá/MT com atuação em Direito Médico e à Saúde, Consumidor, Sucessões, Contratos e Servidor Público. Atendimento presencial e on-line.',
  /** Mantém a página fora dos buscadores enquanto for versão de apresentação. */
  indexar: false,
  whatsapp: {
    numero: '5565996061725',
    exibicao: '(65) 99606-1725',
    mensagem: 'Olá! Vim pelo site da Arfox Sodré Advocacia e gostaria de conversar.',
  },
  instagram: {
    usuario: '@arfoxsodreadvocacia',
    url: 'https://www.instagram.com/arfoxsodreadvocacia/',
  },
  endereco: {
    rua: 'Av. Historiador Rubens de Mendonça, 2254',
    predio: 'Edifício American Business',
    bairro: 'Jardim Aclimação',
    cidade: 'Cuiabá',
    uf: 'MT',
    cep: '78050-050',
  },
  google: {
    nota: '5,0',
    total: 97,
    url: 'https://share.google/GT0U24JgDviEU9DbS',
  },
  /** Ex.: 'OAB/MT 00.000'. Só aparece no rodapé quando houver valor. */
  registros: [] as string[],
};

export const linkWhatsApp = `https://wa.me/${site.whatsapp.numero}?text=${encodeURIComponent(site.whatsapp.mensagem)}`;

const buscaMapa = encodeURIComponent(
  `${site.nome}, ${site.endereco.rua}, ${site.endereco.cidade} - ${site.endereco.uf}`,
);

export const mapa = {
  incorporado: `https://maps.google.com/maps?q=${buscaMapa}&z=16&hl=pt-BR&output=embed`,
  rota: `https://www.google.com/maps/search/?api=1&query=${buscaMapa}`,
};
