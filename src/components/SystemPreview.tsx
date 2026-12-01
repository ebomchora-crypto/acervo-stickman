import { FileText, Grid2x2, LayoutGrid, Table2 } from "lucide-react";
import { systemPreview } from "../config/offer";
import Reveal from "./Reveal";

const iconMap = { notion: LayoutGrid, pdf: FileText, canva: Grid2x2, planilha: Table2 };

export default function SystemPreview() {
  return (
    <section className="bg-ink-950 py-14 sm:py-20">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-500">
            Por dentro do sistema
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Notion, PDF, Canva e planilha — tudo já organizado.
          </h2>
          <p className="mt-3 max-w-xl text-bone-400">
            Representação ilustrativa de como cada módulo chega até você.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
          {systemPreview.map((item, i) => {
            const Icon = iconMap[item.id as keyof typeof iconMap];
            return (
              <Reveal key={item.id} delay={i * 0.08}>
                <div className="overflow-hidden rounded-[22px] border border-ink-600 bg-ink-850">
                  <div
                    className="flex items-center justify-between px-4 py-3"
                    style={{ background: `${item.accent}1a` }}
                  >
                    <span className="flex items-center gap-1.5 text-[12.5px] font-bold" style={{ color: item.accent }}>
                      <Icon className="h-3.5 w-3.5" />
                      {item.label}
                    </span>
                    <span className="flex gap-1">
                      <i className="h-2 w-2 rounded-full bg-white/15" />
                      <i className="h-2 w-2 rounded-full bg-white/15" />
                      <i className="h-2 w-2 rounded-full bg-white/15" />
                    </span>
                  </div>
                  <div className="hidden aspect-[4/3] space-y-2 p-4 sm:block">
                    <div className="h-3 w-3/4 rounded bg-white/10" />
                    <div className="h-3 w-1/2 rounded bg-white/10" />
                    <div className="mt-3 grid grid-cols-3 gap-1.5">
                      {Array.from({ length: 6 }).map((_, k) => (
                        <div
                          key={k}
                          className="aspect-square rounded-md"
                          style={{ background: `${item.accent}${k % 2 === 0 ? "33" : "1a"}` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-ink-600 p-4">
                    <h3 className="font-display text-base font-bold text-bone-100">{item.title}</h3>
                    <p className="mt-1 text-sm text-bone-400">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
