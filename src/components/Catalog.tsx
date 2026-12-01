import {
  CalendarCheck,
  Compass,
  FileText,
  Image,
  Lightbulb,
  Palette,
  Sparkles,
  Table,
  Type,
  Wallet,
} from "lucide-react";
import { catalog } from "../config/offer";
import Reveal from "./Reveal";

const iconMap = {
  compass: Compass,
  lightbulb: Lightbulb,
  "file-text": FileText,
  type: Type,
  image: Image,
  sparkles: Sparkles,
  table: Table,
  wallet: Wallet,
  palette: Palette,
  "calendar-check": CalendarCheck,
};

export default function Catalog() {
  return (
    <section id="acervo" className="bg-ink-950 py-14 sm:py-20">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-500">
            O que tem no sistema
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            10 módulos, do nicho à publicação.
          </h2>
          <p className="mt-3 max-w-xl text-bone-400">
            Tudo o que você precisa pra montar e manter um canal anônimo, em qualquer nicho.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-5">
          {catalog.map((c, i) => {
            const Icon = iconMap[c.icon as keyof typeof iconMap];
            return (
              <Reveal key={c.id} delay={(i % 5) * 0.06}>
                <article className="group relative h-full overflow-hidden rounded-[18px] border border-ink-600 bg-ink-850 p-4 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card sm:rounded-[22px] sm:p-6">
                  <div className="relative z-10">
                    <div className="mb-3 flex items-center justify-between sm:mb-5">
                      <span className="font-display text-xs font-bold text-bone-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-950 text-bone-100 transition-colors duration-500 group-hover:bg-ember-500 group-hover:text-white sm:h-11 sm:w-11">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.8} />
                      </div>
                    </div>
                    <h3 className="font-display text-sm font-bold leading-tight tracking-tight text-bone-100 sm:text-lg">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 hidden text-sm text-bone-400 sm:block">{c.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
