import type { LocalizedText } from '@/shared/i18n';

export type PainBranchId = 'vender' | 'ordenar' | 'presencia' | 'alcance' | 'custom';

/** Branch accent tokens (globals.css). Consumed as var(); never raw hex in components. */
export const BRANCH_TOKENS: Record<PainBranchId, string> = {
  vender: 'var(--branch-vender)',
  ordenar: 'var(--branch-ordenar)',
  presencia: 'var(--branch-presencia)',
  alcance: 'var(--branch-alcance)',
  custom: 'var(--accent)',
};

export interface SubOption {
  id: string;
  label: LocalizedText;
  whatsappContext: LocalizedText;
}

export interface ProjectReference {
  id: string;
  title: string;
  badge: 'real' | 'prototype';
  summary: LocalizedText;
  problem?: LocalizedText;
  solution?: LocalizedText;
  impact?: LocalizedText;
  image?: string;
  url?: string;
}

export interface PainBranch {
  id: PainBranchId;
  label: LocalizedText;
  shortTag: LocalizedText;
  subOptions: SubOption[];
  serviceTitle: LocalizedText;
  serviceBody: LocalizedText;
  outcomes: LocalizedText[];
  projects: ProjectReference[];
}

const ORIGEN_MATES: ProjectReference = {
  id: 'origen-mates',
  title: 'Origen Mates',
  badge: 'real',
  image: '/images/projects/origen-mates-home-desktop.webp',
  summary: {
    es: 'Catálogo con categorías, búsqueda y checkout guiado por WhatsApp.',
    en: 'Catalog with categories, search and a guided WhatsApp checkout.',
    pt: 'Catálogo com categorias, busca e checkout guiado pelo WhatsApp.',
  },
  problem: {
    es: 'La marca necesitaba vender mates y accesorios online y cerrar pedidos por WhatsApp sin perder control del stock ni de la reserva.',
    en: 'The brand needed to sell mate sets and accessories online and close orders over WhatsApp without losing track of stock or reservations.',
    pt: 'A marca precisava vender kits de chimarrão e acessórios online e fechar pedidos pelo WhatsApp sem perder o controle de estoque e reservas.',
  },
  solution: {
    es: 'Catálogo con categorías, búsqueda y ficha de producto; el cliente arma su carrito y confirma stock, envío y cobro por WhatsApp.',
    en: 'Catalog with categories, search and product pages; shoppers build a cart and confirm stock, shipping and payment over WhatsApp.',
    pt: 'Catálogo com categorias, busca e páginas de produto; o cliente monta o carrinho e confirma estoque, entrega e pagamento pelo WhatsApp.',
  },
  impact: {
    es: 'Pedidos más claros y menos mensajes repetidos para confirmar disponibilidad y envío.',
    en: 'Clearer orders and fewer back-and-forth messages to confirm availability and shipping.',
    pt: 'Pedidos mais claros e menos mensagens repetidas para confirmar disponibilidade e entrega.',
  },
};

const TROYANAS: ProjectReference = {
  id: 'troyanas-web',
  title: 'Troyanas',
  badge: 'real',
  image: '/images/projects/troyanas-web-home-desktop.webp',
  url: 'https://troyanas-web.francolp-dev.workers.dev',
  summary: {
    es: 'Vidriera editorial con catálogo filtrable, fichas cuidadas y bolsa persistente.',
    en: 'Editorial storefront with filterable catalog, detailed product pages and a persistent bag.',
    pt: 'Vitrine editorial com catálogo filtrável, páginas de produto cuidadas e sacola persistente.',
  },
  problem: {
    es: 'Una marca de indumentaria necesitaba trasladar su estética editorial a una vidriera online que ordenara la colección y facilitara la compra.',
    en: 'An apparel brand needed to bring its editorial aesthetic online in a storefront that organized the collection and made buying easy.',
    pt: 'Uma marca de roupas precisava levar sua estética editorial para uma vitrine online que organizasse a coleção e facilitasse a compra.',
  },
  solution: {
    es: 'Tienda con catálogo filtrable, fichas de producto cuidadas y bolsa persistente para recorrer la colección y comprar sin fricción.',
    en: 'Store with a filterable catalog, well-crafted product pages and a persistent bag to browse and buy without friction.',
    pt: 'Loja com catálogo filtrável, fichas de produto bem cuidadas e sacola persistente para navegar e comprar sem atrito.',
  },
  impact: {
    es: 'La colección se lee con claridad y el recorrido de compra queda simple en celular y escritorio.',
    en: 'The collection reads clearly and the purchase path stays simple on mobile and desktop.',
    pt: 'A coleção fica clara e o caminho de compra permanece simples no celular e no desktop.',
  },
};

const AMPERFORMANCE: ProjectReference = {
  id: 'amperformance',
  title: 'AM Performance',
  badge: 'real',
  image: '/images/projects/amperformance-home-desktop.webp',
  url: 'https://amperformance.vercel.app',
  summary: {
    es: 'Catálogo, showroom y proyectos para descubrir equipos, cotizar y comprar desde un mismo lugar.',
    en: 'Catalog, showroom and projects to discover equipment, request quotes and buy in one place.',
    pt: 'Catálogo, showroom e projetos para descobrir equipamentos, cotar e comprar no mesmo lugar.',
  },
  problem: {
    es: 'Un proveedor de equipamiento de alto rendimiento necesitaba mostrar un catálogo amplio y ordenar consultas y compras sin depender de mensajes sueltos.',
    en: 'A high-performance equipment supplier needed to showcase a large catalog and organize quotes and purchases without relying on scattered messages.',
    pt: 'Um fornecedor de equipamentos de alto desempenho precisava mostrar um catálogo amplo e organizar orçamentos e compras sem depender de mensagens soltas.',
  },
  solution: {
    es: 'E-commerce con catálogo, showroom y proyectos que permite descubrir equipos, cotizar y comprar desde una misma plataforma.',
    en: 'E-commerce with catalog, showroom and projects that lets visitors discover gear, request quotes and buy from one platform.',
    pt: 'E-commerce com catálogo, showroom e projetos que permite descobrir equipamentos, cotar e comprar na mesma plataforma.',
  },
  impact: {
    es: 'Consultas y pedidos llegan con el producto y el contexto ya definidos.',
    en: 'Inquiries and orders arrive with the product and context already defined.',
    pt: 'Consultas e pedidos chegam com o produto e o contexto já definidos.',
  },
};

const ENVE_SOLUTIONS: ProjectReference = {
  id: 'enve-solutions',
  title: 'Enve Solutions',
  badge: 'real',
  image: '/images/projects/enve-solutions-home-desktop.webp',
  url: 'https://enve.io/',
  summary: {
    es: 'Sitio institucional que ordena servicios, experiencia y publicaciones en una sola presencia digital.',
    en: 'Institutional site that organizes services, experience and publications into one digital presence.',
    pt: 'Site institucional que organiza serviços, experiência e publicações em uma única presença digital.',
  },
  problem: {
    es: 'Su propuesta de consultoría tecnológica no se comunicaba con claridad ni llegaba a nuevos clientes.',
    en: 'Its technology consulting offer was not communicated clearly and did not reach new clients.',
    pt: 'Sua proposta de consultoria tecnológica não era comunicada com clareza nem chegava a novos clientes.',
  },
  solution: {
    es: 'Sitio institucional que ordena servicios, experiencia y publicaciones en una sola presencia digital, lista para presentar la firma y captar consultas.',
    en: 'Institutional site that organizes services, experience and insights in one place, ready to present the firm and capture inquiries.',
    pt: 'Site institucional que organiza serviços, experiência e publicações em um só lugar, pronto para apresentar a empresa e captar consultas.',
  },
  impact: {
    es: 'Una presentación clara y consistente para presentar la firma y recibir consultas.',
    en: 'A clear, consistent presentation to introduce the firm and receive inquiries.',
    pt: 'Uma apresentação clara e consistente para apresentar a empresa e receber contatos.',
  },
};

const PANEL_TURNOS: ProjectReference = {
  id: 'prototipo-panel-turnos',
  title: 'Panel de turnos y clientes',
  badge: 'prototype',
  summary: {
    es: 'Prototipo funcional de panel interno para turnos, pedidos y seguimiento de clientes.',
    en: 'Functional prototype of an internal dashboard for appointments, orders and customer tracking.',
    pt: 'Protótipo funcional de painel interno para agendamentos, pedidos e acompanhamento de clientes.',
  },
  problem: {
    es: 'Turnos, pedidos y datos de clientes repartidos entre planillas y chats hacen difícil saber qué está pendiente.',
    en: 'Appointments, orders and customer details spread across spreadsheets and chats make it hard to see what is pending.',
    pt: 'Agendamentos, pedidos e dados de clientes espalhados entre planilhas e chats dificultam saber o que está pendente.',
  },
  solution: {
    es: 'Un panel simple con vista diaria, estado de cada pedido y ficha de cliente, adaptado a la forma real de trabajar del equipo.',
    en: 'A simple dashboard with a daily view, order status and customer records, adapted to how the team actually works.',
    pt: 'Um painel simples com visão diária, status de cada pedido e ficha do cliente, adaptado ao jeito real de trabalhar da equipe.',
  },
  impact: {
    es: 'Prototipo conceptual: muestra el flujo antes de invertir en desarrollo a medida.',
    en: 'Conceptual prototype: shows the workflow before investing in custom development.',
    pt: 'Protótipo conceitual: mostra o fluxo antes de investir em desenvolvimento sob medida.',
  },
};

const EMBUDO_ANUNCIO: ProjectReference = {
  id: 'prototipo-embudo',
  title: 'Embudo Anuncio → Landing → WhatsApp',
  badge: 'prototype',
  summary: {
    es: 'Modelo demostrativo de campaña conectada a una landing enfocada en conversación o venta.',
    en: 'Demonstrative model of a campaign connected to a landing page built for conversation or sale.',
    pt: 'Modelo demonstrativo de campanha conectada a uma landing focada em conversa ou venda.',
  },
  problem: {
    es: 'Los anuncios generan clics, pero la página de destino no convierte ese interés en consultas calificadas.',
    en: 'Ads generate clicks, but the destination page does not turn that interest into qualified inquiries.',
    pt: 'Os anúncios geram cliques, mas a página de destino não transforma esse interesse em contatos qualificados.',
  },
  solution: {
    es: 'Anuncio segmentado, landing con una sola acción clara y mensaje precargado al abrir WhatsApp con el contexto de la consulta.',
    en: 'Targeted ad, single-action landing page and a prefilled WhatsApp message carrying the inquiry context.',
    pt: 'Anúncio segmentado, landing com uma única ação clara e mensagem pré-preenchida ao abrir o WhatsApp com o contexto do contato.',
  },
  impact: {
    es: 'Prototipo conceptual: permite revisar el recorrido completo antes de invertir en pauta.',
    en: 'Conceptual prototype: lets you review the full journey before spending on ads.',
    pt: 'Protótipo conceitual: permite revisar a jornada completa antes de investir em mídia.',
  },
};

export const PAIN_BRANCHES: PainBranch[] = [
  {
    id: 'vender',
    label: { es: 'Necesito vender más', en: 'I need to sell more', pt: 'Preciso vender mais' },
    shortTag: { es: 'Ventas', en: 'Sales', pt: 'Vendas' },
    subOptions: [
      {
        id: 'pedidos-perdidos',
        label: {
          es: 'Me consultan mucho, pero se me pierden pedidos',
          en: 'I get lots of inquiries, but orders slip through',
          pt: 'Recebo muitos contatos, mas os pedidos se perdem',
        },
        whatsappContext: {
          es: 'Me consultan mucho, pero se me pierden pedidos',
          en: 'I get lots of inquiries, but orders slip through',
          pt: 'Recebo muitos contatos, mas os pedidos se perdem',
        },
      },
      {
        id: 'tienda-24-7',
        label: {
          es: 'Quiero vender 24/7 con tienda online propia',
          en: 'I want to sell 24/7 with my own online store',
          pt: 'Quero vender 24/7 com minha própria loja online',
        },
        whatsappContext: {
          es: 'Quiero vender 24/7 con tienda online propia',
          en: 'I want to sell 24/7 with my own online store',
          pt: 'Quero vender 24/7 com minha própria loja online',
        },
      },
      {
        id: 'ecommerce-no-convierte',
        label: {
          es: 'Ya tengo e-commerce, pero no convierte',
          en: 'I already have an e-commerce site, but it does not convert',
          pt: 'Já tenho e-commerce, mas não converte',
        },
        whatsappContext: {
          es: 'Ya tengo e-commerce, pero no convierte',
          en: 'I already have an e-commerce site, but it does not convert',
          pt: 'Já tenho e-commerce, mas não converte',
        },
      },
    ],
    serviceTitle: {
      es: 'E-commerce y catálogos pensados para cerrar.',
      en: 'E-commerce and catalogs built to close sales.',
      pt: 'E-commerce e catálogos feitos para fechar vendas.',
    },
    serviceBody: {
      es: 'Diseñamos tiendas claras, rápidas en celular y listas para vender por WhatsApp o pasarela de pago. Menos fricción para tu cliente, menos tiempo perdido respondiendo lo mismo a mano.',
      en: 'We build clear, mobile-fast stores ready to sell via WhatsApp or payment gateway. Less friction for your customer, less time answering the same questions by hand.',
      pt: 'Criamos lojas claras, rápidas no celular e prontas para vender pelo WhatsApp ou gateway de pagamento. Menos atrito para o cliente e menos tempo respondendo o mesmo manualmente.',
    },
    outcomes: [
      { es: 'Catálogo claro y rápido en celular', en: 'Clear, mobile-fast catalog', pt: 'Catálogo claro e rápido no celular' },
      { es: 'Checkout guiado por WhatsApp o pasarela', en: 'Guided checkout via WhatsApp or gateway', pt: 'Checkout guiado pelo WhatsApp ou gateway' },
      { es: 'Menos consultas repetidas a mano', en: 'Fewer repetitive manual replies', pt: 'Menos respostas manuais repetidas' },
    ],
    projects: [ORIGEN_MATES, TROYANAS, AMPERFORMANCE],
  },
  {
    id: 'ordenar',
    label: { es: 'Necesito ordenarme', en: 'I need to get organized', pt: 'Preciso me organizar' },
    shortTag: { es: 'Operación', en: 'Operations', pt: 'Operação' },
    subOptions: [
      {
        id: 'planillas-chats',
        label: {
          es: 'Llevo turnos, pedidos o stock en planillas y chats',
          en: 'I track appointments, orders or stock in spreadsheets and chats',
          pt: 'Controlo agendamentos, pedidos ou estoque em planilhas e chats',
        },
        whatsappContext: {
          es: 'Llevo turnos, pedidos o stock en planillas y chats',
          en: 'I track appointments, orders or stock in spreadsheets and chats',
          pt: 'Controlo agendamentos, pedidos ou estoque em planilhas e chats',
        },
      },
      {
        id: 'panel-interno',
        label: {
          es: 'Quiero un panel interno para gestionar clientes o equipo',
          en: 'I want an internal dashboard to manage customers or staff',
          pt: 'Quero um painel interno para gerenciar clientes ou equipe',
        },
        whatsappContext: {
          es: 'Quiero un panel interno para gestionar clientes o equipo',
          en: 'I want an internal dashboard to manage customers or staff',
          pt: 'Quero um painel interno para gerenciar clientes ou equipe',
        },
      },
      {
        id: 'tareas-repetitivas',
        label: {
          es: 'Hago tareas repetitivas que me comen horas',
          en: 'I do repetitive tasks that eat up my hours',
          pt: 'Faço tarefas repetitivas que comem minhas horas',
        },
        whatsappContext: {
          es: 'Hago tareas repetitivas que me comen horas',
          en: 'I do repetitive tasks that eat up my hours',
          pt: 'Faço tarefas repetitivas que comem minhas horas',
        },
      },
    ],
    serviceTitle: {
      es: 'Sistemas a medida y automatizaciones.',
      en: 'Custom systems and automations.',
      pt: 'Sistemas sob medida e automações.',
    },
    serviceBody: {
      es: 'Convertimos tu Excel interminable en un panel simple (CRM, turnero, gestión de stock o flujo interno) que se adapta a tu forma real de trabajar, y no al revés.',
      en: 'We turn your endless spreadsheet into a simple dashboard (CRM, booking, stock or internal workflow) that adapts to how you actually work, not the other way around.',
      pt: 'Transformamos sua planilha interminável em um painel simples (CRM, agendamento, estoque ou fluxo interno) que se adapta ao seu jeito real de trabalhar, e não o contrário.',
    },
    outcomes: [
      { es: 'Un solo lugar para turnos, pedidos y stock', en: 'One place for appointments, orders and stock', pt: 'Um só lugar para agendamentos, pedidos e estoque' },
      { es: 'Flujos adaptados a tu equipo', en: 'Workflows tailored to your team', pt: 'Fluxos adaptados à sua equipe' },
      { es: 'Menos tareas manuales repetidas', en: 'Fewer manual repetitive tasks', pt: 'Menos tarefas manuais repetitivas' },
    ],
    projects: [PANEL_TURNOS],
  },
  {
    id: 'presencia',
    label: {
      es: 'Necesito que me encuentren',
      en: 'I need to be found',
      pt: 'Preciso ser encontrado',
    },
    shortTag: { es: 'Presencia', en: 'Presence', pt: 'Presença' },
    subOptions: [
      {
        id: 'google-maps',
        label: {
          es: 'No aparezco bien en Google ni en Maps',
          en: 'I do not show up well on Google or Maps',
          pt: 'Não apareço bem no Google nem no Maps',
        },
        whatsappContext: {
          es: 'No aparezco bien en Google ni en Maps',
          en: 'I do not show up well on Google or Maps',
          pt: 'Não apareço bem no Google nem no Maps',
        },
      },
      {
        id: 'web-vieja',
        label: {
          es: 'Mi web actual quedó vieja o no genera confianza',
          en: 'My current website looks dated or does not build trust',
          pt: 'Meu site atual ficou antigo ou não transmite confiança',
        },
        whatsappContext: {
          es: 'Mi web actual quedó vieja o no genera confianza',
          en: 'My current website looks dated or does not build trust',
          pt: 'Meu site atual ficou antigo ou não transmite confiança',
        },
      },
      {
        id: 'landing-servicio',
        label: {
          es: 'Necesito una landing clara para un servicio puntual',
          en: 'I need a clear landing page for a specific service',
          pt: 'Preciso de uma landing clara para um serviço pontual',
        },
        whatsappContext: {
          es: 'Necesito una landing clara para un servicio puntual',
          en: 'I need a clear landing page for a specific service',
          pt: 'Preciso de uma landing clara para um serviço pontual',
        },
      },
    ],
    serviceTitle: {
      es: 'Presencia digital que inspira confianza desde el primer clic.',
      en: 'Digital presence that builds trust from the first click.',
      pt: 'Presença digital que transmite confiança desde o primeiro clique.',
    },
    serviceBody: {
      es: 'Landing pages enfocadas en contacto, optimización SEO/GEO y puesta a punto de tu perfil de Google para que te encuentren los que ya están buscando lo que ofrecés.',
      en: 'Contact-focused landing pages, SEO/GEO optimization and Google profile setup so people already searching for what you offer can find you.',
      pt: 'Landings focadas em contato, otimização SEO/GEO e ajuste do seu perfil no Google para que encontrem você quem já busca o que você oferece.',
    },
    outcomes: [
      { es: 'Página clara, rápida y enfocada en contacto', en: 'Clear, fast page focused on contact', pt: 'Página clara, rápida e focada em contato' },
      { es: 'Perfil de Google ordenado', en: 'Organized Google profile', pt: 'Perfil no Google organizado' },
      { es: 'Contenido preparado para búsqueda y AI', en: 'Content ready for search and AI', pt: 'Conteúdo preparado para busca e IA' },
    ],
    projects: [ENVE_SOLUTIONS, TROYANAS],
  },
  {
    id: 'alcance',
    label: { es: 'Necesito más alcance', en: 'I need more reach', pt: 'Preciso de mais alcance' },
    shortTag: { es: 'Alcance', en: 'Reach', pt: 'Alcance' },
    subOptions: [
      {
        id: 'poco-conocido',
        label: {
          es: 'Tengo buen producto, pero poca gente lo conoce',
          en: 'I have a good product, but few people know about it',
          pt: 'Tenho um bom produto, mas poucas pessoas conhecem',
        },
        whatsappContext: {
          es: 'Tengo buen producto, pero poca gente lo conoce',
          en: 'I have a good product, but few people know about it',
          pt: 'Tenho um bom produto, mas poucas pessoas conhecem',
        },
      },
      {
        id: 'anuncios-sin-retorno',
        label: {
          es: 'Puse plata en anuncios y no vi retorno',
          en: 'I spent money on ads and saw no return',
          pt: 'Investi em anúncios e não vi retorno',
        },
        whatsappContext: {
          es: 'Puse plata en anuncios y no vi retorno',
          en: 'I spent money on ads and saw no return',
          pt: 'Investi em anúncios e não vi retorno',
        },
      },
      {
        id: 'fechas-clave',
        label: {
          es: 'Quiero escalar ventas en fechas clave',
          en: 'I want to scale sales around key dates',
          pt: 'Quero escalar vendas em datas estratégicas',
        },
        whatsappContext: {
          es: 'Quiero escalar ventas en fechas clave',
          en: 'I want to scale sales around key dates',
          pt: 'Quero escalar vendas em datas estratégicas',
        },
      },
    ],
    serviceTitle: {
      es: 'Pauta y embudos con criterio comercial.',
      en: 'Ads and funnels with commercial judgment.',
      pt: 'Mídia e funis com critério comercial.',
    },
    serviceBody: {
      es: 'No se trata de sumar likes, sino de atraer consultas calificadas. Armamos campañas en Meta y Google conectadas a una página pensada para convertir ese clic en una conversación o una venta.',
      en: 'It is not about piling up likes, but attracting qualified inquiries. We run Meta and Google campaigns connected to a page built to turn that click into a conversation or a sale.',
      pt: 'Não se trata de somar curtidas, mas de atrair contatos qualificados. Montamos campanhas no Meta e no Google conectadas a uma página feita para transformar esse clique em conversa ou venda.',
    },
    outcomes: [
      { es: 'Campañas conectadas a una acción concreta', en: 'Campaigns tied to a concrete action', pt: 'Campanhas ligadas a uma ação concreta' },
      { es: 'Landing pensada para convertir el clic', en: 'Landing built to convert the click', pt: 'Landing feita para converter o clique' },
      { es: 'Consultas con contexto en WhatsApp', en: 'Inquiries with context in WhatsApp', pt: 'Contatos com contexto no WhatsApp' },
    ],
    projects: [AMPERFORMANCE, EMBUDO_ANUNCIO],
  },
];
