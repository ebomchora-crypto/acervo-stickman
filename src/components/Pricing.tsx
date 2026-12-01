import { lazy, Suspense, useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { plans } from "../config/offer";
import CheckoutButton from "./CheckoutButton";
import Reveal from "./Reveal";
import { appendUtmsToUrl, trackCheckoutClick } from "../lib/tracking";

// Carregado sob demanda: o modal só é necessário depois de um clique, então
// mantê-lo fora do bundle inicial reduz o JS crítico da primeira pintura.
const UpgradeModal = lazy(() => import("./UpgradeModal"));

export default function Pricing() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTouched, setModalTouched] = useState(false);
  const basico = plans.find((p) => p.id === "basico")!;

  return (
    <section id="planos" className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-5xl">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-400">
            Oferta de lançamento
          </span>
          <h2 className="mx-auto mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Escolha seu plano.
          </h2>
          <p className="mt-3 text-bone-300">Os dois com acesso imediato após a confirmação do pagamento.</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.1}>
              <div
                className={`relative h-full rounded-3xl border p-7 sm:p-8 ${
                  plan.highlighted
                    ? "border-ember-500/50 bg-gradient-to-b from-ember-500/10 to-ink-900 shadow-glow"
                    : "border-white/10 bg-ink-850"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-7 rounded-full bg-ember-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-950">
                    {plan.badge}
                  </span>
                )}

                <h3 className="font-display text-xl font-bold text-bone-100">{plan.name}</h3>
                <p className="mt-1 text-sm text-bone-300">{plan.description}</p>

                <div className="mt-5 flex items-baseline gap-2">
                  {plan.priceFrom && (
                    <span className="text-sm text-bone-500 line-through">De R$ {plan.priceFrom}</span>
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-base font-semibold text-bone-300">R$</span>
                  <span className="font-display text-5xl font-extrabold text-bone-100">{plan.price}</span>
                  <span className="font-display text-xl font-semibold text-bone-300">,{plan.priceCents}</span>
                </div>
                <p className="mt-1 text-xs text-bone-400">
                  {plan.installment ?? "Pagamento único · sem mensalidade"}
                </p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-bone-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <CheckoutButton
                    href={plan.checkoutUrl}
                    planId={plan.id}
                    className="w-full"
                    variant={plan.highlighted ? "primary" : "ghost"}
                    onBeforeNavigate={
                      plan.id === basico.id
                        ? () => {
                            setModalTouched(true);
                            setModalOpen(true);
                            return false;
                          }
                        : undefined
                    }
                  >
                    {plan.ctaLabel}
                  </CheckoutButton>
                </div>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-bone-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Compra 100% segura
                </div>
              </div>
            </Reveal>
          ))}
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
