import { CreditCard, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { heroStats, plans } from "../config/offer";
import CheckoutButton from "./CheckoutButton";
import PhoneMock from "./PhoneMock";

const iconMap = { zap: Zap, shield: ShieldCheck, "credit-card": CreditCard };

export default function Hero() {
  const mainPlan = plans.find((p) => p.highlighted) ?? plans[0];

  return (
    <section id="top" className="relative overflow-hidden bg-ink-950 pb-16 pt-10 sm:pb-24 sm:pt-14">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.15]" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-ember-600/20 blur-[120px]" />

      <div className="container-px relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-3.5 py-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-ember-400" />
            <span className="text-xs font-semibold uppercase tracking-wide text-ember-400">
              Oportunidade exclusiva
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-balance font-display text-4xl font-bold leading-[1.08] text-bone-100 sm:text-5xl lg:text-[3.1rem]"
          >
            Milhares de vídeos animados prontos pra{" "}
            <span className="relative text-ember-400">
              viralizar
              <svg
                viewBox="0 0 200 10"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-ember-500/70"
                preserveAspectRatio="none"
              >
                <path d="M2 7 Q 100 -2 198 7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-5 max-w-lg text-balance text-lg text-bone-300"
          >
            Histórias completas, com narração e legendas prontas.{" "}
            <strong className="font-semibold text-bone-100">
              Sem desenhar, sem editar e sem precisar aparecer.
            </strong>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8"
          >
            <CheckoutButton href={mainPlan.checkoutUrl} planId={mainPlan.id} className="w-full sm:w-auto">
              Quero o acervo completo
            </CheckoutButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.32 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/5 pt-6"
          >
            {heroStats.map((s) => {
              const Icon = iconMap[s.icon as keyof typeof iconMap];
              return (
                <div key={s.label} className="flex items-center gap-2 text-sm text-bone-300">
                  <Icon className="h-4 w-4 text-signal-500" />
                  {s.label}
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <PhoneMock />
        </motion.div>
      </div>
    </section>
  );
}
