import { TrendingUp } from "lucide-react";
import { formatProof } from "../config/offer";
import Reveal from "./Reveal";

export default function FormatPotential() {
  return (
    <section className="border-y border-white/5 bg-ink-900 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-400">
            O potencial do formato
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Vídeo curto animado é um dos formatos que mais crescem nas redes.
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {formatProof.studioScreens.map((s, i) => (
            <Reveal key={s.src} delay={i * 0.08}>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-850">
                <img src={s.src} alt={s.label} className="w-full object-cover" loading="lazy" />
                <p className="border-t border-white/8 px-4 py-2.5 text-xs font-medium text-bone-400">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {formatProof.posts.map((p, i) => (
            <Reveal key={p.image} delay={0.1 + i * 0.05}>
              <div className="group relative aspect-[9/16] overflow-hidden rounded-xl border border-white/10">
                <img
                  src={p.image}
                  alt={`${p.views} ${p.context}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute inset-x-2 bottom-2">
                  <p className="font-display text-base font-extrabold leading-none text-bone-100">
                    {p.views}
                  </p>
                  <p className="mt-1 text-[10px] leading-tight text-bone-300">{p.context}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/8 bg-ink-850/50 p-4 text-sm text-bone-400">
            <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-signal-500" />
            {formatProof.disclaimer}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
