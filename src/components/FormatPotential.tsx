import { TrendingUp } from "lucide-react";
import { formatProof } from "../config/offer";
import { useCountUp } from "../hooks/useCountUp";
import Reveal from "./Reveal";

function StatCard({ stat, delay }: { stat: (typeof formatProof.stats)[number]; delay: number }) {
  const { ref, formatted } = useCountUp(stat.value, stat.decimals);
  return (
    <Reveal delay={delay}>
      <div className="rounded-[22px] border border-ink-600 bg-ink-850 p-6">
        <b className="block font-display text-[40px] font-extrabold leading-none tracking-tight text-bone-100">
          {stat.prefix}
          <span ref={ref}>{formatted}</span> {stat.suffix}
        </b>
        <span className="text-[15px] text-bone-400">{stat.label}</span>
      </div>
    </Reveal>
  );
}

export default function FormatPotential() {
  const loop = [...formatProof.polaroids, ...formatProof.polaroids, ...formatProof.polaroids, ...formatProof.polaroids];

  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-500">
            O potencial do formato
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Vídeos curtos animados alcançam <em className="text-ember-500">milhões</em>.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-5 sm:grid-cols-[1fr_260px]">
          <div className="grid grid-cols-1 gap-5">
            <Reveal className="overflow-hidden rounded-[22px] border border-ink-600 bg-ink-850">
              <div className="flex items-center gap-1.5 bg-ink-800 px-4 py-3">
                <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <i className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                <span className="ml-2.5 text-[12.5px] text-bone-400">
                  YouTube Studio · últimos 28 dias
                </span>
              </div>
              <img src={formatProof.wideScreen.src} alt={formatProof.wideScreen.alt} loading="lazy" className="block w-full" />
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {formatProof.stats.map((s, i) => (
                <StatCard key={s.label} stat={s} delay={0.1 + i * 0.1} />
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="mx-auto overflow-hidden rounded-[30px] border-8 border-ink-950 sm:mx-0 sm:rotate-2">
            <img
              src={formatProof.tallScreen.src}
              alt={formatProof.tallScreen.alt}
              loading="lazy"
              className="block w-full max-w-[260px]"
            />
          </Reveal>
        </div>

        <Reveal className="group relative mt-14 -mx-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] sm:mx-0">
          <div className="flex w-max animate-marquee gap-6 py-5 group-hover:[animation-play-state:paused]" style={{ animationDuration: "60s" }}>
            {loop.map((p, i) => (
              <figure
                key={`${p.image}-${i}`}
                className="w-[200px] shrink-0 bg-[#fbf6ec] p-[7px] pb-3 text-[#221b14] shadow-[0_1px_0_#221b1414,0_16px_22px_-16px_#462d1499]"
                style={{ transform: `rotate(${p.rotate}deg)` }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 h-[23px] w-[74px] -translate-x-1/2 -translate-y-1/2 bg-[#e8d6a0cc]"
                  style={{ transform: `translateX(-50%) rotate(${p.tape}deg)` }}
                />
                <img
                  src={p.image}
                  alt={`Capa — ${p.views} ${p.unit}, ${p.onde}`}
                  loading="lazy"
                  className="block aspect-[9/16] w-full object-cover"
                />
                <figcaption className="pt-2">
                  <p className="flex items-baseline gap-1.5 leading-none">
                    <strong className="font-display text-[26px] font-black tracking-tight">{p.views}</strong>
                    <span className="font-hand text-[20px] font-semibold">{p.unit}</span>
                  </p>
                  <p className="mt-1.5 font-hand text-[18px] font-semibold leading-tight text-[#5b4d3e]">
                    {p.onde}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-ink-600 bg-ink-850/50 p-4 text-sm text-bone-400">
            <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-signal-500" />
            {formatProof.disclaimer}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
