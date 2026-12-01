import { ArrowRight } from "lucide-react";
import { guarantee, plans } from "../config/offer";
import Reveal from "./Reveal";
import Stickman from "./Stickman";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink-800 py-24 pb-[150px] text-center sm:py-32 sm:pb-[170px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_40%,rgba(255,255,255,0.07),transparent_75%)] bg-[length:24px_24px] [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)]" />
      <div className="container-px relative mx-auto max-w-2xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FFB79F]">
            Sua vez
          </span>
          <h2 className="mt-3 text-balance font-display text-4xl font-bold leading-[1.1] text-white sm:text-[4.2rem]">
            Seu perfil pode começar a postar <em className="not-italic text-ember-500">hoje</em>.
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-lg text-white/60">
            A partir de R$ {plans[0].price},{plans[0].priceCents}, com {guarantee.days} dias de garantia.
          </p>
          <div className="mt-9 flex justify-center">
            <a
              href="#planos"
              className="group relative flex items-center gap-3.5 overflow-hidden rounded-full bg-ember-500 py-2 pl-7 pr-2 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(255,74,28,0.7)] transition-transform hover:-translate-y-0.5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent [animation:shine_3.6s_ease_1.5s_infinite]"
              />
              Ver os planos
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ember-500 transition-transform duration-300 group-hover:rotate-[20deg]">
                <ArrowRight className="h-[18px] w-[18px]" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[56px] h-px bg-white/15" />
      <svg aria-hidden="true" viewBox="-30 -70 60 108" className="stroller">
        <Stickman cls="walk" />
      </svg>
    </section>
  );
}
