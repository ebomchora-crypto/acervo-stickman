import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faq } from "../config/offer";
import Reveal from "./Reveal";

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="border-b border-white/8 py-1">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="font-display text-base font-semibold text-bone-100">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-bone-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className="grid overflow-hidden transition-all duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="pb-4 pr-8 text-sm leading-relaxed text-bone-300">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <section id="duvidas" className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-400">
            Dúvidas frequentes
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Ficou alguma pergunta?
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          {faq.map((item, i) => (
            <FaqItem key={item.q} q={item.q} a={item.a} defaultOpen={i === 0} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
