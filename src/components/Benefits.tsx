import { Clock, Eye, Layers, Shuffle } from "lucide-react";
import { benefits } from "../config/offer";
import Reveal from "./Reveal";

const iconMap = { clock: Clock, layers: Layers, "eye-off": Eye, shuffle: Shuffle };

export default function Benefits() {
  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-400">
            Por que o formato funciona
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Tudo o que você precisava pra postar sem travar.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => {
            const Icon = iconMap[b.icon as keyof typeof iconMap];
            return (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/8 bg-ink-850 p-6 shadow-card transition-colors hover:border-ember-500/30">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-ember-500/10">
                    <Icon className="h-5 w-5 text-ember-400" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-bone-100">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-300">{b.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
