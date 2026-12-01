import { lazy, Suspense, useState } from "react";
import { Check, ShieldCheck, X } from "lucide-react";
import { plans } from "../config/offer";
import CheckoutButton from "./CheckoutButton";
import CircledPrice from "./CircledPrice";
import Reveal from "./Reveal";
import Stickman from "./Stickman";
import { appendUtmsToUrl, trackCheckoutClick } from "../lib/tracking";

// Carregado sob demanda: o modal só é necessário depois de um clique, então
// mantê-lo fora do bundle inicial reduz o JS crítico da primeira pintura.
const UpgradeModal = lazy(() => import("./UpgradeModal"));

export default function Pricing() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTouched, setModalTouched] = useState(false);
  const basico = plans.find((p) => p.id === "basico")!;
  const completo = plans.find((p) => p.id === "completo")!;

  return (
    <section id="planos" className="bg-ink-950 py-16 sm:py-24">
      <div className="container-px mx-auto max-w-5xl">
        <Reveal className="mx-auto mb-12 max-w-xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-500">
            Oferta de lançamento
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Escolha seu plano.
          </h2>
          <p className="mt-3 text-bone-400">Os dois com acesso imediato.</p>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 sm:grid-cols-2">
          {/* -------- Básico -------- */}
          <Reveal>
            <div className="rounded-[32px] border border-ink-600 bg-ink-850 p-3.5">
              <div className="rounded-[22px] bg-ink-950 p-5 pb-6 sm:p-7 sm:pb-8">
                <span className="inline-block rounded-full border border-ink-600 bg-ink-850 px-3 py-1.5 text-[12.5px] font-bold uppercase tracking-widest text-bone-400">
                  {basico.name}
                </span>
                <h3 className="mt-3 font-display text-[22px] sm:mt-4 sm:text-[26px] font-bold tracking-tight text-bone-100">
                  {basico.description}
                </h3>
              </div>
              <div className="px-1.5 pb-1.5 pt-5 sm:px-3 sm:pt-7">
                <ul className="space-y-2.5 sm:space-y-3.5">
                  {basico.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-bone-200 sm:text-base">
                      <Check className="h-5 w-5 shrink-0 text-ember-500" />
                      {f}
                    </li>
                  ))}
                  {basico.offFeatures?.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-bone-500 sm:text-base">
                      <X className="h-5 w-5 shrink-0 text-bone-500/70" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mb-1.5 flex items-end justify-between gap-4 border-t border-dashed border-ink-600 py-6">
                  <div>
                    <span className="invisible text-sm">-</span>
                    <div className="mt-1.5 flex items-baseline font-display font-extrabold leading-none tracking-tight text-bone-100">
                      <span className="mr-1 mt-1 text-xl text-bone-300">R$</span>
                      <span className="text-[56px] sm:text-[64px]">{basico.price}</span>
                      <span className="mt-1.5 text-2xl text-bone-300">,{basico.priceCents}</span>
                    </div>
                  </div>
                </div>
                <p className="mb-6 text-sm text-bone-400">Pagamento único · sem mensalidade</p>

                <CheckoutButton
                  href={basico.checkoutUrl}
                  planId={basico.id}
                  className="w-full !justify-between"
                  variant="ghost"
                  onBeforeNavigate={() => {
                    setModalTouched(true);
                    setModalOpen(true);
                    return false;
                  }}
                >
                  {basico.ctaLabel}
                </CheckoutButton>
                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-bone-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Compra 100% segura
                </div>
              </div>
            </div>
          </Reveal>

          {/* -------- Completo -------- */}
          <Reveal delay={0.12}>
            <div className="relative rounded-[32px] bg-ink-850 p-3.5">
              <span
                aria-hidden="true"
                className="conic-ring pointer-events-none absolute -inset-[1.5px] rounded-[33.5px] p-[1.5px]"
                style={{
                  background:
                    "conic-gradient(from var(--ang,0deg), #292725, #FF4A1C, #292725 40%, #292725)",
                  WebkitMask:
                    "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
              <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-ember-500 px-4 py-1.5 text-[12.5px] font-bold uppercase tracking-widest text-white shadow-[0_8px_20px_-8px_rgba(255,74,28,0.7)]">
                {completo.badge}
              </span>

              <div className="relative overflow-hidden rounded-[22px] bg-ink-700 p-5 pb-6 sm:p-7 sm:pb-8 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
                  Completo · acesso imediato
                </span>
                <h3 className="mt-4 font-display text-[28px] font-bold tracking-tight">
                  {completo.name}
                </h3>
                <p className="text-[15.5px] text-white/60">{completo.description}</p>
                <svg
                  aria-hidden="true"
                  viewBox="-30 -70 60 112"
                  width="58"
                  height="96"
                  className="pointer-events-none absolute bottom-[-6px] right-[22px] opacity-95 max-sm:hidden"
                >
                  <Stickman cls="walk" />
                </svg>
              </div>

              <div className="px-1.5 pb-1.5 pt-5 sm:px-3 sm:pt-7">
                <ul className="space-y-2.5 sm:space-y-3.5">
                  {completo.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-bone-200 sm:text-base">
                      <Check className="h-5 w-5 shrink-0 text-ember-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mb-1.5 flex items-end justify-between gap-4 border-t border-dashed border-ink-600 py-6">
                  <div>
                    {completo.priceFrom && (
                      <span className="relative inline-block text-sm text-bone-400 after:absolute after:left-[-3px] after:right-[-3px] after:top-1/2 after:h-[2px] after:bg-ember-500">
                        De R$ {completo.priceFrom}
                      </span>
                    )}
                    <CircledPrice rs="R$" n={completo.price} c={completo.priceCents} />
                  </div>
                </div>
                <p className="mb-6 text-sm text-bone-400">{completo.installment}</p>

                <CheckoutButton href={completo.checkoutUrl} planId={completo.id} className="w-full !justify-between">
                  {completo.ctaLabel}
                </CheckoutButton>
                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-bone-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Compra 100% segura
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {modalTouched && (
        <Suspense fallback={null}>
          <UpgradeModal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            onKeepBasic={() => {
              setModalOpen(false);
              trackCheckoutClick(basico.id);
              window.location.href = appendUtmsToUrl(basico.checkoutUrl);
            }}
          />
        </Suspense>
      )}
    </section>
  );
}
