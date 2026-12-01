import { Star } from "lucide-react";
import { marqueeThemes } from "../config/offer";

export default function Marquee() {
  const items = [...marqueeThemes, ...marqueeThemes];
  return (
    <div aria-hidden="true" className="-rotate-[1.2deg] overflow-hidden bg-ink-800 py-5">
      <div className="flex w-max animate-marquee gap-7">
        {items.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="flex items-center gap-7 whitespace-nowrap font-display text-[28px] font-bold tracking-tight text-bone-100"
          >
            {t}
            <Star className="h-[18px] w-[18px] text-ember-500" fill="currentColor" />
          </span>
        ))}
      </div>
    </div>
  );
}
