# Acervo Stickman — Página de vendas

Landing page de alta conversão para o Acervo Stickman (vídeos animados stickman prontos para
redes sociais). React + TypeScript + Vite + Tailwind CSS, pronta para deploy na Vercel.

Os links de checkout (`plans` e `upsell` em `src/config/offer.ts`) já apontam para os links reais
da Cakto. Troque-os se os valores ou produtos mudarem.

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
- `upsell` — textos e diferença de preço do pop-up de upgrade (modal ao clicar no Básico).
- `guarantee`, `benefits`, `howItWorks`, `catalog`, `demoVideos`, `bonus`,
  `illustrativeComments`, `audienceFit`, `faq`, `legal`.

Nenhum outro arquivo precisa ser tocado para atualizar textos, preços ou links.

### Conectando o checkout

`plans[].checkoutUrl` e `upsell.checkoutUrl` já estão configurados com os links reais da Cakto.
Para trocar por outro checkout, edite esses campos — enquanto um link apontar para
`checkout.exemplo.com`, o botão mostra um aviso ao ser clicado em vez de navegar (proposital, para
não vender com link quebrado).

Os parâmetros UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`,
`utm_id`, `fbclid`, `gclid`) são capturados automaticamente da URL de entrada e anexados a
qualquer link de checkout clicado, mesmo depois de navegação interna.

### Vídeos de demonstração

Em `demoVideos`, preencha `src` (URL do arquivo de vídeo 9:16) e `poster` (thumbnail) de cada
item. Enquanto `src` estiver vazio, o card mostra um placeholder identificado.

### Métricas e prova social

As seções "Potencial do formato" e "Prova social" **não exibem nenhum número inventado**. Elas
trazem placeholders claramente identificados — substitua pelos prints e depoimentos reais e
autorizados assim que estiverem disponíveis.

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
