import { ArrowRight } from "lucide-react";
import { guarantee, plans } from "../config/offer";
import Reveal from "./Reveal";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-ember-600/15 blur-[120px]" />
      <div className="container-px relative mx-auto max-w-2xl text-center">
        <Reveal>
          <h2 className="text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Seu perfil pode começar a postar hoje.
          </h2>
          <p className="mt-3 text-bone-300">
            A partir de R$ {plans[0].price},{plans[0].priceCents}, com {guarantee.days} dias de garantia.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#planos"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-ember-500 px-7 py-4 text-base font-semibold text-ink-950 shadow-glow transition-all hover:bg-ember-400 active:scale-[0.98]"
            >
              Ver os planos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
