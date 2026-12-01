import { Ghost, Heart, Layers, Palmtree, Plus, Skull } from "lucide-react";
import { catalog } from "../config/offer";
import Reveal from "./Reveal";

const iconMap = { skull: Skull, "palm-tree": Palmtree, ghost: Ghost, heart: Heart, layers: Layers, plus: Plus };

export default function Catalog() {
  return (
    <section id="acervo" className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-500">
            O que tem no acervo
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            +5.000 vídeos, organizados por tema.
          </h2>
          <p className="mt-3 max-w-xl text-bone-400">
            Ache rápido a história certa para o seu perfil.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map((c, i) => {
            const Icon = iconMap[c.icon as keyof typeof iconMap];
            return (
              <Reveal key={c.id} delay={(i % 3) * 0.08}>
                <article className="group relative overflow-hidden rounded-[22px] border border-ink-600 bg-ink-850 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
                  <div className="relative z-10">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="text-[12.5px] font-bold uppercase tracking-widest text-bone-400">
                        Categoria
                      </span>
                      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-ink-950 text-bone-100 transition-colors duration-500 group-hover:bg-ember-500 group-hover:text-white">
                        <Icon className="h-[26px] w-[26px]" strokeWidth={1.8} />
                      </div>
                    </div>
                    <h3 className="font-display text-[22px] font-bold tracking-tight text-bone-100">
                      {c.title}
                    </h3>
                    <p className="mt-2.5 text-base text-bone-400">{c.description}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[34px] -right-1.5 font-display text-[150px] font-extrabold leading-none tracking-tighter text-ink-950 transition-all duration-500 group-hover:-translate-y-2 group-hover:text-ember-500/15"
                  >
                    0{i + 1}
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
