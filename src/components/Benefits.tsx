import { Eye, Shuffle, Sparkle } from "lucide-react";
import { benefits } from "../config/offer";
import Reveal from "./Reveal";

const iconMap = { shuffle: Shuffle, sparkle: Sparkle, "eye-off": Eye };

export default function Benefits() {
  return (
    <section className="bg-ink-950 py-14 sm:py-20">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-500">
            O ângulo
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Qualquer nicho, o mesmo sistema.
            <br />
            Sem precisar aparecer.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {benefits.map((b, i) => {
            const Icon = iconMap[b.icon as keyof typeof iconMap];
            return (
              <Reveal key={b.title} delay={i * 0.12}>
                <div className="h-full rounded-[22px] border border-ink-600 bg-ink-850 p-5 sm:p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-ink-500 hover:shadow-card">
                  <div className="mb-4 flex h-11 w-11 sm:mb-6 sm:h-[52px] sm:w-[52px] items-center justify-center rounded-2xl bg-ember-500/15 text-ember-500">
                    <Icon className="h-[26px] w-[26px]" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display text-[22px] font-bold tracking-tight text-bone-100">
                    {b.title}
                  </h3>
                  <p className="mt-2.5 text-base text-bone-400">{b.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
