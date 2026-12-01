import { Heart } from "lucide-react";
import { illustrativeComments } from "../config/offer";
import Reveal from "./Reveal";

type Comment = (typeof illustrativeComments)[number];

function Bubble({ c }: { c: Comment }) {
  return (
    <div className="flex min-w-[260px] items-start gap-3 rounded-[18px] border border-ink-600 bg-ink-850 py-3.5 pl-3.5 pr-4.5">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
        style={{ background: c.color }}
      >
        {c.letter}
      </span>
      <div>
        <small className="block text-[12.5px] text-bone-400">{c.user}</small>
        <p className="text-[15px] leading-snug text-bone-100">{c.text}</p>
        <span className="mt-1.5 flex items-center gap-1 text-xs text-bone-400">
          <Heart className="h-3 w-3" fill="currentColor" />
          {c.likes}
        </span>
      </div>
    </div>
  );
}

export default function SocialProof() {
  const row1 = illustrativeComments.slice(0, 5);
  const row2 = illustrativeComments.slice(5);
  const loop1 = [...row1, ...row1, ...row1, ...row1];
  const loop2 = [...row2, ...row2, ...row2, ...row2];

  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-500">
            Quem já começou
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            É esse o tipo de reação de quem sai do zero com o sistema pronto.
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="group grid gap-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]" style={{ animationDuration: "50s" }}>
            {loop1.map((c, i) => (
              <Bubble key={`r1-${i}`} c={c} />
            ))}
          </div>
          <div
            className="flex w-max animate-marquee gap-4 [animation-direction:reverse] group-hover:[animation-play-state:paused]"
            style={{ animationDuration: "58s" }}
          >
            {loop2.map((c, i) => (
              <Bubble key={`r2-${i}`} c={c} />
            ))}
          </div>
        </div>
      </Reveal>

      <p className="container-px mx-auto mt-7 max-w-6xl text-center text-[13px] text-bone-400">
        Exemplos ilustrativos do tipo de reação comum em quem começa com o sistema pronto — não são
        depoimentos reais ainda cadastrados.
      </p>
    </section>
  );
}
