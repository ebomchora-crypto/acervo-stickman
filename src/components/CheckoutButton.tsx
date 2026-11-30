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
    "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950";
  const styles =
    variant === "primary"
      ? "bg-ember-500 text-ink-950 shadow-glow hover:bg-ember-400"
      : "border border-bone-200/20 text-bone-100 hover:bg-white/5";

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
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
