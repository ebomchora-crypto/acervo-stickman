import { brand, legal } from "../config/offer";

export default function Footer() {
  return (
    <footer className="bg-ink-950 pb-28 pt-10 sm:pb-10">
      <div className="container-px mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/8 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ember-500 font-display text-xs font-bold text-ink-950">
              {brand.logoLetter}
            </span>
            <span className="font-display text-sm font-semibold text-bone-200">{brand.name}</span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-bone-400">
            <a href={legal.termsUrl} className="hover:text-bone-200">
              Termos de uso
            </a>
            <a href={legal.privacyUrl} className="hover:text-bone-200">
              Privacidade
            </a>
            <a href={`mailto:${brand.supportEmail}`} className="hover:text-bone-200">
              Suporte
            </a>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-bone-500">
          © {legal.year} {brand.name}. Todos os direitos reservados. {legal.cnpjDisclaimer}
        </p>
      </div>
    </footer>
  );
}
