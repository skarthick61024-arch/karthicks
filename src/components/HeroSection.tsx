import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Download, ArrowDown, Volume2, VolumeX } from 'lucide-react';
import { EDITOR_PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onPlayShowreel: () => void;
}

export function HeroSection({ onPlayShowreel }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-black overflow-hidden pt-20 sm:pt-24 pb-6 sm:pb-10 px-4 sm:px-10 lg:px-16"
    >
      {/* Full-Bleed Horizontal 1080p HD Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          src="/videos/hero-bg-hd.mp4"
          poster="/media/hero-bg-poster.jpg"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          className="w-full h-full object-cover scale-[1.01]"
        />

        {/* Cinema Contrast Vignette so HD video shines while overlay text stays razor-sharp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.68) 100%)',
          }}
        />
      </div>

      {/* Center Typography Overlay: VIDEO EDITOR PORTFOLIO [ 2026 ] */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center my-auto py-8 sm:py-10 max-w-[1160px] w-full mx-auto">
        {/* Personal Editor Badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex max-w-full items-center justify-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/25 mb-5 sm:mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#FF4D00] animate-pulse shrink-0" />
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white/90 leading-snug">
            {EDITOR_PROFILE.fullName} · {EDITOR_PROFILE.availability}
          </span>
        </motion.div>

        {/* Main Overlay Display Title */}
        <div className="select-none w-full">
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.35rem,11vw,7.6rem)] font-semibold tracking-[-0.045em] leading-[0.92] text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.75)]"
          >
            VIDEO EDITOR
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-2.5 sm:gap-5"
          >
            <span className="text-[clamp(2.2rem,10vw,7.2rem)] font-light tracking-[-0.04em] leading-[0.92] text-white/95 drop-shadow-[0_10px_35px_rgba(0,0,0,0.75)]">
              PORTFOLIO
            </span>

            {/* Signature Glowing Molten-Orange 2026 Pill */}
            <button
              onClick={onPlayShowreel}
              className="orange-pill px-5 sm:px-10 py-2 sm:py-3.5 flex items-center gap-2 sm:gap-2.5 hover:scale-[1.04] active:scale-[0.98] transition-transform cursor-pointer"
              title="Watch Featured Edit"
            >
              <Play className="w-4 h-4 sm:w-6 sm:h-6 fill-white text-white" />
              <span className="text-[clamp(1.25rem,3.6vw,3rem)] font-extralight tracking-[0.06em] leading-none text-white">
                2026
              </span>
            </button>
          </motion.div>
        </div>

        {/* Clean Personal Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.38 }}
          className="mt-5 sm:mt-6 max-w-xl px-1 text-xs sm:text-base text-white/85 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
        >
          {EDITOR_PROFILE.heroSummary}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5 }}
          className="mt-7 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 max-w-xs sm:max-w-none"
        >
          <a
            href="#works"
            className="w-full sm:w-auto orange-pill px-7 py-3 inline-flex items-center justify-center gap-2 text-sm font-medium text-white hover:scale-[1.03] active:scale-[0.98] transition-transform"
          >
            <Play className="w-4 h-4 fill-white text-white" />
            <span>Explore My Works</span>
          </a>

          <a
            href={EDITOR_PROFILE.resumePath}
            download={EDITOR_PROFILE.resumeFileName}
            className="w-full sm:w-auto px-7 py-3 rounded-full border border-white/35 bg-black/50 backdrop-blur-md inline-flex items-center justify-center gap-2 text-sm font-medium text-white hover:border-[#FF6B00] hover:bg-[#FF5500]/20 transition-all"
          >
            <Download className="w-4 h-4 text-[#FF7A00]" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Controls: Scroll Cue + Sound Toggle for HD Hero Video */}
      <div className="relative z-20 max-w-[1240px] w-full mx-auto pt-3.5 sm:pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs text-white/80">
        <a
          href="#about"
          className="inline-flex items-center gap-1.5 hover:text-[#FF7A00] transition-colors"
        >
          <span>Scroll to About Me</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>

        <button
          onClick={toggleSound}
          aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/25 text-white hover:border-[#FF6B00] transition-colors cursor-pointer font-mono-tech text-[11px]"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-neutral-300" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
