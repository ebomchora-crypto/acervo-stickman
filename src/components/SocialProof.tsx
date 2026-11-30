import { Heart, ImagePlus } from "lucide-react";
import { illustrativeComments } from "../config/offer";
import Reveal from "./Reveal";

export default function SocialProof() {
  const loopedComments = [...illustrativeComments, ...illustrativeComments];

  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-400">
            Prova social
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Avaliações e prints reais de clientes.
          </h2>
          <p className="mt-3 max-w-xl text-bone-300">
            Este espaço é reservado para depoimentos verdadeiros e prints de resultados autorizados por
            clientes. Assim que forem enviados, substitua o bloco abaixo.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 bg-ink-850/50 p-10 text-center">
            <ImagePlus className="h-7 w-7 text-bone-400" />
            <p className="max-w-sm text-sm text-bone-400">
              Nenhuma avaliação real foi cadastrada ainda. Adicione prints e feedbacks autorizados de
              clientes aqui.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.16} className="mt-10">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-bone-400">
            Exemplo ilustrativo do tipo de reação que séries com gancho costumam gerar
          </p>
          <div className="group relative overflow-hidden">
            <div className="animate-marquee flex w-max gap-3 group-hover:[animation-play-state:paused]">
              {loopedComments.map((c, i) => (
                <div
                  key={`${c.name}-${i}`}
                  className="flex w-64 shrink-0 items-start gap-3 rounded-xl border border-white/8 bg-ink-850 p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ember-400 to-ember-700 text-xs font-bold text-ink-950">
                    {c.name[1].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-bone-400">{c.name}</p>
                    <p className="text-sm text-bone-100">{c.text}</p>
                  </div>
                  <Heart className="ml-auto h-3.5 w-3.5 shrink-0 text-ember-500/70" fill="currentColor" />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink-950 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink-950 to-transparent" />
          </div>
          <p className="mt-3 text-center text-[11px] text-bone-500">
            Ilustração do tipo de comentário comum em séries com gancho — não são depoimentos reais sobre o
            produto.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
