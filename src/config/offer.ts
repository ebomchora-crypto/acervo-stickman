// =============================================================================
// CONFIGURAÇÃO DA OFERTA — edite tudo aqui. Nenhum outro arquivo precisa
// ser tocado para trocar preço, textos, bônus, links de checkout ou imagens.
// =============================================================================

export const brand = {
  name: "Stickman IA",
  product: "Acervo Stickman",
  tagline: "Vídeos stickman prontos para postar",
  supportEmail: "suporte@stickman.ia.br",
  supportUrl: "https://wa.me/5500000000000",
  logoLetter: "S",
};

// Mídia real do hero (mockup de smartphone) e da demonstração — arquivos em public/media.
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
  videoCount: string;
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
    description: "Para testar o formato",
    videoCount: "200 vídeos",
    price: "14",
    priceCents: "70",
    features: [
      "200 vídeos stickman prontos para baixar",
      "Formato vertical com narração e legendas",
      "Pronto para TikTok, Reels e Shorts",
    ],
    offFeatures: ["Acervo completo de +5.000 vídeos", "Bônus: curso para criar do zero com IA"],
    checkoutUrl: "https://pay.cakto.com.br/dg9q9ei_1288945",
    ctaLabel: "Quero o Básico",
  },
  {
    id: "completo",
    badge: "MAIS ESCOLHIDO",
    name: "Acervo Stickman + Bônus",
    description: "Conteúdo para postar todos os dias.",
    videoCount: "+5.000 vídeos",
    priceFrom: "127,90",
    price: "27",
    priceCents: "70",
    installment: "Pagamento único · 25x mais vídeos que o Básico",
    features: [
      "+5.000 vídeos stickman prontos para baixar",
      "Organizados por tema e séries em várias partes",
      "Formato vertical com narração e legendas",
      "Pronto para TikTok, Reels e Shorts",
      "Bônus: curso para criar seus vídeos do zero com IA",
    ],
    checkoutUrl: "https://pay.cakto.com.br/3dhcgcm",
    ctaLabel: "Quero o Completo",
    highlighted: true,
  },
];

// Oferecido no modal quando o visitante clica no plano Básico — preço e checkout próprios,
// diferentes do plano Completo "cheio".
export const upsell = {
  headline: "Leve o Completo por só R$ 5 a mais",
  sub: "Leve +5.000 vídeos e o bônus. Só agora.",
  priceFrom: "27,70",
  price: "19",
  priceCents: "70",
  bullets: ["+5.000 vídeos em vez de 200", "Organizados por tema e séries", "Bônus: curso para criar do zero com IA"],
  checkoutUrl: "https://pay.cakto.com.br/76uosbp",
  acceptLabel: "Quero o Completo por R$ 19,70",
  declineLabel: "Não, quero só o Básico de 200 vídeos",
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
    title: "Retenção até o último segundo",
    description: "Séries com gancho que fazem o público voltar e seguir.",
  },
  {
    icon: "sparkle",
    title: "Conteúdo para meses",
    description: "+5.000 vídeos: material de sobra para postar todo dia.",
  },
  {
    icon: "eye-off",
    title: "Sem aparecer, sem câmera",
    description: "Perfil anônimo, ideal para quem não quer gravar.",
  },
];

// Categorias do marquee/ticker entre o hero e os benefícios.
export const marqueeThemes = [
  "Apocalipse zumbi",
  "Sobrevivência na ilha",
  "Terror",
  "Mistério",
  "Drama",
  "Vingança",
  "Viagem no tempo",
  "Último dia na Terra",
];

export const howItWorks = [
  {
    step: "01",
    title: "Receba o acesso na hora",
    description: "O login chega no seu e-mail assim que o pagamento é aprovado.",
    tags: ["Acesso imediato", "Pix, cartão ou boleto"],
  },
  {
    step: "02",
    title: "Escolha o tema",
    description: "Tudo organizado por categoria e por série.",
    tags: ["Organizado por tema", "Séries completas"],
  },
  {
    step: "03",
    title: "Baixe no celular ou no computador",
    description: "Formato vertical, com narração e legendas.",
    tags: ["Formato 9:16", "Narração PT-BR"],
  },
  {
    step: "04",
    title: "Poste e veja o perfil crescer",
    description: "Poste com constância e deixe o gancho trazer o público de volta.",
    tags: ["TikTok", "Reels", "Shorts"],
  },
];

export const catalog = [
  {
    id: "apocalipse",
    title: "Apocalipse zumbi",
    description: "O tema que mais prende.",
    icon: "skull",
  },
  {
    id: "sobrevivencia",
    title: "Sobrevivência",
    description: "Ilhas, florestas e desastres.",
    icon: "palm-tree",
  },
  {
    id: "terror",
    title: "Terror e mistério",
    description: "Finais de arrepiar.",
    icon: "ghost",
  },
  {
    id: "drama",
    title: "Drama e emoção",
    description: "Histórias que geram comentários.",
    icon: "heart",
  },
  {
    id: "series",
    title: "Séries em várias partes",
    description: "Partes prontas, na ordem certa.",
    icon: "layers",
  },
  {
    id: "mais",
    title: "E muito mais",
    description: "Vingança, viagem no tempo e mais.",
    icon: "plus",
  },
];

// Vídeos de demonstração — troque `poster` e `src` pelos seus arquivos conforme forem ficando prontos.
export const demoVideos = [
  {
    id: 1,
    title: "Dia 1 do apocalipse",
    category: "Apocalipse",
    src: "/media/demo-video.mp4",
    poster: "/media/poster.jpg",
  },
  { id: 2, title: "A ilha não te deixa sair", category: "Sobrevivência", src: "", poster: "" },
  { id: 3, title: "A casa no fim da rua", category: "Terror", src: "", poster: "" },
  { id: 4, title: "O curupira nunca esquece", category: "Folclore", src: "", poster: "" },
  { id: 5, title: "Ninguém acreditou nela", category: "Mistério", src: "", poster: "" },
  { id: 6, title: "Voltar não era a opção certa", category: "Viagem no tempo", src: "", poster: "" },
];

// Prints reais de desempenho (YouTube Studio) — substitua pelos seus próprios assim que tiver.
export const formatProof = {
  wideScreen: { src: "/media/metrics/youtube-28-dias.webp", alt: "Painel do YouTube Studio mostrando 11,9 milhões de visualizações nos últimos 28 dias" },
  tallScreen: { src: "/media/metrics/youtube-tempo-real.webp", alt: "Painel em tempo real do YouTube com 1,5 milhão de visualizações em 48 horas" },
  stats: [
    { value: 11.9, decimals: 1, suffix: "mi", label: "visualizações em 28 dias" },
    { value: 1.5, decimals: 1, suffix: "mi", label: "visualizações em 48 horas" },
    { value: 2.2, decimals: 1, suffix: "mil", prefix: "+", label: "inscritos novos no mês" },
  ],
  // Carrossel de capas reais com as visualizações que cada vídeo teve.
  polaroids: [
    { image: "/media/metrics/capa-peixe.webp", views: "1,6 milhão", unit: "de views", onde: "no Instagram, postado há 9 dias", rotate: -2.2, tape: -4 },
    { image: "/media/metrics/capa-mosquito.webp", views: "401.760", unit: "views", onde: "no YouTube, postado há 8 dias", rotate: 1.8, tape: 3 },
    { image: "/media/metrics/capa-gato.webp", views: "331.549", unit: "views", onde: "no YouTube, postado há 8 dias", rotate: -1.2, tape: -2 },
    { image: "/media/metrics/capa-piramides.webp", views: "250.059", unit: "views", onde: "no YouTube, postado há 9 dias", rotate: 2.4, tape: -5 },
    { image: "/media/metrics/capa-cachorro.webp", views: "194.061", unit: "views em 22 horas", onde: "no YouTube, postado há 7 dias", rotate: -1.8, tape: 4 },
  ],
  disclaimer:
    "Prints de um canal de curiosidades animadas do mesmo criador, não de vídeos do acervo stickman. Resultados variam conforme constância e aplicação.",
};

export const bonus = {
  title: "Aprenda a criar seus vídeos do zero com IA.",
  description: "Da ideia ao vídeo postado, sem saber desenhar.",
  value: "97,00",
  modules: [
    "Ideia e roteiro com IA",
    "Personagens e cenários stickman",
    "Narração com voz de IA em português",
    "Animação 2D",
    "Ganchos e séries que viciam",
    "Edição, postagem e crescimento",
  ],
};

// Mural de comentários — ilustra o tipo de engajamento comum em séries com gancho.
// Claramente identificado como exemplo ilustrativo na página (não são depoimentos reais).
export const illustrativeComments = [
  { user: "@ju.reads", letter: "J", color: "#7C5CFF", text: "PARTE 2 POR FAVOR 😭", likes: "18,2K" },
  { user: "@rafa_m", letter: "R", color: "#0EA5E9", text: "não pode parar justo aí", likes: "9.410" },
  { user: "@bia.lima", letter: "B", color: "#F59E0B", text: "segui só pra ver o final", likes: "7.022" },
  { user: "@th.oliveira", letter: "T", color: "#10B981", text: "quem mais tá esperando a parte 3?", likes: "12,8K" },
  { user: "@dudxx", letter: "D", color: "#EF4444", text: "fiquei nervoso de verdade kkkk", likes: "3.118" },
  { user: "@mari.s", letter: "M", color: "#EC4899", text: "ele vai voltar pra buscar o cachorro né??", likes: "5.640" },
  { user: "@leo.pz", letter: "L", color: "#6366F1", text: "assisti 3 vezes seguidas", likes: "2.901" },
  { user: "@carol_", letter: "C", color: "#14B8A6", text: "essa série tá melhor que muito filme", likes: "6.377" },
  { user: "@gui.rocha", letter: "G", color: "#F97316", text: "ativei o sininho, posta logo", likes: "4.210" },
  { user: "@nanda", letter: "N", color: "#8B5CF6", text: "como alguém consegue criar isso??", likes: "8.954" },
];

export const audienceFit = {
  goodFor: [
    "Quer postar todo dia sem passar horas produzindo",
    "Quer um perfil anônimo, sem mostrar o rosto",
    "Está começando e quer resultado rápido com conteúdo pronto",
    "Quer, depois, aprender a criar seus próprios vídeos",
  ],
  notGoodFor: [
    "Procura dinheiro fácil sem colocar nada em prática",
    "Não vai postar com constância",
    "Prefere pagar caro para produzir tudo sozinho",
  ],
};

export const faq = [
  {
    q: "Preciso editar os vídeos antes de postar?",
    a: "Não. Os vídeos já vêm prontos, no formato vertical, com narração e legendas. É baixar e postar.",
  },
  {
    q: "Como os vídeos são organizados?",
    a: "Por tema e por série — apocalipse, sobrevivência, terror, drama e mais —, para você encontrar rápido o que quer postar.",
  },
  {
    q: "O que é o bônus?",
    a: "Um curso completo que ensina a criar suas próprias histórias stickman do zero com IA: roteiro, personagens, narração, animação e postagem. Ideal para quando quiser ter conteúdo 100% autoral.",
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
    q: "Preciso saber edição ou design?",
    a: "Não. O acervo já vem pronto para postar. O bônus de criação com IA é opcional, para quem quiser produzir conteúdo autoral depois.",
  },
  {
    q: "Vocês garantem monetização ou resultado financeiro?",
    a: "Não. Não prometemos aprovação em programas de monetização nem resultado financeiro garantido — isso depende das regras de cada plataforma e da sua constância ao postar.",
  },
];

export const legal = {
  cnpjDisclaimer:
    "Os resultados variam de pessoa para pessoa e dependem da aplicação do método. Este site não é afiliado ao TikTok, Instagram, YouTube ou Meta.",
  termsUrl: "/termos",
  privacyUrl: "/privacidade",
  year: new Date().getFullYear(),
};
