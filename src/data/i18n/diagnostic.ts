import type { LocalizedText } from '@/shared/i18n';

export const DIAGNOSTIC_COPY = {
  title: {
    es: '¿Qué necesitás resolver hoy?',
    en: 'What do you need to solve today?',
    pt: 'O que você precisa resolver hoje?',
  },
  description: {
    es: 'Elegí tu punto de partida. Te muestro cómo lo abordamos y casos reales para que veas qué es posible.',
    en: 'Pick your starting point. I will show you how we approach it and real cases so you can see what is possible.',
    pt: 'Escolha seu ponto de partida. Mostro como abordamos e casos reais para você ver o que é possível.',
  },
  customLabel: {
    es: 'Es otra cosa / Tengo un mix',
    en: 'It is something else / A mix',
    pt: 'É outra coisa / Tenho um mix',
  },
  allCases: {
    es: 'Ver todos los casos',
    en: 'See all cases',
    pt: 'Ver todos os casos',
  },
  stepOne: {
    es: 'Punto de partida',
    en: 'Starting point',
    pt: 'Ponto de partida',
  },
  chosenPath: {
    es: 'Respuestas elegidas',
    en: 'Your answers',
    pt: 'Respostas escolhidas',
  },
  goBack: {
    es: 'Volver atrás',
    en: 'Go back',
    pt: 'Voltar',
  },
  backLabel: {
    es: 'Volver',
    en: 'Back',
    pt: 'Voltar',
  },
  closingTitle: {
    es: '¿Empezamos por tu caso?',
    en: 'Shall we start with yours?',
    pt: 'Começamos pelo seu caso?',
  },
  chooseSubOption: {
    es: 'Elegí el escenario que más se parece al tuyo:',
    en: 'Choose the scenario that closest matches yours:',
    pt: 'Escolha o cenário mais parecido com o seu:',
  },
  badgeReal: {
    es: 'Caso real',
    en: 'Real case',
    pt: 'Caso real',
  },
  badgePrototype: {
    es: 'Prototipo funcional',
    en: 'Functional prototype',
    pt: 'Protótipo funcional',
  },
  viewCase: {
    es: 'Ver caso',
    en: 'View case',
    pt: 'Ver caso',
  },
  modalProblem: {
    es: 'El problema',
    en: 'The problem',
    pt: 'O problema',
  },
  modalSolution: {
    es: 'Qué construimos',
    en: 'What we built',
    pt: 'O que construímos',
  },
  modalImpact: {
    es: 'Impacto / Qué cambió',
    en: 'Impact / What changed',
    pt: 'Impacto / O que mudou',
  },
  modalClose: {
    es: 'Cerrar detalle del caso',
    en: 'Close case detail',
    pt: 'Fechar detalhe do caso',
  },
  viewSite: {
    es: 'Ver sitio',
    en: 'Visit site',
    pt: 'Ver site',
  },
  whatsappCta: {
    es: 'Hablar por WhatsApp',
    en: 'Talk on WhatsApp',
    pt: 'Conversar no WhatsApp',
  },
  inquiryCta: {
    es: 'Pedir presupuesto / Enviar consulta',
    en: 'Request a quote / Send an inquiry',
    pt: 'Pedir orçamento / Enviar consulta',
  },
  whatsappTemplate: {
    es: 'Hola Franco, estuve viendo tu web y me interesa resolver:',
    en: "Hi Franco, I came across your site and I'm looking to solve:",
    pt: 'Olá Franco, vi seu site e quero resolver:',
  },
  sampleTitle: {
    es: '¿Querés verlo antes de decidir?',
    en: 'Want to see it before deciding?',
    pt: 'Quer ver antes de decidir?',
  },
  sampleBody: {
    es: 'Dejame tu @instagram (o el link de tu web actual) y en pocos días te mando una muestra conceptual de cómo se vería tu nueva web o tienda. Sin compromiso y sin vueltas.',
    en: 'Leave me your @instagram (or the link to your current website) and in a few days I will send you a conceptual mockup of how your new website or store could look. No strings attached.',
    pt: 'Me deixe seu @instagram (ou o link do seu site atual) e em poucos dias envio uma amostra conceitual de como ficaria seu novo site ou loja. Sem compromisso e sem rodeios.',
  },
  sampleHandlePlaceholder: {
    es: 'Tu @instagram o web',
    en: 'Your @instagram or website',
    pt: 'Seu @instagram ou site',
  },
  sampleContactPlaceholder: {
    es: 'WhatsApp o email',
    en: 'WhatsApp or email',
    pt: 'WhatsApp ou e-mail',
  },
  sampleCta: {
    es: 'Quiero mi muestra',
    en: 'I want my mockup',
    pt: 'Quero minha amostra',
  },
  sampleConfirmation: {
    es: 'Listo: recibimos tu @instagram o web y tu contacto para la muestra conceptual.',
    en: 'Done: we received your @instagram or website and contact for the conceptual mockup.',
    pt: 'Pronto: recebemos seu @instagram ou site e seu contato para a amostra conceitual.',
  },
  inquiryTitle: {
    es: 'Pedir presupuesto / Enviar consulta',
    en: 'Request a quote / Send an inquiry',
    pt: 'Pedir orçamento / Enviar consulta',
  },
  inquiryContext: {
    es: 'Contexto de tu consulta',
    en: 'Your inquiry context',
    pt: 'Contexto da sua consulta',
  },
  inquiryName: {
    es: 'Nombre',
    en: 'Name',
    pt: 'Nome',
  },
  inquiryBusiness: {
    es: 'Empresa / Negocio',
    en: 'Company / Business',
    pt: 'Empresa / Negócio',
  },
  inquirySector: {
    es: 'Rubro',
    en: 'Industry',
    pt: 'Segmento',
  },
  inquiryMessage: {
    es: 'Mensaje',
    en: 'Message',
    pt: 'Mensagem',
  },
  inquiryContact: {
    es: 'Email o WhatsApp',
    en: 'Email or WhatsApp',
    pt: 'E-mail ou WhatsApp',
  },
  inquiryLink: {
    es: 'Link opcional (web o IG)',
    en: 'Optional link (website or IG)',
    pt: 'Link opcional (site ou IG)',
  },
  inquirySubmit: {
    es: 'Enviar consulta',
    en: 'Send inquiry',
    pt: 'Enviar consulta',
  },
  inquiryClose: {
    es: 'Cerrar formulario de consulta',
    en: 'Close inquiry form',
    pt: 'Fechar formulário de consulta',
  },
  inquiryConfirmation: {
    es: 'Consulta preparada con el contexto elegido. Conectá [CONTACT_ENDPOINT] para habilitar el envío.',
    en: 'Inquiry prepared with your selected context. Connect [CONTACT_ENDPOINT] to enable delivery.',
    pt: 'Consulta preparada com o contexto escolhido. Conecte [CONTACT_ENDPOINT] para habilitar o envio.',
  },
  inquirySent: {
    es: 'Listo: recibimos tu consulta y te vamos a responder.',
    en: 'Done: we received your inquiry and will get back to you.',
    pt: 'Pronto: recebemos sua consulta e vamos responder.',
  },
  validationRequired: {
    es: 'Completá los campos obligatorios para continuar.',
    en: 'Fill in the required fields to continue.',
    pt: 'Preencha os campos obrigatórios para continuar.',
  },
} satisfies Record<string, LocalizedText>;

export const PROGRESS_STEPS: LocalizedText[] = [
  { es: 'Necesidad', en: 'Need', pt: 'Necessidade' },
  { es: 'Escenario', en: 'Scenario', pt: 'Cenário' },
  { es: 'Contacto', en: 'Contact', pt: 'Contato' },
];
