import { useRef, useState } from "react";
import { Pause, Play, VideoOff } from "lucide-react";
import { demoVideos } from "../config/offer";
import Reveal from "./Reveal";

function VideoCard({ video }: { video: (typeof demoVideos)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const hasSrc = Boolean(video.src);

  const toggle = () => {
    const el = ref.current;
    if (!hasSrc || !el) return;
    // Pausa qualquer outro vídeo tocando antes de iniciar este.
    document.querySelectorAll<HTMLVideoElement>("video[data-demo]").forEach((v) => {
      if (v !== el) v.pause();
    });
    if (el.paused) {
      el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="relative aspect-[9/16] w-[220px] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/10 bg-ink-850 sm:w-[240px]">
      {hasSrc ? (
        <video
          ref={ref}
          data-demo
          src={video.src}
          poster={video.poster || undefined}
          playsInline
          loop
          preload="none"
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink-800 to-ink-950 p-4 text-center">
          <VideoOff className="h-6 w-6 text-bone-400" />
          <p className="text-xs text-bone-400">Vídeo de exemplo a ser anexado</p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

      <button
        onClick={toggle}
        aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
        disabled={!hasSrc}
        className="absolute inset-0 flex items-center justify-center disabled:cursor-not-allowed"
      >
        {hasSrc && (
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-opacity group-hover:opacity-100">
            {playing ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />}
          </span>
        )}
      </button>

      <div className="absolute inset-x-3 bottom-3">
        <span className="mb-1 inline-block rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-semibold text-bone-200 backdrop-blur">
          {video.category}
        </span>
        <p className="text-sm font-semibold leading-tight text-bone-100">{video.title}</p>
      </div>
    </div>
  );
}

export default function VideoGallery() {
  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember-400">
            Demonstração
          </span>
          <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold text-bone-100 sm:text-4xl">
            Veja o formato que vem pronto no acervo.
          </h2>
          <p className="mt-3 max-w-xl text-bone-300">
            Arraste para o lado e assista. Substitua os vídeos de exemplo em{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">src/config/offer.ts</code>.
          </p>
        </Reveal>

        <div className="mt-10 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 no-scrollbar sm:mx-0 sm:px-0">
          {demoVideos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
