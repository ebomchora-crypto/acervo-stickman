import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { plans, upsell } from "../config/offer";
import { appendUtmsToUrl, trackCheckoutClick } from "../lib/tracking";

type Props = {
  open: boolean;
  onClose: () => void;
  onKeepBasic: () => void;
};

export default function UpgradeModal({ open, onClose, onKeepBasic }: Props) {
  const completo = plans.find((p) => p.id === "completo")!;
  const basico = plans.find((p) => p.id === "basico")!;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="upgrade-modal-title"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 p-6 shadow-2xl sm:rounded-3xl sm:p-7"
          >
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-bone-300 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5 text-ember-400" />
              <span className="text-[11px] font-semibold uppercase tracking-wide text-ember-400">
                Espera só um segundo
              </span>
            </div>

            <h3 id="upgrade-modal-title" className="mt-4 text-balance font-display text-2xl font-bold text-bone-100">
              {upsell.headline}
            </h3>

            <div className="mt-5 rounded-2xl border border-ember-500/20 bg-ink-850 p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-sm font-semibold text-bone-100">
                  Básico → Completo
                </span>
                <span className="font-display text-lg font-bold text-ember-400">
                  +R$ {upsell.priceDiff},{upsell.priceDiffCents}
                </span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {upsell.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-bone-200">
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal-500" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={appendUtmsToUrl(completo.checkoutUrl)}
                onClick={() => trackCheckoutClick("completo-upsell")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember-500 px-6 py-4 text-sm font-semibold text-ink-950 shadow-glow transition-colors hover:bg-ember-400"
              >
                {upsell.acceptLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={onKeepBasic}
                className="w-full rounded-full border border-white/10 px-6 py-3.5 text-sm font-medium text-bone-300 transition-colors hover:bg-white/5"
              >
                {upsell.declineLabel}
              </button>
            </div>

            <p className="mt-4 text-center text-[11px] text-bone-500">
              Sua escolha original ({basico.name.toLowerCase()}) continua disponível — nada é obrigatório.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
