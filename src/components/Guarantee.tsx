import { guarantee } from "../config/offer";
import Reveal from "./Reveal";

export default function Guarantee() {
  return (
    <section className="bg-ink-950 py-12 sm:py-16">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 rounded-[32px] border border-ink-600 bg-ink-850 p-10 text-center sm:grid-cols-[auto_1fr] sm:p-14 sm:text-left">
            <div className="relative mx-auto flex h-[170px] w-[170px] items-center justify-center">
              <svg viewBox="0 0 170 170" aria-hidden="true" className="ring-rotate absolute inset-0">
                <defs>
                  <path id="guarantee-circ" d="M85 85m-70 0a70 70 0 1 1 140 0a70 70 0 1 1-140 0" />
                </defs>
                <text fill="#16A34A" fontFamily="Inter" fontSize="11.5" fontWeight={700}>
                  <textPath href="#guarantee-circ" lengthAdjust="spacing" textLength={436}>
                    {guarantee.ringText}
                  </textPath>
                </text>
              </svg>
              <div className="flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full bg-signal-500 text-center text-white shadow-[0_14px_30px_-12px_rgba(22,163,74,0.6)]">
                <b className="font-display text-[42px] font-extrabold leading-none tracking-tight">
                  {guarantee.days}
                </b>
                <span className="text-[13px] font-semibold uppercase tracking-widest">dias</span>
              </div>
            </div>
            <div>
              <h2 className="text-balance font-display text-3xl font-bold leading-tight text-bone-100 sm:text-[2.2rem]">
                {guarantee.title}
              </h2>
              <p className="mt-3.5 text-[17.5px] text-bone-400">{guarantee.description}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
