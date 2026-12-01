import { ArrowRight } from "lucide-react";
import { appendUtmsToUrl, trackCheckoutClick } from "../lib/tracking";

type Props = {
  href: string;
  planId: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
  onBeforeNavigate?: () => boolean | void;
};

export default function CheckoutButton({
  href,
  planId,
  children,
  className = "",
  variant = "primary",
  onBeforeNavigate,
}: Props) {
  const base =
    "group relative inline-flex items-center justify-center gap-3.5 overflow-hidden rounded-full py-2 pl-6 pr-2 text-base font-semibold transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950";
  const styles =
    variant === "primary"
      ? "bg-ember-500 text-white shadow-[0_10px_30px_-10px_rgba(255,74,28,0.7)]"
      : "bg-ink-700 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]";
  const arrBg = variant === "primary" ? "bg-white text-ember-500" : "bg-white text-ink-950";

  const isPlaceholder = !href || href.includes("checkout.exemplo.com");

  const handleClick = (e: React.MouseEvent) => {
    const shouldContinue = onBeforeNavigate?.();
    if (shouldContinue === false) {
      e.preventDefault();
      return;
    }
    trackCheckoutClick(planId);
    if (isPlaceholder) {
      e.preventDefault();
      // eslint-disable-next-line no-alert
      window.alert(
        "Link de checkout ainda não configurado. Edite `checkoutUrl` em src/config/offer.ts para apontar para o seu checkout real."
      );
    }
  };

  return (
    <a
      href={appendUtmsToUrl(href)}
      onClick={handleClick}
      data-plan={planId}
      className={`${base} ${styles} ${className}`}
    >
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent [animation:shine_3.6s_ease_1.5s_infinite]"
        />
      )}
      {children}
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-[20deg] ${arrBg}`}>
        <ArrowRight className="h-4 w-4" />
      </span>
    </a>
  );
}
