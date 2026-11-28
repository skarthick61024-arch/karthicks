import { useState, useEffect, useRef, type TouchEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Layers, Briefcase, Sparkles, Volume2, Film, ChevronLeft, ChevronRight } from 'lucide-react';
import { SELECTED_WORKS, type VideoWork } from '../data/portfolioData';

interface SelectedWorksSectionProps {
  onSelectWork: (work: VideoWork) => void;
}

const CATEGORIES = ['All', 'Freelance', 'AI & Trailer', 'Ads & Reels'] as const;

function StarburstIcon({ rotation }: { rotation: number }) {
  return (
    <motion.svg
      animate={{ rotate: rotation }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      viewBox="0 0 64 64"
      className="w-7 h-7 sm:w-9 sm:h-9 text-white"
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="4.2" strokeLinecap="round">
        <line x1="32" y1="8" x2="32" y2="56" />
        <line x1="8" y1="32" x2="56" y2="32" />
        <line x1="15" y1="15" x2="49" y2="49" />
        <line x1="49" y1="15" x2="15" y2="49" />
      </g>
    </motion.svg>
  );
}

export function SelectedWorksSection({ onSelectWork }: SelectedWorksSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [starRotation, setStarRotation] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const filteredWorks =
    selectedCategory === 'All'
      ? SELECTED_WORKS
      : SELECTED_WORKS.filter((w) => w.category === selectedCategory);

  const count = filteredWorks.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const activeWork = filteredWorks[safeIndex] ?? SELECTED_WORKS[0];
  const isActiveLandscape = activeWork.aspect === 'landscape';

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const handleStep = (dir: number) => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + dir + count) % count);
    setStarRotation((r) => r + dir * 90);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      handleStep(delta < 0 ? 1 : -1);
    }
  };

  const getRelativeOffset = (idx: number) => {
    if (count <= 1) return 0;
    let diff = idx - safeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="works"
      className="relative w-full bg-black py-16 sm:py-28 px-4 sm:px-10 lg:px-16 overflow-hidden border-t border-white/10"
    >
      {/* Subtle ambient glow tinted by active work */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[560px] h-[320px] sm:h-[560px] rounded-full opacity-18 blur-[110px] sm:blur-[130px]"
        style={{
          background: `radial-gradient(circle, ${activeWork.accentHex} 0%, rgba(255,77,0,0.35) 45%, rgba(0,0,0,0) 75%)`,
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto">
        {/* Section Header + Clean HR-Friendly Category Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="select-none"
          >
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF7A00] block mb-2.5">
              02 / SELECTED WORKS · {SELECTED_WORKS.length} REAL PROJECTS
            </span>
            <h2 className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-medium tracking-[-0.04em] leading-[0.9] text-white">
              SELECTED
            </h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-full border-[2px] border-white/80 text-sm sm:text-xl font-light text-white">
                ©
              </span>
              <span className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-semibold tracking-[-0.04em] leading-[0.9] text-white">
                WORKS
              </span>
            </div>
          </motion.div>

          {/* HR-Friendly Filter Pills with Live Counts */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const catCount =
                cat === 'All'
                  ? SELECTED_WORKS.length
                  : SELECTED_WORKS.filter((w) => w.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-[#FF3D00] to-[#FF7A00] text-white font-semibold shadow-[0_0_16px_rgba(255,75,0,0.4)]'
                      : 'border border-white/15 text-neutral-400 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="font-mono-tech text-[10px] opacity-75">({catCount})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Adaptive 3D Perspective Stage (Swipeable on Mobile, True 9:16 Phone for Reels & 16:9 Cinema Frame for Trailers) */}
        <div
          className="relative flex items-center justify-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {count > 1 && (
            <button
              onClick={() => handleStep(-1)}
              aria-label="Previous Project"
              className="orange-orb hidden sm:flex relative z-40 sm:w-16 sm:h-16 md:w-20 md:h-20 shrink-0 items-center justify-center hover:scale-108 active:scale-95 transition-transform cursor-pointer"
            >
              <StarburstIcon rotation={-starRotation} />
            </button>
          )}

          <div
            className={`relative flex-1 flex items-center justify-center overflow-visible transition-[height] duration-500 ${
              isActiveLandscape
                ? 'h-[250px] sm:h-[420px] md:h-[460px]'
                : 'h-[430px] sm:h-[530px] md:h-[560px]'
            }`}
            style={{ perspective: '1300px' }}
          >
            {filteredWorks.map((work, idx) => {
              const offset = getRelativeOffset(idx);
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 1;
              if (!isVisible) return null;

              const sideDist = isActiveLandscape ? 370 : 255;
              const xPos = offset === 0 ? 0 : offset < 0 ? -sideDist : sideDist;
              const scale = isCenter ? 1 : 0.8;
              const rotateY = offset === 0 ? 0 : offset < 0 ? 22 : -22;
              const rotateZ = offset === 0 ? 0 : offset < 0 ? -4 : 4;
              const opacity = isCenter ? 1 : 0.62;
              const zIndex = isCenter ? 30 : 20;

              const isLandscapeCard = isCenter && work.aspect === 'landscape';

              return (
                <motion.div
                  key={work.id}
                  layout
                  initial={false}
                  animate={{
                    x: xPos,
                    scale,
                    rotateY,
                    rotateZ,
                    opacity,
                    zIndex,
                  }}
                  transition={{
                    duration: 0.62,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => {
                    if (isCenter) {
                      onSelectWork(work);
                    } else {
                      setActiveIndex(idx);
                      setStarRotation((r) => r + (offset > 0 ? 90 : -90));
                    }
                  }}
                  className={`absolute cursor-pointer group ${
                    absOffset >= 1 ? 'hidden sm:block' : 'block'
                  } ${
                    isLandscapeCard
                      ? 'w-[calc(100vw-2rem)] max-w-[390px] sm:w-[500px] sm:max-w-none md:w-[600px] aspect-[16/9]'
                      : 'w-[min(68vw,245px)] sm:w-[275px] md:w-[295px] aspect-[9/16]'
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Straight Bold Glowing Badge Floating Cleanly on Top */}
                  {isCenter && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.32 }}
                      className="orange-pill absolute -top-4 left-1/2 -translate-x-1/2 z-30 px-4 sm:px-5 py-1 sm:py-1.5 flex items-center justify-center pointer-events-none whitespace-nowrap"
                    >
                      <span className="text-[10px] sm:text-xs font-extrabold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
                        {work.client ? 'Freelance Client' : work.category}
                      </span>
                    </motion.div>
                  )}

                  {/* Rounded Cinema / Phone Frame Bezel */}
                  <div
                    className={`relative w-full h-full p-[5px] transition-all duration-500 ${
                      isLandscapeCard ? 'rounded-[20px] sm:rounded-[22px]' : 'rounded-[26px] sm:rounded-[28px]'
                    } ${
                      isCenter
                        ? 'bg-gradient-to-b from-white/55 via-[#FF6B00]/50 to-white/30 shadow-[0_30px_80px_rgba(0,0,0,0.95),0_0_45px_rgba(255,85,0,0.22)]'
                        : 'bg-gradient-to-b from-white/25 via-white/10 to-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)]'
                    }`}
                  >
                    <div
                      className={`relative w-full h-full overflow-hidden bg-black ${
                        isLandscapeCard ? 'rounded-[16px] sm:rounded-[18px]' : 'rounded-[21px] sm:rounded-[23px]'
                      }`}
                      style={{ backgroundColor: work.accentHex }}
                    >
                      {!isLandscapeCard && (
                        <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-30 w-14 h-3 rounded-full bg-black/85 border border-white/10" />
                      )}

                      {isCenter && work.videoUrl ? (
                        <video
                          key={work.videoUrl}
                          src={work.videoUrl}
                          poster={work.poster}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={work.poster}
                          alt={work.title}
                          className="w-full h-full object-cover"
                        />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/35" />

                      {/* Top Metadata Inside Frame */}
                      <div
                        className={`pointer-events-none absolute left-3 right-3 z-20 flex items-center justify-between text-[9px] font-mono-tech text-white/95 ${
                          isLandscapeCard ? 'top-3.5 sm:top-4' : 'top-7'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-sm border border-white/20 max-w-[70%] truncate">
                          {work.client ? (
                            <>
                              <Briefcase className="w-2.5 h-2.5 text-[#FF7A00] shrink-0" />
                              <span className="truncate">{work.client}</span>
                            </>
                          ) : work.aspect === 'landscape' ? (
                            <>
                              <Film className="w-2.5 h-2.5 text-[#FF7A00] shrink-0" />
                              <span>16:9 TRAILER</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-2.5 h-2.5 text-[#FF7A00] shrink-0" />
                              <span>MY EDIT</span>
                            </>
                          )}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-sm border border-white/20 shrink-0">
                          {work.duration}
                        </span>
                      </div>

                      {isCenter && (
                        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/55 border border-white/70 backdrop-blur-md flex items-center justify-center group-hover:bg-[#FF4D00] group-hover:border-[#FF7A00] group-hover:scale-110 transition-all duration-300">
                            <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                          </div>
                        </div>
                      )}

                      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 sm:bottom-3.5 sm:left-4 sm:right-4 z-20 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[9px] font-mono-tech uppercase tracking-widest text-[#FF7A00]">
                            {work.index} · {work.format}
                          </p>
                          <h3 className="text-sm sm:text-lg font-semibold text-white leading-tight mt-0.5 truncate">
                            {work.title}
                          </h3>
                        </div>
                        {isCenter && (
                          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono-tech text-white/90 bg-black/60 px-2.5 py-1 rounded-full border border-white/20 shrink-0">
                            <Volume2 className="w-3 h-3 text-[#FF7A00]" />
                            <span>Sound + Pipeline</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {count > 1 && (
            <button
              onClick={() => handleStep(1)}
              aria-label="Next Project"
              className="orange-orb-right hidden sm:flex relative z-40 sm:w-16 sm:h-16 md:w-20 md:h-20 shrink-0 items-center justify-center hover:scale-108 active:scale-95 transition-transform cursor-pointer"
            >
              <StarburstIcon rotation={starRotation} />
            </button>
          )}
        </div>

        {/* Dedicated Mobile Prev/Next Controls (Zero Overlap with Video Card) */}
        {count > 1 && (
          <div className="flex sm:hidden items-center justify-center gap-5 mt-3">
            <button
              onClick={() => handleStep(-1)}
              aria-label="Previous Project"
              className="orange-orb w-11 h-11 flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>

            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-neutral-400">
              {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} · Swipe
            </span>

            <button
              onClick={() => handleStep(1)}
              aria-label="Next Project"
              className="orange-orb-right w-11 h-11 flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        )}

        {/* Unified Borderless Editorial Caption & Floating Pill Switcher */}
        <div className="mt-5 flex flex-col items-center text-center max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWork.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                {activeWork.client && (
                  <span className="px-3 py-0.5 rounded-full bg-[#FF4D00]/20 border border-[#FF6B00]/60 text-[10px] font-mono-tech uppercase tracking-wider text-[#FF934F]">
                    Client: {activeWork.client}
                  </span>
                )}
                {activeWork.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full border border-white/15 text-[10px] font-mono-tech text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm sm:text-lg font-medium text-white tracking-tight max-w-xl px-1">
                &ldquo;{activeWork.tagline}&rdquo;
              </p>

              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl px-1">
                {activeWork.description}
              </p>

              <button
                onClick={() => onSelectWork(activeWork)}
                className="mt-1 orange-pill px-6 py-2.5 inline-flex items-center justify-center gap-2 text-xs font-semibold tracking-wide text-white hover:scale-[1.04] active:scale-[0.98] transition-transform cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Play With Sound &amp; View Pipeline</span>
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Clean Unified Pill-Dock Switcher for All Projects */}
          <div className="mt-6 sm:mt-7 w-full sm:w-auto inline-flex flex-wrap items-center justify-center gap-1.5 p-2 rounded-2xl sm:rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-md">
            {filteredWorks.map((work, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={work.id}
                  onClick={() => {
                    setActiveIndex(idx);
                    setStarRotation((r) => r + 90);
                  }}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                    isCurrent
                      ? 'bg-gradient-to-r from-[#FF3D00] to-[#FF7A00] text-white shadow-[0_0_14px_rgba(255,75,0,0.45)]'
                      : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="font-mono-tech text-[10px] opacity-80">{work.index}</span>
                  <span>{work.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
