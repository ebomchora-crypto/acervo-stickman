import { Check, X } from "lucide-react";
import { audienceFit } from "../config/offer";
import Reveal from "./Reveal";

export default function AudienceFit() {
  return (
    <section className="border-y border-white/5 bg-ink-900 py-14 sm:py-20">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <h2 className="max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Pra quem é — e pra quem não é.
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-signal-500/25 bg-signal-500/5 p-7">
              <h3 className="font-display text-lg font-semibold text-bone-100">É pra você, se…</h3>
              <ul className="mt-5 space-y-3.5">
                {audienceFit.goodFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-bone-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-white/8 bg-ink-850/60 p-7">
              <h3 className="font-display text-lg font-semibold text-bone-100">Não é pra você, se…</h3>
              <ul className="mt-5 space-y-3.5">
                {audienceFit.notGoodFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-bone-400">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-bone-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
