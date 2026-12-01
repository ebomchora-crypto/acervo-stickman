import { useEffect, useRef } from "react";
import { Heart, MessageCircle, Send, Volume2 } from "lucide-react";
import { motion } from "framer-motion";
import { heroMedia } from "../config/offer";

const floatingComments = [
  { name: "@ju.leitora", text: "PARTE 2 POR FAVOR 😭", delay: 0.6, pos: "top-10 -right-4 sm:-right-10" },
  { name: "@rafa_m", text: "não pode parar bem aí!!", delay: 1.1, pos: "top-[52%] -right-6 sm:-right-14" },
  { name: "@bia.lima", text: "segui só pra ver o final", delay: 1.6, pos: "bottom-16 -left-4 sm:-left-12" },
];

export default function PhoneMock() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Adia o carregamento do vídeo para depois da primeira pintura, para não
    // competir por banda com o conteúdo crítico (texto, CSS, fontes) e
    // preservar o LCP. O poster estático garante que algo visível aparece de imediato.
    const el = videoRef.current;
    if (!el) return;
    const start = () => {
      el.preload = "auto";
      el.play().catch(() => {});
    };
    const id = window.setTimeout(start, 350);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute -top-10 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-display text-xs text-bone-300/70 sm:block"
      >
        é esse tipo de vídeo que vem no acervo ↓
      </motion.p>

      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[2.2rem] border-[6px] border-ink-700 bg-ink-900 shadow-[0_30px_80px_-20px_rgba(255,90,31,0.25)]">
        <div className="absolute left-1/2 top-0 z-20 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-ink-950" />

        <video
          ref={videoRef}
          src={heroMedia.videoSrc}
          poster={heroMedia.poster}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className="absolute inset-0 bg-noise opacity-10" />

        <div className="absolute right-2.5 bottom-24 flex flex-col items-center gap-4 text-white">
          <div className="flex flex-col items-center gap-1">
            <Heart className="h-7 w-7" fill="white" />
            <span className="text-[11px] font-semibold">312,8K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MessageCircle className="h-7 w-7" fill="white" />
            <span className="text-[11px] font-semibold">14,1K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Send className="h-7 w-7" />
            <span className="text-[11px] font-semibold">9.940</span>
          </div>
        </div>

        <div className="absolute inset-x-3 bottom-4 text-white">
          <div className="mb-1.5 flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-ember-400 to-ember-700" />
            <span className="text-[12px] font-semibold">@seu.perfil</span>
          </div>
          <p className="text-[12px] leading-snug text-white/90">
            O tempo está acabando… #historia #serie #viral
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-white/70">
            <Volume2 className="h-3 w-3" />
            <span>áudio original · narração</span>
          </div>
        </div>
      </div>

      {floatingComments.map((c) => (
        <motion.div
          key={c.name}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: c.delay, duration: 0.4 }}
          className={`absolute ${c.pos} z-10 hidden w-44 rounded-2xl border border-white/10 bg-ink-800/95 p-2.5 shadow-card backdrop-blur sm:flex sm:items-start sm:gap-2`}
        >
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember-500/80 text-[10px] font-bold text-ink-950">
            {c.name[1].toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-medium text-bone-300">{c.name}</p>
            <p className="text-[11px] font-semibold leading-tight text-bone-100">{c.text}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
