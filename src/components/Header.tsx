import { useEffect, useState } from "react";

const links = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#acervo", label: "Sistema" },
  { href: "#bonus", label: "Bônus" },
  { href: "#duvidas", label: "Dúvidas" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 hidden w-full transition-all duration-300 sm:block ${
        scrolled ? "bg-ink-950/75 shadow-[0_1px_0_rgba(41,39,37,1)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-6xl items-center justify-center gap-8 text-[15px] font-medium text-bone-200">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="group relative py-1">
            {l.label}
            <span className="absolute inset-x-0 -bottom-1 h-[1.5px] origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
          </a>
        ))}
      </nav>
    </header>
  );
}
