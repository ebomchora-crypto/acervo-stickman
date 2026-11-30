import { ImageOff, TrendingUp } from "lucide-react";
import Reveal from "./Reveal";

const slots = [1, 2, 3, 4];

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
          <p className="mt-3 max-w-xl text-bone-300">
            Espaço reservado para prints reais de desempenho e exemplos de vídeos publicados — substitua
            pelos materiais verificáveis do seu próprio perfil assim que estiverem disponíveis.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {slots.map((n) => (
            <Reveal key={n} delay={n * 0.05}>
              <div className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 bg-ink-850/60 p-6 text-center">
                <ImageOff className="h-7 w-7 text-bone-400" />
                <p className="text-sm font-medium text-bone-400">
                  Espaço para print real de visualizações / engajamento
                </p>
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-bone-400">
                  Placeholder — adicione a métrica real
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/8 bg-ink-850/50 p-4 text-sm text-bone-400">
            <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-signal-500" />
            Nenhum número de visualização ou resultado é exibido nesta seção até que materiais reais e
            verificáveis sejam anexados. Os resultados variam de perfil para perfil, conforme constância e
            aplicação.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
