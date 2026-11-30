import { useEffect, useState } from "react";
import { plans } from "../config/offer";
import CheckoutButton from "./CheckoutButton";

export default function StickyMobileCta() {
  const [visible, setVisible] = useState(false);
  const mainPlan = plans.find((p) => p.highlighted) ?? plans[0];

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
      <CheckoutButton href={mainPlan.checkoutUrl} planId={mainPlan.id} className="w-full !py-3.5">
        {mainPlan.ctaLabel} · R$ {mainPlan.price},{mainPlan.priceCents}
      </CheckoutButton>
    </div>
  );
}
