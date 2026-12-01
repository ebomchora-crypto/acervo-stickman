# Dark Channel OS — Página de vendas

Landing page de alta conversão para o **Dark Channel OS**, sistema completo de canais anônimos
com IA (50 nichos, ideias, roteiros, títulos, thumbnails, prompts, planilha, manual de
monetização, guia de identidade visual e plano de execução de 30 dias). React + TypeScript +
Vite + Tailwind CSS, pronta para deploy na Vercel.

⚠️ Os links de checkout (`plans` e `upsell` em `src/config/offer.ts`) ainda são **placeholder**
(`checkout.exemplo.com`). Troque pelos links reais (Cakto, Kiwify, etc) antes de rodar tráfego.

## Rodando localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Editando a oferta

Tudo o que muda com frequência está centralizado em **`src/config/offer.ts`**:

- `brand` — nome do produto, suporte, logotipo.
- `plans` — os dois planos (Básico/Completo): preço, features, **`checkoutUrl`**.
- `upsell` — textos, preço e **`checkoutUrl`** do pop-up de upgrade (modal ao clicar no Básico).
- `catalog` — os 10 módulos do sistema (ícone, título, descrição).
- `systemPreview` — os 4 formatos de entrega (Notion, PDF, Canva, Planilha).
- `systemNumbers` — os números reais do que vem incluso (usados na contagem animada).
- `niches` — amostra de nichos disponíveis (marquee + nuvem de nichos).
- `guarantee`, `benefits`, `howItWorks`, `bonus`, `illustrativeComments`, `audienceFit`, `faq`,
  `legal`.

Nenhum outro arquivo precisa ser tocado para atualizar textos, preços ou links.

### Conectando o checkout

Troque `checkoutUrl` em cada plano e em `upsell` pela URL real do seu checkout. Enquanto o link
apontar para `checkout.exemplo.com`, o botão mostra um aviso ao ser clicado em vez de navegar —
isso é proposital, para não vender com link quebrado.

Os parâmetros UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`,
`utm_id`, `fbclid`, `gclid`) são capturados automaticamente da URL de entrada e anexados a
qualquer link de checkout clicado, mesmo depois de navegação interna.

### Mural de reações ("Quem já começou")

`illustrativeComments` é claramente identificado na página como exemplo ilustrativo — substitua
pelos depoimentos reais e autorizados assim que tiver.

### Mockups de "Por dentro do sistema"

A seção `SystemPreview` usa representações ilustrativas (não screenshots reais) dos 4 formatos de
entrega. Se quiser, troque por capturas de tela reais da sua área de membros/Notion.

## Rastreamento (Meta Pixel / UTMify)

Em `src/config/offer.ts`, bloco `tracking`:

```ts
export const tracking = {
  metaPixelId: "",   // cole o ID do Meta Pixel
  utmifyPixelId: "", // cole o ID da UTMify
  purchaseClickEvent: "InitiateCheckout",
};
```

Com os IDs vazios, nada é carregado. O carregamento dos scripts (`src/lib/tracking.ts`) é feito
uma única vez por sessão e os eventos de clique em checkout usam uma janela de deduplicação para
evitar disparos duplicados.

## Deploy na Vercel

1. Suba o repositório para o GitHub.
2. Importe o projeto na Vercel (framework detectado automaticamente: Vite).
3. Build command: `npm run build` · Output: `dist`.
4. Configure os links de checkout e os IDs de rastreamento antes de ativar tráfego pago.

## Estrutura

```
src/
  config/offer.ts        → toda a oferta (editável)
  lib/tracking.ts         → Meta Pixel / UTMify + preservação de UTM
  components/             → uma seção por arquivo (Hero, Pricing, UpgradeModal, Faq, ...)
  App.tsx                 → ordem das seções da página
```
