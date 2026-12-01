import { howItWorks } from "../config/offer";
import Reveal from "./Reveal";

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-ink-950 py-14 sm:py-20">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-400">
            Como funciona
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Do pagamento ao primeiro post, em quatro passos.
          </h2>
        </Reveal>

        <div className="relative mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          <div className="pointer-events-none absolute top-11 left-0 hidden h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent lg:block" />
          {howItWorks.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.1}>
              <div className="relative h-full rounded-2xl border border-white/8 bg-ink-850 p-5 sm:p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-500 font-display text-sm font-bold text-ink-950">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-bone-100">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone-300">{step.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {step.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-medium text-bone-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
