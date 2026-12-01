import { CreditCard, ShieldCheck, Zap } from "lucide-react";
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
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-bone-100 sm:text-5xl lg:text-[2.75rem]"
          >
            Monte seu primeiro canal{" "}
            <span className="relative inline-block whitespace-nowrap text-ember-500">
              sem aparecer
              <svg
                viewBox="0 0 300 20"
                className="pointer-events-none absolute -bottom-[0.16em] left-[-4%] h-[0.34em] w-[108%] overflow-visible"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 14C60 6 120 4 180 7s90 6 116 2"
                  stroke="currentColor"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                  className="underline-path"
                />
              </svg>
              ,
            </span>{" "}
            com acesso a um sistema completo de criação de conteúdo com inteligência artificial.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-lg text-balance text-xl text-bone-400"
          >
            Escolha entre 50 nichos, use roteiros e prompts prontos.{" "}
            <strong className="font-semibold text-bone-100">Sem gravar, sem câmera, sem travar.</strong>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8"
          >
            <CheckoutButton href={mainPlan.checkoutUrl} planId={mainPlan.id} className="w-full sm:w-auto">
              Quero o sistema completo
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
