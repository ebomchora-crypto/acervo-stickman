// =============================================================================
// CONFIGURAÇÃO DA OFERTA — edite tudo aqui. Nenhum outro arquivo precisa
// ser tocado para trocar preço, textos, bônus, links de checkout ou imagens.
// =============================================================================

export const brand = {
  name: "Motionverse",
  product: "Acervo Motionverse",
  tagline: "Vídeos animados prontos para postar",
  supportEmail: "suporte@motionverse.com.br",
  supportUrl: "https://wa.me/5500000000000",
  logoLetter: "M",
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
  checkoutUrl: string;
  highlighted?: boolean;
  ctaLabel: string;
};

export const plans: Plan[] = [
  {
    id: "basico",
    name: "BÁSICO",
    description: "Para testar o formato antes de ir com tudo",
    videoCount: "300 vídeos",
    price: "17",
    priceCents: "90",
    features: [
      "300 vídeos animados prontos para baixar",
      "Formato vertical 9:16, com narração e legendas",
      "Prontos para TikTok, Reels e Shorts",
      "Organização por categoria",
      "Acesso imediato após a compra",
    ],
    // ⚠️ Link de checkout ainda não configurado — troque pela URL real.
    checkoutUrl: "https://checkout.exemplo.com/basico",
    ctaLabel: "Quero o Básico",
  },
  {
    id: "completo",
    badge: "MAIS ESCOLHIDO",
    name: "COMPLETO",
    description: "Conteúdo de sobra pra postar todos os dias do ano",
    videoCount: "+6.000 vídeos",
    priceFrom: "147,00",
    price: "37",
    priceCents: "90",
    installment: "Pagamento único · 20x mais vídeos que o Básico",
    features: [
      "+6.000 vídeos animados prontos para baixar",
      "Organizados por categoria e por série completa",
      "Formato vertical 9:16, com narração e legendas",
      "Prontos para TikTok, Reels e Shorts",
      "Bônus: curso completo de criação com IA",
      "Bônus: pacote de legendas e CTAs prontos",
      "Atualizações mensais do acervo",
    ],
    // ⚠️ Link de checkout ainda não configurado — troque pela URL real.
    checkoutUrl: "https://checkout.exemplo.com/completo",
    ctaLabel: "Quero o Completo",
    highlighted: true,
  },
];

export const upsell = {
  // Oferecido no modal quando o visitante clica no plano Básico.
  headline: "Antes de continuar: por só mais um pouco, leve tudo.",
  priceDiff: "20",
  priceDiffCents: "00",
  bullets: [
    "De 300 para +6.000 vídeos no acervo",
    "Desbloqueia todas as categorias e séries completas",
    "Curso de criação com IA incluso de bônus",
    "Pacote de legendas e CTAs prontos incluso",
  ],
  acceptLabel: "Sim, quero o Completo",
  declineLabel: "Não, continuar só com o Básico",
};

export const guarantee = {
  days: 7,
  title: "Teste por 7 dias. O risco é todo nosso.",
  description:
    "Não gostou por qualquer motivo? Peça o reembolso em até 7 dias e devolvemos 100% do valor, sem perguntas.",
};

export const heroStats = [
  { icon: "zap", label: "Acesso imediato" },
  { icon: "shield", label: `Garantia de ${guarantee.days} dias` },
  { icon: "credit-card", label: "Pix, cartão ou boleto" },
];

export const benefits = [
  {
    icon: "clock",
    title: "Economize dezenas de horas",
    description:
      "Nada de roteirizar, animar ou editar. Baixe o vídeo pronto e publique em minutos.",
  },
  {
    icon: "layers",
    title: "Conteúdo para meses de postagem",
    description:
      "Milhares de vídeos organizados por tema — material de sobra para nunca ficar sem postar.",
  },
  {
    icon: "eye-off",
    title: "Sem aparecer, sem gravar nada",
    description:
      "Perfil 100% anônimo. Ideal pra quem não quer (ou não pode) mostrar o rosto.",
  },
  {
    icon: "shuffle",
    title: "Variedade para todo tipo de público",
    description:
      "Terror, drama, curiosidades, sobrevivência e muito mais — teste formatos até achar o seu.",
  },
];

export const howItWorks = [
  {
    step: "01",
    title: "Garanta seu acesso",
    description: "O login chega no seu e-mail assim que o pagamento é aprovado.",
    tags: ["Acesso imediato", "Pix, cartão ou boleto"],
  },
  {
    step: "02",
    title: "Escolha o conteúdo",
    description: "Navegue pelo acervo organizado por categoria, série e episódio.",
    tags: ["Organizado por tema", "Séries completas"],
  },
  {
    step: "03",
    title: "Baixe e personalize (se quiser)",
    description: "Formato vertical, pronto para baixar no celular ou no computador.",
    tags: ["Formato 9:16", "Narração em PT-BR"],
  },
  {
    step: "04",
    title: "Publique nas redes",
    description: "Poste com constância e deixe o gancho da história trazer o público de volta.",
    tags: ["TikTok", "Reels", "Shorts"],
  },
];

export const catalog = [
  {
    id: "apocalipse",
    title: "Apocalipse & sobrevivência",
    description: "O fim do mundo, contado episódio por episódio.",
    hue: "from-orange-500/30 to-red-900/40",
  },
  {
    id: "terror",
    title: "Terror e mistério",
    description: "Finais de arrepiar que prendem até o último segundo.",
    hue: "from-violet-600/30 to-ink-900/60",
  },
  {
    id: "folclore",
    title: "Folclore brasileiro",
    description: "Lendas e assombrações que todo brasileiro já ouviu falar.",
    hue: "from-emerald-600/30 to-ink-900/60",
  },
  {
    id: "curiosidades",
    title: "Curiosidades",
    description: "Fatos estranhos e reais que ninguém larga no meio.",
    hue: "from-sky-500/30 to-ink-900/60",
  },
  {
    id: "emocionantes",
    title: "Histórias emocionantes",
    description: "Drama puro — o tipo de vídeo que lota a caixa de comentários.",
    hue: "from-rose-500/30 to-ink-900/60",
  },
  {
    id: "viagem-no-tempo",
    title: "Viagem no tempo",
    description: "E se você pudesse voltar e mudar tudo?",
    hue: "from-indigo-500/30 to-ink-900/60",
  },
  {
    id: "series",
    title: "Séries em episódios",
    description: "Histórias divididas em partes — o gancho que traz o público de volta.",
    hue: "from-amber-500/30 to-ink-900/60",
  },
  {
    id: "mais",
    title: "E muito mais",
    description: "Vingança, mistério, suspense e novas categorias todo mês.",
    hue: "from-fuchsia-500/30 to-ink-900/60",
  },
];

// Vídeos de demonstração — troque `poster` e `src` pelos seus arquivos conforme forem ficando prontos.
export const demoVideos = [
  {
    id: 1,
    title: "O tempo está acabando",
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

// Prints reais de desempenho (YouTube Studio) e de vídeos publicados — substitua pelos seus
// próprios assim que tiver; mantenha o aviso de que resultados variam.
export const formatProof = {
  studioScreens: [
    { src: "/media/metrics/youtube-28-dias.webp", label: "YouTube Studio · últimos 28 dias" },
    { src: "/media/metrics/youtube-tempo-real.webp", label: "YouTube Studio · tempo real" },
  ],
  posts: [
    { image: "/media/metrics/capa-gato.webp", views: "1,6 milhão", context: "de views no Instagram, postado há 9 dias" },
    { image: "/media/metrics/capa-mosquito.webp", views: "401.760", context: "views no YouTube, postado há 8 dias" },
    { image: "/media/metrics/capa-piramides.webp", views: "331.549", context: "views no YouTube, postado há 8 dias" },
    { image: "/media/metrics/capa-peixe.webp", views: "250.059", context: "views no YouTube, postado há 9 dias" },
    { image: "/media/metrics/capa-cachorro.webp", views: "194.061", context: "views em 22h no YouTube, postado há 7 dias" },
  ],
  disclaimer:
    "Prints de um canal de curiosidades animadas do mesmo criador, não de vídeos do acervo Motionverse. Resultados variam de pessoa para pessoa e dependem da constância ao postar.",
};

export const bonus = {
  title: "Aprenda a criar seus próprios vídeos com IA",
  description: "Da ideia ao vídeo publicado, sem precisar saber desenhar ou editar.",
  value: "197,00",
  modules: [
    "Ideia e roteiro com IA",
    "Personagens e cenários animados",
    "Narração com voz de IA em português",
    "Montagem e animação 2D",
    "Ganchos e séries que prendem o público",
    "Edição, postagem e crescimento do perfil",
  ],
};

// Prova social — adicione prints e avaliações reais e autorizadas aqui.
// O array abaixo é ilustrativo e está claramente identificado como exemplo na página.
export const illustrativeComments = [
  { name: "@ju.leitora", text: "PARTE 2 POR FAVOR 😭" },
  { name: "@rafa_m", text: "não pode parar bem aí!!" },
  { name: "@bia.lima", text: "segui só pra ver o final" },
  { name: "@th.oliveira", text: "alguém mais esperando a parte 3?" },
  { name: "@dudxx", text: "fiquei tenso de verdade kkkk" },
  { name: "@mari.s", text: "ele vai voltar atrás né??" },
];

export const audienceFit = {
  goodFor: [
    "Quer postar todos os dias sem passar horas produzindo",
    "Quer um perfil anônimo, sem mostrar o rosto",
    "Está começando agora e quer conteúdo pronto pra já",
    "Quer, no futuro, aprender a criar os próprios vídeos",
  ],
  notGoodFor: [
    "Busca dinheiro fácil sem aplicar nada na prática",
    "Não pretende postar com constância",
    "Prefere pagar caro para produzir tudo do zero sozinho",
  ],
};

export const faq = [
  {
    q: "Preciso editar os vídeos antes de postar?",
    a: "Não. Os vídeos já vêm prontos, em formato vertical, com narração e legendas. É baixar e publicar.",
  },
  {
    q: "Como os vídeos são organizados?",
    a: "Por categoria e por série — apocalipse, terror, sobrevivência, drama e outras —, pra você achar rápido o conteúdo certo.",
  },
  {
    q: "O que é o bônus de criação com IA?",
    a: "Um curso que ensina a criar suas próprias histórias animadas do zero: roteiro, personagens, narração, animação e postagem. Ideal para quando você quiser ter conteúdo 100% autoral.",
  },
  {
    q: "Como recebo o acesso?",
    a: "Assim que o pagamento é aprovado, você recebe por e-mail o login da área de membros. No Pix e no cartão, a liberação costuma ser imediata.",
  },
  {
    q: "Funciona em qualquer celular ou computador?",
    a: "Sim. É só acessar a área de membros pelo navegador e baixar os vídeos no formato que preferir.",
  },
  {
    q: "Quais as formas de pagamento?",
    a: "Pix, cartão de crédito (com parcelamento no cartão) ou boleto, em pagamento único — sem mensalidade.",
  },
  {
    q: "Preciso saber edição ou design?",
    a: "Não. O acervo já vem pronto para postar. O bônus de criação com IA é opcional, para quem quiser produzir conteúdo autoral depois.",
  },
  {
    q: "Vocês garantem monetização ou resultado financeiro?",
    a: "Não. Não prometemos aprovação em programas de monetização nem resultado financeiro garantido — isso depende das regras de cada plataforma e da sua constância ao postar.",
  },
  {
    q: "E se eu não gostar?",
    a: `Você tem ${guarantee.days} dias de garantia. É só pedir o reembolso dentro do prazo e o valor é devolvido integralmente.`,
  },
];

export const legal = {
  cnpjDisclaimer:
    "Os resultados de audiência e engajamento variam de pessoa para pessoa e dependem da constância ao postar. Este site não é afiliado ao TikTok, Instagram, YouTube ou Meta.",
  termsUrl: "/termos",
  privacyUrl: "/privacidade",
  year: new Date().getFullYear(),
};
