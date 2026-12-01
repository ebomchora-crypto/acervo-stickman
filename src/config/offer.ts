// =============================================================================
// CONFIGURAÇÃO DA OFERTA — edite tudo aqui. Nenhum outro arquivo precisa
// ser tocado para trocar preço, textos, bônus, links de checkout ou imagens.
// =============================================================================

export const brand = {
  name: "Dark Channel OS",
  product: "Dark Channel OS",
  tagline: "Sistema completo de canais anônimos com IA",
  supportEmail: "suporte@darkchannelos.com.br",
  supportUrl: "https://wa.me/5500000000000",
  logoLetter: "D",
};

// Mídia do hero (mockup de smartphone) — exemplo de canal anônimo criado com o sistema.
// Troque pelo seu próprio exemplo quando tiver.
export const heroMedia = {
  videoSrc: "/media/hero-loop.mp4",
  poster: "/media/poster.jpg",
};

export const tracking = {
  // Cole o ID do Meta Pixel (Facebook Ads). Deixe vazio para desativar.
  metaPixelId: "",
  // Cole o ID/script da UTMify. Deixe vazio para desativar.
  utmifyPixelId: "",
  // Nome do evento de clique no botão principal de compra.
  purchaseClickEvent: "InitiateCheckout",
};

export type Plan = {
  id: "basico" | "completo";
  badge?: string;
  name: string;
  description: string;
  priceFrom?: string;
  price: string;
  priceCents: string;
  installment?: string;
  features: string[];
  offFeatures?: string[];
  checkoutUrl: string;
  highlighted?: boolean;
  ctaLabel: string;
};

export const plans: Plan[] = [
  {
    id: "basico",
    name: "Básico",
    description: "Para montar seu primeiro canal anônimo",
    price: "17",
    priceCents: "90",
    features: [
      "50 nichos de canais anônimos",
      "500 ideias de vídeos, divididas por nicho",
      "300 títulos prontos para personalizar",
      "100 prompts de produção de conteúdo com IA",
    ],
    offFeatures: [
      "100 modelos de roteiros",
      "50 modelos de thumbnails editáveis",
      "Manual de monetização + plano de execução de 30 dias",
    ],
    // ⚠️ Link de checkout ainda não configurado — troque pela URL real (Cakto, Kiwify, etc).
    checkoutUrl: "https://checkout.exemplo.com/basico",
    ctaLabel: "Quero o Básico",
  },
  {
    id: "completo",
    badge: "MAIS ESCOLHIDO",
    name: "Dark Channel OS Completo",
    description: "O sistema inteiro, do nicho à publicação.",
    priceFrom: "97,00",
    price: "37",
    priceCents: "90",
    installment: "Pagamento único · sistema completo, qualquer nicho",
    features: [
      "50 nichos de canais anônimos",
      "500 ideias de vídeos, divididas por nicho",
      "100 modelos de roteiros",
      "300 títulos prontos para personalizar",
      "50 modelos de thumbnails editáveis (Canva)",
      "100 prompts de produção de conteúdo com IA",
      "Planilha de acompanhamento de visualizações",
      "Manual de monetização",
      "Guia de criação de identidade visual",
      "Plano de execução de 30 dias",
    ],
    // ⚠️ Link de checkout ainda não configurado — troque pela URL real (Cakto, Kiwify, etc).
    checkoutUrl: "https://checkout.exemplo.com/completo",
    ctaLabel: "Quero o Sistema Completo",
    highlighted: true,
  },
];

// Oferecido no modal quando o visitante clica no plano Básico — preço e checkout próprios,
// diferentes do plano Completo "cheio".
export const upsell = {
  headline: "Leve o sistema completo por só R$ 10 a mais",
  sub: "Libere os 50 nichos, os roteiros, as thumbnails e os dois bônus. Só agora.",
  priceFrom: "37,90",
  price: "27",
  priceCents: "90",
  bullets: [
    "Sistema completo com os 10 módulos",
    "Roteiros, thumbnails e planilha inclusos",
    "Bônus: manual de monetização + plano de 30 dias",
  ],
  // ⚠️ Link de checkout ainda não configurado — troque pela URL real (Cakto, Kiwify, etc).
  checkoutUrl: "https://checkout.exemplo.com/upsell",
  acceptLabel: "Quero o Completo por R$ 27,90",
  declineLabel: "Não, quero só o Básico",
};

export const guarantee = {
  days: 7,
  ringText: "GARANTIA INCONDICIONAL • RISCO ZERO • 7 DIAS • ",
  title: "Teste por 7 dias. O risco é todo nosso.",
  description: "Não gostou? Peça o reembolso em até 7 dias e receba 100% de volta, sem perguntas.",
};

export const heroStats = [
  { icon: "zap", label: "Acesso imediato" },
  { icon: "shield", label: `Garantia de ${guarantee.days} dias` },
  { icon: "credit-card", label: "Pix, cartão ou boleto" },
];

export const benefits = [
  {
    icon: "shuffle",
    title: "Não fica preso a 1 nicho só",
    description: "50 nichos prontos — terror, curiosidades, histórias, ficção e mais. Teste até achar o seu.",
  },
  {
    icon: "sparkle",
    title: "Sistema completo, não ideias soltas",
    description: "Do nicho ao roteiro, da thumbnail ao plano de 30 dias — tudo documentado e pronto pra usar.",
  },
  {
    icon: "eye-off",
    title: "100% anônimo",
    description: "Monte um canal sem aparecer, sem câmera e sem precisar mostrar o rosto.",
  },
];

// Amostra de nichos disponíveis — usado no marquee/ticker e na nuvem de nichos.
export const niches = [
  "Terror",
  "Curiosidades",
  "Histórias reais",
  "Ficção científica",
  "Mistério",
  "Motivacional",
  "Conspirações",
  "Fatos históricos",
  "Factos bizarros",
  "Relatos sombrios",
  "Teorias",
  "Sobrevivência",
];
export const marqueeThemes = niches;

export const howItWorks = [
  {
    step: "01",
    title: "Garanta seu acesso",
    description: "O login chega no seu e-mail assim que o pagamento é aprovado.",
    tags: ["Acesso imediato", "Pix, cartão ou boleto"],
  },
  {
    step: "02",
    title: "Escolha seu nicho",
    description: "Entre 50 nichos prontos, escolha o que mais combina com você.",
    tags: ["50 nichos", "Terror, curiosidades e mais"],
  },
  {
    step: "03",
    title: "Use os templates prontos",
    description: "Roteiros, títulos, thumbnails e prompts de IA — é só personalizar.",
    tags: ["Notion", "Canva", "PDF"],
  },
  {
    step: "04",
    title: "Publique com o plano de 30 dias",
    description: "Siga o passo a passo diário e acompanhe o crescimento na planilha.",
    tags: ["TikTok", "Reels", "Shorts", "YouTube"],
  },
];

// Os 10 módulos que compõem o sistema completo.
export const catalog = [
  { id: "nichos", title: "50 nichos de canais anônimos", description: "Escolha entre terror, curiosidades, histórias e mais.", icon: "compass" },
  { id: "ideias", title: "500 ideias de vídeos", description: "Divididas por nicho, prontas para gravar.", icon: "lightbulb" },
  { id: "roteiros", title: "100 modelos de roteiros", description: "Estrutura pronta — é só encaixar sua ideia.", icon: "file-text" },
  { id: "titulos", title: "300 títulos para personalizar", description: "Ganchos testados para prender a atenção.", icon: "type" },
  { id: "thumbnails", title: "50 thumbnails editáveis", description: "Modelos prontos no Canva — troque e publique.", icon: "image" },
  { id: "prompts", title: "100 prompts de produção com IA", description: "Para roteiro, narração, imagem e edição.", icon: "sparkles" },
  { id: "planilha", title: "Planilha de acompanhamento", description: "Acompanhe visualizações e o crescimento do canal.", icon: "table" },
  { id: "monetizacao", title: "Manual de monetização", description: "Como transformar visualizações em receita.", icon: "wallet" },
  { id: "identidade", title: "Guia de identidade visual", description: "Nome, logo e estética do seu canal anônimo.", icon: "palette" },
  { id: "plano30", title: "Plano de execução de 30 dias", description: "Passo a passo diário, do zero ao primeiro mês.", icon: "calendar-check" },
];

// Formatos de entrega do sistema — usado na seção "Por dentro do sistema".
export const systemPreview = [
  { id: "notion", label: "Notion", title: "Painel de controle do canal", description: "Nichos, ideias e progresso organizados em um só lugar.", accent: "#8B5CF6" },
  { id: "pdf", label: "PDF", title: "Modelos de roteiro", description: "Estrutura de gancho, desenvolvimento e final prontos.", accent: "#EF4444" },
  { id: "canva", label: "Canva", title: "Thumbnails editáveis", description: "Templates prontos — troque o texto e a imagem.", accent: "#0EA5E9" },
  { id: "planilha", label: "Planilha", title: "Acompanhamento de views", description: "Registre e visualize o crescimento do seu canal.", accent: "#22C55E" },
];

// Números reais do que vem no sistema (não são métricas de resultado — são a contagem de
// itens entregues). A nuvem de nichos abaixo é apenas ilustrativa das categorias disponíveis.
export const systemNumbers = {
  stats: [
    { value: 50, decimals: 0, suffix: "nichos", label: "prontos para escolher" },
    { value: 500, decimals: 0, suffix: "ideias", label: "divididas por nicho" },
    { value: 100, decimals: 0, suffix: "roteiros", label: "modelos prontos" },
    { value: 300, decimals: 0, suffix: "títulos", label: "para personalizar" },
    { value: 50, decimals: 0, suffix: "thumbnails", label: "editáveis no Canva" },
    { value: 100, decimals: 0, suffix: "prompts", label: "de produção com IA" },
  ],
  disclaimer:
    "Esses números são o conteúdo incluso no sistema — não são garantia de resultado, visualizações ou receita.",
};

export const bonus = {
  title: "Identidade visual + Monetização, destravados.",
  description: "Dois extras para sair do zero com o canal já com cara de profissional.",
  value: "67,00",
  modules: [
    "Nome, logo e estética do canal",
    "Paleta de cores sugerida por nicho",
    "Como estruturar a monetização",
    "Parcerias e programas de afiliados",
    "Quando (e como) migrar de nicho",
    "Checklist de lançamento dos 30 dias",
  ],
};

// Mural de reações — ilustra o tipo de experiência comum em quem começa com um sistema pronto.
// Claramente identificado como exemplo ilustrativo na página (não são depoimentos reais).
export const illustrativeComments = [
  { user: "@caio.cria", letter: "C", color: "#7C5CFF", text: "finalmente saí do zero", likes: "182" },
  { user: "@ana_oliv", letter: "A", color: "#0EA5E9", text: "nem sabia que esse nicho existia", likes: "94" },
  { user: "@rafa.dev", letter: "R", color: "#F59E0B", text: "rodei o primeiro vídeo numa tarde", likes: "70" },
  { user: "@theo_xp", letter: "T", color: "#10B981", text: "o roteiro já veio pronto, só gravei", likes: "128" },
  { user: "@duda.ia", letter: "D", color: "#EF4444", text: "os prompts economizaram muito tempo", likes: "31" },
  { user: "@mari.cria", letter: "M", color: "#EC4899", text: "troquei de nicho sem perder nada do sistema", likes: "56" },
  { user: "@leo_anon", letter: "L", color: "#6366F1", text: "a thumbnail do Canva já resolveu", likes: "29" },
  { user: "@carol_ok", letter: "C", color: "#14B8A6", text: "o plano de 30 dias é o que faltava", likes: "63" },
  { user: "@guirocha", letter: "G", color: "#F97316", text: "nunca pensei em fazer canal sem aparecer", likes: "42" },
  { user: "@nanda.sc", letter: "N", color: "#8B5CF6", text: "100 prompts dá pra meses de conteúdo", likes: "89" },
];

export const audienceFit = {
  goodFor: [
    "Quer montar um canal anônimo, sem aparecer",
    "Não quer ficar preso a um nicho só",
    "Prefere um sistema pronto a aprender tudo do zero",
    "Topa seguir um plano de 30 dias com constância",
  ],
  notGoodFor: [
    "Busca resultado da noite pro dia, sem aplicar nada",
    "Não pretende testar nenhum nicho de verdade",
    "Prefere pagar caro por uma mentoria individual",
  ],
};

export const faq = [
  {
    q: "Preciso saber usar Notion, Canva ou planilhas?",
    a: "Não. Os arquivos já vêm prontos nesses formatos, com instruções simples. Dá para usar mesmo sem nenhuma experiência.",
  },
  {
    q: "Funciona para qualquer nicho?",
    a: "Sim. São 50 nichos prontos — terror, curiosidades, histórias reais, ficção e muito mais. Você escolhe o que combinar com você.",
  },
  {
    q: "O que vem dentro do sistema completo?",
    a: "Os 50 nichos, 500 ideias de vídeo, 100 roteiros, 300 títulos, 50 thumbnails, 100 prompts de IA, planilha de acompanhamento, manual de monetização, guia de identidade visual e o plano de execução de 30 dias.",
  },
  {
    q: "Preciso aparecer ou gravar com a minha voz?",
    a: "Não. O sistema foi feito para canais 100% anônimos — sem câmera, sem aparecer e sem precisar usar a própria voz.",
  },
  {
    q: "Como recebo o acesso?",
    a: "Assim que o pagamento é aprovado, você recebe por e-mail o login da área de membros. No Pix e no cartão, a liberação é imediata.",
  },
  {
    q: "É pagamento único ou mensalidade?",
    a: `Pagamento único: R$ ${plans[0].price},${plans[0].priceCents} no Básico ou R$ ${plans[1].price},${plans[1].priceCents} no Completo. Sem assinatura e sem cobranças recorrentes.`,
  },
  {
    q: "E se eu não gostar?",
    a: `Você tem ${guarantee.days} dias de garantia. É só pedir o reembolso dentro do prazo e o valor é devolvido integralmente.`,
  },
  {
    q: "Vocês garantem monetização ou resultado financeiro?",
    a: "Não. Não prometemos aprovação em programas de monetização nem resultado financeiro garantido — isso depende das regras de cada plataforma e da sua constância ao aplicar o sistema.",
  },
];

export const legal = {
  cnpjDisclaimer:
    "Os resultados variam de pessoa para pessoa e dependem da aplicação do método. Este site não é afiliado ao TikTok, Instagram, YouTube, Notion, Canva ou Meta.",
  termsUrl: "/termos",
  privacyUrl: "/privacidade",
  year: new Date().getFullYear(),
};
