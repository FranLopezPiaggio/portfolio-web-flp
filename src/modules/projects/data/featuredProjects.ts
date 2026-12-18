export type ScreenshotDevice = 'desktop' | 'mobile';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
  device: ScreenshotDevice;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  type: string;
  image: string;
  imageAlt: string;
  screenshots: ProjectScreenshot[];
  problemSolved: string;
  valueSummary: string;
  liveUrl?: string;
  blogSlug?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'enve-solutions',
    slug: 'enve-solutions',
    title: 'Enve Solutions',
    type: 'Sitio institucional · Presencia digital',
    image: '/images/projects/enve-solutions-home-desktop.webp',
    imageAlt:
      'Home de Enve Solutions con el titular Technology Consultancy y la navegación principal del sitio',
    screenshots: [
      {
        src: '/images/projects/enve-solutions-home-desktop.webp',
        alt: 'Home de Enve Solutions en desktop',
        label: 'Home',
        device: 'desktop',
      },
      {
        src: '/images/projects/enve-solutions-home-mobile.webp',
        alt: 'Home de Enve Solutions en mobile',
        label: 'Home mobile',
        device: 'mobile',
      },
      {
        src: '/images/projects/enve-solutions-servicios-desktop.webp',
        alt: 'Página What we do de Enve Solutions',
        label: 'Qué hacemos',
        device: 'desktop',
      },
      {
        src: '/images/projects/enve-solutions-clientes-desktop.webp',
        alt: 'Página Who we work with de Enve Solutions',
        label: 'Con quién trabajamos',
        device: 'desktop',
      },
      {
        src: '/images/projects/enve-solutions-insights-desktop.webp',
        alt: 'Página Insights de Enve Solutions',
        label: 'Insights',
        device: 'desktop',
      },
      {
        src: '/images/projects/enve-solutions-nosotros-desktop.webp',
        alt: 'Página About us de Enve Solutions',
        label: 'Nosotros',
        device: 'desktop',
      },
      {
        src: '/images/projects/enve-solutions-contacto-desktop.webp',
        alt: 'Página Contact de Enve Solutions',
        label: 'Contacto',
        device: 'desktop',
      },
    ],
    problemSolved:
      'Su propuesta de consultoría tecnológica no se comunicaba con claridad ni llegaba a nuevos clientes.',
    valueSummary:
      'Sitio institucional que ordena servicios, experiencia y publicaciones en una sola presencia digital, lista para presentar la firma y captar consultas.',
    liveUrl: 'https://enve.io/',
  },
  {
    id: 'origen-mates',
    slug: 'origen-mates',
    title: 'Origen Mates',
    type: 'E-commerce & Checkout WhatsApp',
    image: '/images/projects/origen-mates-home-desktop.webp',
    imageAlt:
      'Home de Origen Mates con el mensaje Tradición que se comparte sobre una escena de mate al atardecer',
    screenshots: [
      {
        src: '/images/projects/origen-mates-home-desktop.webp',
        alt: 'Home de Origen Mates en desktop',
        label: 'Home',
        device: 'desktop',
      },
      {
        src: '/images/projects/origen-mates-home-mobile.webp',
        alt: 'Home de Origen Mates en mobile',
        label: 'Home mobile',
        device: 'mobile',
      },
      {
        src: '/images/projects/origen-mates-catalogo-desktop.webp',
        alt: 'Catálogo de Origen Mates con filtros por categoría y precio',
        label: 'Catálogo',
        device: 'desktop',
      },
      {
        src: '/images/projects/origen-mates-producto-desktop.webp',
        alt: 'Ficha de producto Mate Imperial Cuero de Origen Mates',
        label: 'Producto',
        device: 'desktop',
      },
      {
        src: '/images/projects/origen-mates-nosotros-desktop.webp',
        alt: 'Página Nosotros de Origen Mates',
        label: 'Nosotros',
        device: 'desktop',
      },
      {
        src: '/images/projects/origen-mates-blog-desktop.webp',
        alt: 'Blog de Origen Mates con historias y procesos',
        label: 'Blog',
        device: 'desktop',
      },
      {
        src: '/images/projects/origen-mates-faq-desktop.webp',
        alt: 'Preguntas frecuentes de Origen Mates',
        label: 'FAQ',
        device: 'desktop',
      },
      {
        src: '/images/projects/origen-mates-envios-desktop.webp',
        alt: 'Página de envíos y entregas de Origen Mates',
        label: 'Envíos',
        device: 'desktop',
      },
    ],
    problemSolved:
      'La marca necesitaba vender mates y accesorios online y cerrar pedidos por WhatsApp sin perder control del stock ni de la reserva.',
    valueSummary:
      'Catálogo con categorías, búsqueda y ficha de producto; el cliente arma su carrito y confirma stock, envío y cobro por WhatsApp en un checkout guiado.',
  },
  {
    id: 'troyanas-web',
    slug: 'troyanas-web',
    title: 'Troyanas',
    type: 'E-commerce editorial · Catálogo y bolsa',
    image: '/images/projects/troyanas-web-home-desktop.webp',
    imageAlt:
      'Home de Troyanas con la colección otoño invierno y el titular Elegancia simple y atemporal',
    screenshots: [
      {
        src: '/images/projects/troyanas-web-home-desktop.webp',
        alt: 'Home de Troyanas en desktop',
        label: 'Home',
        device: 'desktop',
      },
      {
        src: '/images/projects/troyanas-web-home-mobile.webp',
        alt: 'Home de Troyanas en mobile',
        label: 'Home mobile',
        device: 'mobile',
      },
      {
        src: '/images/projects/troyanas-web-catalogo-desktop.webp',
        alt: 'Catálogo de Troyanas con categorías de indumentaria',
        label: 'Catálogo',
        device: 'desktop',
      },
      {
        src: '/images/projects/troyanas-web-producto-desktop.webp',
        alt: 'Ficha de producto Tapado Siena Lino de Troyanas',
        label: 'Producto',
        device: 'desktop',
      },
    ],
    problemSolved:
      'Una marca de indumentaria necesitaba trasladar su estética editorial a una vidriera online que ordenara la colección y facilitara la compra.',
    valueSummary:
      'Tienda con catálogo filtrable, fichas de producto cuidadas y bolsa persistente para recorrer la colección y comprar sin fricción.',
    liveUrl: 'https://troyanas-web.francolp-dev.workers.dev',
  },
  {
    id: 'amperformance',
    slug: 'amperformance',
    title: 'AM Performance',
    type: 'E-commerce · Catálogo y showroom',
    image: '/images/projects/amperformance-home-desktop.webp',
    imageAlt:
      'Home de AM Performance con equipamiento de alto rendimiento para Hyrox y el botón Ver catálogo',
    screenshots: [
      {
        src: '/images/projects/amperformance-home-desktop.webp',
        alt: 'Home de AM Performance en desktop',
        label: 'Home',
        device: 'desktop',
      },
      {
        src: '/images/projects/amperformance-home-mobile.webp',
        alt: 'Home de AM Performance en mobile',
        label: 'Home mobile',
        device: 'mobile',
      },
      {
        src: '/images/projects/amperformance-catalogo-desktop.webp',
        alt: 'Catálogo de máquinas y equipamiento de AM Performance',
        label: 'Catálogo',
        device: 'desktop',
      },
      {
        src: '/images/projects/amperformance-producto-desktop.webp',
        alt: 'Ficha de producto de una multiestación de AM Performance',
        label: 'Producto',
        device: 'desktop',
      },
      {
        src: '/images/projects/amperformance-showroom-desktop.webp',
        alt: 'Showroom de AM Performance en Banfield',
        label: 'Showroom',
        device: 'desktop',
      },
      {
        src: '/images/projects/amperformance-proyectos-desktop.webp',
        alt: 'Proyectos y equipamiento instalado por AM Performance',
        label: 'Proyectos',
        device: 'desktop',
      },
    ],
    problemSolved:
      'Un proveedor de equipamiento de alto rendimiento necesitaba mostrar un catálogo amplio y ordenar consultas y compras sin depender de mensajes sueltos.',
    valueSummary:
      'E-commerce con catálogo, showroom y proyectos que permite descubrir equipos, cotizar y comprar desde una misma plataforma.',
    liveUrl: 'https://amperformance.vercel.app',
  },
];
