import { Info, Star } from "lucide-react";
import { niches, systemNumbers } from "../config/offer";
import { useCountUp } from "../hooks/useCountUp";
import Reveal from "./Reveal";

function StatCard({ stat, delay }: { stat: (typeof systemNumbers.stats)[number]; delay: number }) {
  const { ref, formatted } = useCountUp(stat.value, stat.decimals);
  return (
    <Reveal delay={delay}>
      <div className="h-full rounded-[22px] border border-ink-600 bg-ink-850 p-6 text-center sm:text-left">
        <b className="block font-display text-[40px] font-extrabold leading-none tracking-tight text-bone-100">
          <span ref={ref}>{formatted}</span>
        </b>
        <span className="text-[15px] font-semibold text-ember-500">{stat.suffix}</span>
        <p className="mt-1 text-sm text-bone-400">{stat.label}</p>
      </div>
    </Reveal>
  );
}

export default function FormatPotential() {
  const loop = [...niches, ...niches];

  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-500">
            O que vem pronto
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Um sistema inteiro, <em className="not-italic text-ember-500">não só ideias soltas</em>.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {systemNumbers.stats.map((s, i) => (
            <StatCard key={s.label} stat={s} delay={i * 0.06} />
          ))}
        </div>

        <Reveal delay={0.2} className="group relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-marquee gap-3 py-2 group-hover:[animation-play-state:paused]" style={{ animationDuration: "32s" }}>
            {loop.map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-ink-600 bg-ink-850 px-4 py-2 text-sm font-medium text-bone-200"
              >
                <Star className="h-3.5 w-3.5 text-ember-500" fill="currentColor" />
                {t}
              </span>
            ))}
          </div>
        </Reveal>
        <p className="mt-3 text-center text-sm text-bone-400">
          Uma amostra dos nichos disponíveis no sistema — a lista completa tem 50.
        </p>

        <Reveal delay={0.25}>
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-ink-600 bg-ink-850/50 p-4 text-sm text-bone-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-signal-500" />
            {systemNumbers.disclaimer}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
