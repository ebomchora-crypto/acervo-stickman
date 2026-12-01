import { useEffect, useRef } from "react";
import { Check, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { upsell } from "../config/offer";
import CircledPrice from "./CircledPrice";
import { appendUtmsToUrl, trackCheckoutClick } from "../lib/tracking";

type Props = {
  open: boolean;
  onClose: () => void;
  onKeepBasic: () => void;
};

export default function UpgradeModal({ open, onClose, onKeepBasic }: Props) {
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
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/72 backdrop-blur-sm sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="upgrade-modal-title"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.3, 1.4, 0.5, 1] }}
            className="relative max-h-[calc(100vh-32px)] w-full max-w-[440px] overflow-y-auto rounded-t-[28px] border border-ink-600 bg-ink-850 p-6 text-center shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,74,28,0.25)] sm:rounded-[28px] sm:p-[34px_26px_22px]"
          >
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-3.5 top-3.5 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-ink-600 text-bone-400 transition-colors hover:border-bone-400 hover:text-bone-100"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-2 rounded-full bg-ember-500/15 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-widest text-ember-500">
              <Sparkles className="h-3.5 w-3.5" />
              Espera! Oferta única
            </span>

            <h3
              id="upgrade-modal-title"
              className="mt-4.5 text-balance font-display text-[30px] font-bold leading-[1.08] tracking-tight text-bone-100"
            >
              {upsell.headline}
            </h3>
            <p className="mb-5 mt-2.5 text-[15.5px] text-bone-400">{upsell.sub}</p>

            <ul className="mb-4.5 grid gap-2.5 rounded-2xl border border-ink-600 bg-ink-950 p-4.5 text-left">
              {upsell.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-[15px] text-bone-200">
                  <Check className="h-[18px] w-[18px] shrink-0 text-ember-500" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mb-5 flex flex-col items-center">
              <span className="text-sm text-bone-400">
                De <s className="opacity-60">R$ {upsell.priceFrom}</s> por
              </span>
              <CircledPrice rs="R$" n={upsell.price} c={upsell.priceCents} />
            </div>

            <a
              href={appendUtmsToUrl(upsell.checkoutUrl)}
              onClick={() => trackCheckoutClick("completo-upsell")}
              className="group relative flex w-full items-center justify-between overflow-hidden rounded-full bg-ember-500 py-2 pl-6 pr-2 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(255,74,28,0.7)] transition-transform hover:-translate-y-0.5"
            >
              {upsell.acceptLabel}
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ember-500">
                <Check className="h-4 w-4" />
              </span>
            </a>
            <button
              onClick={onKeepBasic}
              className="mt-3.5 text-sm text-bone-400 underline decoration-bone-400/40 underline-offset-[3px] transition-colors hover:text-bone-100"
            >
              {upsell.declineLabel}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
