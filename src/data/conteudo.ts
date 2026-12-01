/** Textos da página. Redigidos para a V1; precisam da validação da cliente. */

export const menu = [
  { href: '#areas', rotulo: 'Áreas' },
  { href: '#socias', rotulo: 'Sócias' },
  { href: '#atendimento', rotulo: 'Atendimento' },
  { href: '#avaliacoes', rotulo: 'Avaliações' },
  { href: '#duvidas', rotulo: 'Dúvidas' },
  { href: '#contato', rotulo: 'Contato' },
];

export const situacoes = [
  'O plano de saúde negou um tratamento, exame, cirurgia ou medicamento.',
  'Você atua na área da saúde e recebeu uma notificação, sindicância ou processo.',
  'Houve cobrança indevida, fraude ou problema com voo e bagagem.',
  'A família precisa fazer um inventário ou planejar a sucessão.',
  'Surgiram dúvidas sobre direitos e deveres no serviço público.',
  'Um contrato precisa ser elaborado ou revisado antes da assinatura.',
];

export type Icone = 'medico' | 'saude' | 'consumidor' | 'sucessoes' | 'servidor' | 'contratos';

export const areas: { icone: Icone; nome: string; resumo: string; temas: string[] }[] = [
  {
    icone: 'medico',
    nome: 'Direito Médico',
    resumo: 'Orientação e defesa de profissionais da saúde em questões éticas, administrativas e judiciais.',
    temas: ['Defesa médica', 'Documentação médico-hospitalar', 'Orientação preventiva'],
  },
  {
    icone: 'saude',
    nome: 'Direito à Saúde',
    resumo: 'Atuação em questões de pacientes com planos de saúde e acesso a tratamentos.',
    temas: ['Negativa de cobertura', 'Medicamentos e tratamentos', 'Cirurgias e exames'],
  },
  {
    icone: 'consumidor',
    nome: 'Direito do Consumidor',
    resumo: 'Análise de conflitos nas relações de consumo, bancos, seguros e transporte aéreo.',
    temas: ['Cobranças e fraudes', 'Voos e bagagens', 'Quitação de financiamento por invalidez'],
  },
  {
    icone: 'sucessoes',
    nome: 'Sucessões',
    resumo: 'Organização da transmissão de bens, em vida ou depois do falecimento de um familiar.',
    temas: ['Inventário judicial e em cartório', 'Planejamento sucessório', 'Partilha de bens'],
  },
  {
    icone: 'servidor',
    nome: 'Servidor Público',
    resumo: 'Orientação sobre a vida funcional de servidoras e servidores públicos.',
    temas: ['Direitos e vantagens', 'Processos administrativos', 'Questões funcionais'],
  },
  {
    icone: 'contratos',
    nome: 'Contratos',
    resumo: 'Elaboração e análise de contratos para pessoas e empresas.',
    temas: ['Elaboração', 'Revisão de cláusulas', 'Análise antes da assinatura'],
  },
];

export const socias = [
  {
    nome: 'Fayrouz Arfox',
    papel: 'Advogada e sócia',
    texto: 'Atua em Direito Médico, com foco na defesa de profissionais da saúde.',
  },
  {
    nome: 'Amanda Sodré Piona',
    papel: 'Advogada e sócia',
    texto: 'Atua em Direito à Saúde e nas relações entre pacientes e planos de saúde.',
  },
];

export const passos = [
  {
    titulo: 'Primeiro contato',
    texto: 'Você envia uma mensagem pelo WhatsApp e conta, em poucas linhas, do que precisa.',
  },
  {
    titulo: 'Conversa sobre o caso',
    texto: 'Agendamos uma reunião, presencial em Cuiabá ou on-line, para entender os fatos e os documentos.',
  },
  {
    titulo: 'Orientação e acompanhamento',
    texto: 'Apresentamos os caminhos possíveis e, havendo contratação, acompanhamos as etapas e informamos o andamento.',
  },
];

export const duvidas = [
  {
    pergunta: 'Como é o primeiro contato?',
    resposta: 'Pelo WhatsApp. Conte em poucas linhas o que aconteceu e, a partir daí, combinamos como seguir.',
  },
  {
    pergunta: 'O atendimento pode ser on-line?',
    resposta: 'Sim. Há atendimento presencial em Cuiabá e on-line para pessoas de todo o Brasil.',
  },
  {
    pergunta: 'Quais documentos devo separar?',
    resposta:
      'Depende do assunto. Em geral, documentos pessoais, contratos, comprovantes, mensagens e protocolos ligados ao caso.',
  },
  {
    pergunta: 'O plano de saúde negou um pedido. O que reunir?',
    resposta:
      'Peça a negativa por escrito, guarde os números de protocolo e reúna o pedido e o relatório de quem acompanha o tratamento.',
  },
  {
    pergunta: 'Sou profissional da saúde e recebi uma notificação. E agora?',
    resposta:
      'Guarde a notificação e anote a data de recebimento, preserve prontuários e registros sem alterá-los e busque orientação antes de responder, porque há prazos.',
  },
  {
    pergunta: 'O inventário pode ser feito em cartório?',
    resposta:
      'Em muitos casos, sim, quando atendidos os requisitos legais, como o acordo entre os herdeiros. A análise dos documentos indica a via adequada.',
  },
];
