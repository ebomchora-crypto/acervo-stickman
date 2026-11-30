import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { brand, plans } from "../config/offer";
import CheckoutButton from "./CheckoutButton";

const links = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#acervo", label: "Acervo" },
  { href: "#bonus", label: "Bônus" },
  { href: "#planos", label: "Planos" },
  { href: "#duvidas", label: "Dúvidas" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mainPlan = plans.find((p) => p.highlighted) ?? plans[0];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "bg-ink-950/90 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="container-px mx-auto flex h-16 max-w-6xl items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ember-500 font-display text-sm font-bold text-ink-950">
            {brand.logoLetter}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-bone-100">
            {brand.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-bone-300 transition-colors hover:text-bone-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <CheckoutButton
            href={mainPlan.checkoutUrl}
            planId={mainPlan.id}
            className="!px-5 !py-2.5 !text-sm"
          >
            {mainPlan.ctaLabel}
          </CheckoutButton>
        </div>

        <button
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-bone-100 md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-ink-950/95 px-5 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-bone-200 active:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-3">
            <CheckoutButton href={mainPlan.checkoutUrl} planId={mainPlan.id} className="w-full">
              {mainPlan.ctaLabel}
            </CheckoutButton>
          </div>
        </div>
      )}
    </header>
  );
}
