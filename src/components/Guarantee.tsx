import { ShieldCheck } from "lucide-react";
import { guarantee } from "../config/offer";
import Reveal from "./Reveal";

export default function Guarantee() {
  return (
    <section className="border-y border-white/5 bg-ink-900 py-16 sm:py-20">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-2 border-signal-500/40 bg-signal-500/10">
            <ShieldCheck className="h-7 w-7 text-signal-400" />
            <span className="font-display text-lg font-extrabold text-signal-400">{guarantee.days}</span>
            <span className="-mt-1 text-[9px] font-bold uppercase tracking-wide text-signal-400">dias</span>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-bone-100">{guarantee.title}</h2>
            <p className="mt-2 text-bone-300">{guarantee.description}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
