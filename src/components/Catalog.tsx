import { catalog } from "../config/offer";
import Reveal from "./Reveal";

export default function Catalog() {
  return (
    <section id="acervo" className="border-y border-white/5 bg-ink-900 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-400">
            O que tem no acervo
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Categorias pra cada tipo de público.
          </h2>
          <p className="mt-3 max-w-xl text-bone-300">
            Ache rápido a história certa pra o seu perfil — tudo organizado por tema e por série.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {catalog.map((c, i) => (
            <Reveal key={c.id} delay={(i % 4) * 0.06}>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/8">
                <div className={`absolute inset-0 bg-gradient-to-br ${c.hue} transition-transform duration-500 group-hover:scale-105`} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                <div className="absolute inset-0 bg-noise opacity-20" />
                <span className="absolute left-4 top-4 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-bone-200 backdrop-blur">
                  Categoria
                </span>
                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="font-display text-lg font-bold leading-tight text-bone-100">{c.title}</h3>
                  <p className="mt-1 text-xs text-bone-300">{c.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
