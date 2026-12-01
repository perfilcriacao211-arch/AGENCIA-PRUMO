export type BillingMode = 'unico' | 'mensal';

export type PackageId = 'vitrine-digital' | 'presenca-local' | 'captacao-local';

export type StandaloneServiceId =
  | 'perfil-em-dia'
  | 'whatsapp-profissional'
  | 'avaliacoes-google'
  | 'vitrine-em-dia'
  | 'instagram-local'
  | 'conteudo-local'
  | 'pagina-promocao'
  | 'roteiro-vendas';

export type DemoCategory = 'restaurante' | 'hotel' | 'lava-jato' | 'marcenaria';

export interface PackageConfig {
  id: PackageId;
  name: string;
  priceCents: number;
  billingMode: BillingMode;
  billingLabel: string;
  recommended?: boolean;
  recommendedLabel?: string;
  description: string;
  highlights: string[];
  includesProfileReview: boolean;
  adBudgetNote?: string;
}

export interface StandaloneServiceConfig {
  id: StandaloneServiceId;
  name: string;
  subtitle?: string;
  priceCents: number;
  billingMode: BillingMode;
  billingLabel: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RestaurantMenuItem {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string | null;
  imageAlt: string;
}

export interface HotelRoomOption {
  id: string;
  name: string;
  capacity: number;
  summary: string;
}

export const AGENCY_CONFIG = {
  brand: {
    name: 'Agência Prumo',
    attendant: 'Allan',
    whatsappDisplay: '(67) 99300-1864',
    whatsappInternational: '5567993001864',
    whatsappBaseUrl: 'https://wa.me/5567993001864',
  },
  hero: {
    title: 'Do Google ao WhatsApp, facilite a próxima venda.',
    subtitle:
      'Seu cliente encontra sua empresa, escolhe o que precisa e chama sua equipe para pedir, reservar ou fazer um orçamento.',
    primaryCta: 'Testar demonstração gratuita',
    secondaryCta: 'Ver serviços e preços',
    imageUrl: '/src/assets/images/hero_negocio_local_1795990894928.jpg',
    imageAlt: 'Comerciante brasileira atendendo pedidos pelo celular atrás do balcão de madeira',
  },
  generalWhatsAppMessage:
    'Olá, Allan! Conheci a Agência Prumo e quero saber qual solução combina com meu negócio.',
  adBudgetNotice:
    'Verba dos anúncios paga à parte. Ferramentas adicionais, se necessárias, dependem de aprovação prévia.',
  packages: [
    {
      id: 'vitrine-digital',
      name: 'Vitrine Digital',
      priceCents: 99000,
      billingMode: 'unico',
      billingLabel: 'Pagamento único',
      description:
        'Criação e publicação de uma vitrine para celular, com link próprio, apresentação dos produtos ou serviços e encaminhamento de pedidos, reservas ou orçamentos pelo WhatsApp. A solução é adaptada ao ramo. O cliente recebe acesso para administrá-la. Atualizações feitas pela agência podem ser contratadas separadamente.',
      highlights: [
        'Vitrine pronta para abrir rápido no celular',
        'Link próprio para divulgar no Google, Instagram e WhatsApp',
        'Encaminhamento organizado de pedidos, reservas ou orçamentos',
        'Acesso entregue ao cliente para administrar o conteúdo',
      ],
      includesProfileReview: false,
    },
    {
      id: 'presenca-local',
      name: 'Presença Local',
      priceCents: 149000,
      billingMode: 'unico',
      billingLabel: 'Pagamento único',
      recommended: true,
      recommendedLabel: 'Pacote recomendado',
      description:
        'Inclui a Vitrine Digital e uma rodada de otimização do Perfil da Empresa no Google para uma unidade. A agência revisa categoria, horários, contatos, links e fotos fornecidas pelo cliente e faz ajustes iniciais no site para a busca local. O cliente recebe o site publicado e o acesso para administrá-lo. Novas intervenções podem ser orçadas à parte.',
      highlights: [
        'Vitrine Digital completa adaptada ao seu negócio',
        'Otimização do Perfil da Empresa no Google (1 unidade)',
        'Revisão de categoria, horários, contatos, links e fotos',
        'Ajustes iniciais no site voltados à busca local',
      ],
      includesProfileReview: true,
    },
    {
      id: 'captacao-local',
      name: 'Captação Local',
      priceCents: 249000,
      billingMode: 'mensal',
      billingLabel: 'Por mês',
      description:
        'Inclui a implantação do Presença Local e a gestão contínua de campanhas de pesquisa no Google Ads. A agência define região e buscas relevantes, cria anúncios, acompanha cliques para o WhatsApp e ajusta a campanha.',
      highlights: [
        'Implantação completa do Presença Local já incluída',
        'Gestão contínua de campanhas de pesquisa no Google Ads',
        'Definição de região, palavras de busca e criação dos anúncios',
        'Acompanhamento de cliques para o WhatsApp e ajustes mensais',
      ],
      includesProfileReview: true,
      adBudgetNote:
        'Verba dos anúncios paga à parte. Ferramentas adicionais, se necessárias, dependem de aprovação prévia.',
    },
  ] satisfies PackageConfig[],
  standaloneServices: [
    {
      id: 'perfil-em-dia',
      name: 'Perfil em Dia',
      subtitle: 'Google Maps',
      priceCents: 59000,
      billingMode: 'unico',
      billingLabel: 'Pagamento único',
      description:
        'Uma revisão do perfil de uma unidade no Google, com ajustes de categoria, horários, contatos, links e inclusão das fotos fornecidas pelo cliente.',
    },
    {
      id: 'whatsapp-profissional',
      name: 'WhatsApp Profissional',
      priceCents: 39000,
      billingMode: 'unico',
      billingLabel: 'Pagamento único',
      description:
        'Configuração do perfil comercial, catálogo com até 10 itens, mensagem de saudação, mensagem de ausência, etiquetas e até 5 respostas rápidas.',
    },
    {
      id: 'avaliacoes-google',
      name: 'Avaliações no Google',
      priceCents: 19000,
      billingMode: 'unico',
      billingLabel: 'Pagamento único',
      description:
        'Link direto de avaliação, QR Code, arte digital pronta para impressão e 5 modelos de resposta às avaliações.',
    },
    {
      id: 'vitrine-em-dia',
      name: 'Vitrine em Dia',
      subtitle: 'Atualização Mensal',
      priceCents: 14900,
      billingMode: 'mensal',
      billingLabel: 'Por mês',
      description:
        'Até 2 rodadas de alterações por mês. Cada rodada permite atualizar até 5 itens, como preços, fotos ou descrições.',
    },
    {
      id: 'instagram-local',
      name: 'Instagram para Negócios Locais',
      priceCents: 39000,
      billingMode: 'unico',
      billingLabel: 'Pagamento único',
      description:
        'Revisão da bio, organização dos links, configuração do contato e criação de até 5 capas de destaques.',
    },
    {
      id: 'conteudo-local',
      name: 'Conteúdo Local',
      subtitle: 'Artes e Vídeos',
      priceCents: 69000,
      billingMode: 'mensal',
      billingLabel: 'Por mês',
      description:
        '8 artes promocionais e 2 vídeos curtos por mês, editados a partir dos materiais enviados pelo cliente e entregues prontos para publicação.',
    },
    {
      id: 'pagina-promocao',
      name: 'Página de Promoção',
      priceCents: 59000,
      billingMode: 'unico',
      billingLabel: 'Pagamento único',
      description:
        'Uma página dedicada a uma oferta, com texto, botão para pedido ou reserva pelo WhatsApp e uma rodada de ajustes.',
    },
    {
      id: 'roteiro-vendas',
      name: 'Roteiro de Atendimento e Vendas',
      priceCents: 29000,
      billingMode: 'unico',
      billingLabel: 'Pagamento único',
      description:
        'Até 10 mensagens personalizadas para apresentação de preços, envio de orçamentos, resposta a dúvidas, retomada de conversas e confirmação de pedidos.',
    },
  ] satisfies StandaloneServiceConfig[],
  demos: {
    labels: {
      restaurante: 'Restaurante',
      hotel: 'Hotel',
      'lava-jato': 'Lava-jato',
      marcenaria: 'Outros comércios e serviços',
    } satisfies Record<DemoCategory, string>,
    whatsAppTopics: {
      restaurante: 'restaurante e cardápio digital',
      hotel: 'hotelaria',
      'lava-jato': 'agendamento para lava-jato',
      marcenaria: 'orçamentos para comércio e serviços',
    } satisfies Record<DemoCategory, string>,
    restaurant: {
      businessName: 'Forno da Esquina Pizzaria (Exemplo)',
      deliveryFeeCents: 800,
      sampleOrderNumber: '#1042',
      menu: [
        {
          id: 'margherita',
          name: 'Pizza Margherita Artesanal',
          description: 'Molho de tomate italiano, muçarela fresca, manjericão e azeite.',
          priceCents: 5800,
          imageUrl: '/src/assets/images/demo_pizza_margherita_1795990894598.jpg',
          imageAlt: 'Pizza Margherita assada no forno a lenha sobre tábua de madeira',
        },
        {
          id: 'calabresa',
          name: 'Pizza Calabresa da Casa',
          description: 'Calabresa fatiada, cebola roxa, azeitonas pretas e orégano.',
          priceCents: 6200,
          imageUrl: '/src/assets/images/demo_pizza_calabresa_1795990895223.jpg',
          imageAlt: 'Pizza Calabresa com cebola roxa e azeitonas pretas em prato de pedra',
        },
        {
          id: 'refrigerante',
          name: 'Refrigerante 2 Litros',
          description: 'Guaraná ou Cola bem gelado para acompanhar o pedido.',
          priceCents: 1400,
          imageUrl: null,
          imageAlt: 'Bebida gelada de 2 litros',
        },
      ] satisfies RestaurantMenuItem[],
    },
    hotel: {
      businessName: 'Pousada Solar do Lago (Exemplo)',
      imageUrl: '/src/assets/images/demo_hotel_suite_1795990896366.jpg',
      imageAlt: 'Suíte de pousada brasileira com cama em linho marfim e cabeceira de madeira',
      rooms: [
        {
          id: 'suite-casal',
          name: 'Suíte Casal Jardim',
          capacity: 2,
          summary: 'Cama queen, ar-condicionado, varanda e café da manhã.',
        },
        {
          id: 'quarto-familia',
          name: 'Quarto Família Varanda',
          capacity: 4,
          summary: '1 cama casal + 2 de solteiro, frigobar e estacionamento.',
        },
        {
          id: 'chale-varanda',
          name: 'Chalé Privativo',
          capacity: 3,
          summary: 'Ambiente reservado com rede na varanda e vista para o jardim.',
        },
      ] satisfies HotelRoomOption[],
    },
    carWash: {
      businessName: 'Estética Automotiva Brilho Certo (Exemplo)',
      imageUrl: '/src/assets/images/demo_lava_jato_1795990896364.jpg',
      imageAlt: 'SUV escuro recém-lavado em estúdio de estética automotiva brasileiro',
      services: [
        'Lavagem completa (externa e interna)',
        'Lavagem simples + aspiração',
        'Higienização interna dos bancos',
        'Enceramento técnico e proteção',
      ],
      vehicleTypes: ['Carro hatch ou sedã', 'SUV ou crossover', 'Caminhonete / picape'],
      timeSlots: ['08:30', '10:00', '13:30', '15:00', '16:30'],
    },
    woodworking: {
      businessName: 'Marcenaria Traço Firme (Exemplo)',
      imageUrl: '/src/assets/images/demo_marcenaria_sob_medida_1795990897116.jpg',
      imageAlt: 'Marceneiro trabalhando em armário sob medida em oficina brasileira',
      furnitureTypes: [
        'Cozinha planejada',
        'Guarda-roupa sob medida',
        'Painel e rack para sala',
        'Balcão comercial ou recepção',
        'Móvel para banheiro ou área gourmet',
      ],
    },
  },
  faqs: [
    {
      id: 'servico-unico',
      question: 'Posso contratar só um serviço?',
      answer: 'Sim, todos os avulsos podem ser solicitados individualmente.',
    },
    {
      id: 'pagamento-unico',
      question: 'Quais pacotes têm pagamento único?',
      answer: 'Vitrine Digital e Presença Local.',
    },
    {
      id: 'administracao-vitrine',
      question: 'Quem administra a vitrine?',
      answer:
        'O cliente recebe acesso e pode contratar a agência para fazer atualizações.',
    },
    {
      id: 'verba-google-ads',
      question: 'A verba do Google Ads está incluída nos R$ 2.490?',
      answer:
        'A mensalidade cobre a gestão. A verba de mídia é definida com o cliente e paga à parte.',
    },
    {
      id: 'exemplo-ramo',
      question: 'Como vejo um exemplo para o meu ramo?',
      answer:
        'Pelas demonstrações interativas ou falando com Allan no WhatsApp.',
    },
  ] satisfies FaqItem[],
  instagramBio: {
    pageTitle: 'Agência Prumo | Soluções para o seu negócio',
    heroTitle: 'Seu cliente viu seu negócio no Instagram. E agora?',
    heroSubtitle:
      'Ele quer ver o que você oferece, saber onde fica ou fazer um pedido. A Prumo organiza esse caminho para ele chegar ao seu WhatsApp já sabendo o que quer.',
    heroPrimaryCta: 'Ver um exemplo para o meu negócio',
    moments: [
      'Ser encontrado na região',
      'Apresentar o que você vende',
      'Receber conversa pronta no WhatsApp',
    ],
    segmentsTitle: 'O que você tem hoje?',
    segmentsSubtitle:
      'Escolha seu ramo para abrir uma demonstração prática e ver como a mensagem chega ao WhatsApp.',
    segments: [
      {
        category: 'restaurante' as DemoCategory,
        title: 'Restaurante, lanchonete ou pizzaria',
        description:
          'O cliente escolhe os itens do cardápio, informa observações e entrega ou retirada. Você recebe o pedido organizado no WhatsApp.',
        ctaLabel: 'Testar um pedido',
        whatsappSegmentLabel: 'restaurante, lanchonete ou pizzaria',
      },
      {
        category: 'hotel' as DemoCategory,
        title: 'Hotel ou pousada',
        description:
          'O hóspede escolhe o quarto, as datas da estadia e o número de pessoas. A consulta já chega pronta para a recepção.',
        ctaLabel: 'Ver exemplo de hotel',
        whatsappSegmentLabel: 'hotel ou pousada',
      },
      {
        category: 'lava-jato' as DemoCategory,
        title: 'Lava-jato',
        description:
          'O motorista escolhe o serviço de lavagem, o tipo de veículo, o dia e o horário para consultar o agendamento.',
        ctaLabel: 'Ver exemplo de lava-jato',
        whatsappSegmentLabel: 'lava-jato',
      },
      {
        category: 'marcenaria' as DemoCategory,
        title: 'Outro comércio ou serviço',
        description:
          'O cliente escolhe o tipo de produto ou serviço, descreve o que precisa e envia o pedido de orçamento organizado.',
        ctaLabel: 'Ver exemplo de negócio',
        whatsappSegmentLabel: 'comércio ou serviço',
      },
    ],
    moreHelpTitle: 'Onde a Prumo pode ajudar mais?',
    moreHelpBlocks: [
      {
        title: 'Quando procuram por você no Google',
        description:
          'Com a revisão do Perfil da Empresa no Google (Perfil em Dia ou no pacote Presença Local), o cliente encontra seu endereço, horário de atendimento, fotos e contato certo no Google e no Mapa.',
      },
      {
        title: 'Quando você quer alcançar mais gente da região',
        description:
          'Na Captação Local, a agência gerencia anúncios de pesquisa no Google Ads para buscas da sua cidade. A verba dos anúncios é definida com você e paga à parte da mensalidade de gestão.',
      },
      {
        title: 'Quando chegam sempre as mesmas perguntas',
        description:
          'Reunir serviços, cardápio, fotos e horários na Vitrine Digital, junto do WhatsApp Profissional ou do Roteiro de Atendimento e Vendas, reduz a troca repetida de mensagens antes de fechar o pedido.',
      },
    ],
    finalCtaTitle: 'Quer ver como ficaria no seu negócio?',
    finalCtaButton: 'Conversar com a Prumo no WhatsApp',
    finalSecondaryLink: 'Ver serviços e preços',
    defaultWhatsAppMessage:
      'Olá! Vim pelo Instagram e queria ver como a Prumo pode ajudar meu negócio.',
  },
} as const;
