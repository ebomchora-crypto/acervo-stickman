import { CheckCircle2, Gift } from "lucide-react";
import { bonus } from "../config/offer";
import Reveal from "./Reveal";

export default function Bonus() {
  return (
    <section id="bonus" className="border-y border-white/5 bg-ink-900 py-14 sm:py-20">
      <div className="container-px mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-3.5 py-1.5">
              <Gift className="h-3.5 w-3.5 text-ember-400" />
              <span className="text-xs font-semibold uppercase tracking-wide text-ember-400">
                Bônus exclusivo
              </span>
            </div>
            <h2 className="mt-4 text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
              {bonus.title}
            </h2>
            <p className="mt-3 max-w-md text-bone-300">{bonus.description}</p>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm text-bone-400 line-through">R$ {bonus.value}</span>
              <span className="rounded-full bg-signal-500/15 px-3 py-1 text-sm font-bold text-signal-400">
                Grátis no plano Completo
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-white/8 bg-ink-850 p-6 shadow-card sm:p-8">
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-bone-400">
                O que você aprende
              </p>
              <ul className="space-y-3.5">
                {bonus.modules.map((m, i) => (
                  <li key={m} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs font-bold text-bone-300">
                      {i + 1}
                    </span>
                    <span className="flex items-center gap-2 text-sm text-bone-200">
                      <CheckCircle2 className="hidden h-4 w-4 shrink-0 text-signal-500 sm:block" />
                      {m}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
