import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  Scissors,
  Palette,
  Volume2,
  VolumeX,
  Sparkles,
  Clock,
  Briefcase,
} from 'lucide-react';
import type { VideoWork, PipelineStep } from '../data/portfolioData';

interface CinemaPlayerModalProps {
  work: VideoWork | null;
  onClose: () => void;
}

function StageIcon({
  stage,
  className = 'w-4 h-4',
}: {
  stage: PipelineStep['stage'];
  className?: string;
}) {
  switch (stage) {
    case 'Cutting':
      return <Scissors className={className} />;
    case 'Color Grading':
      return <Palette className={className} />;
    case 'SFX & Audio':
      return <Volume2 className={className} />;
    case 'Transitions & Finish':
      return <Sparkles className={className} />;
  }
}

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function CinemaPlayerModal({ work, onClose }: CinemaPlayerModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    if (work) {
      setIsPlaying(true);
      setIsMuted(false);
      setCurrentTime(0);
      setDuration(0);
      setActiveStepIndex(0);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [work]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ' && work && videoRef.current) {
        e.preventDefault();
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
          setIsPlaying(true);
        } else {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, work]);

  if (!work) return null;

  const activeStep = work.pipeline[activeStepIndex] ?? work.pipeline[0];
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !isMuted;
    v.muted = next;
    setIsMuted(next);
  };

  const handleSeek = (pct: number) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const target = (pct / 100) * duration;
    v.currentTime = target;
    setCurrentTime(target);
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const t = v.currentTime;
    setCurrentTime(t);
    if (v.duration && Number.isFinite(v.duration)) {
      setDuration(v.duration);
    }

    let currentIdx = 0;
    let bestTime = -1;
    work.pipeline.forEach((step, idx) => {
      if (t >= step.timestampSec && step.timestampSec >= bestTime) {
        bestTime = step.timestampSec;
        currentIdx = idx;
      }
    });
    setActiveStepIndex(currentIdx);
  };

  const jumpToStep = (step: PipelineStep, idx: number) => {
    setActiveStepIndex(idx);
    const v = videoRef.current;
    if (v && work.videoUrl) {
      v.currentTime = step.timestampSec;
      v.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/88 backdrop-blur-2xl flex items-start sm:items-center justify-center p-2.5 sm:p-5 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl max-h-[94dvh] overflow-y-auto rounded-[22px] sm:rounded-[28px] border border-white/15 bg-[#070709]/95 shadow-[0_40px_120px_rgba(0,0,0,0.98)] my-auto"
        >
          {/* Soft Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full opacity-25 blur-[120px]"
            style={{ background: work.accentHex }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-10 w-64 sm:w-80 h-64 sm:h-80 rounded-full opacity-20 blur-[120px]"
            style={{ background: '#FF4D00' }}
          />

          {/* Sticky Top Bar (Always Reachable on Mobile) */}
          <div className="sticky top-0 z-30 flex items-center justify-between gap-2 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-white/10 bg-[#070709]/92 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 font-mono-tech text-[10px] uppercase tracking-wider text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-pulse" />
                {work.index} · {work.category}
              </span>
              {work.client && (
                <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-[#FF4D00]/18 border border-[#FF6B00]/45 font-mono-tech text-[10px] uppercase tracking-wider text-[#FF9852] truncate max-w-[160px] sm:max-w-none">
                  <Briefcase className="w-3 h-3 shrink-0" />
                  <span className="truncate">{work.client}</span>
                </span>
              )}
              <span className="hidden sm:inline font-mono-tech text-[11px] text-neutral-500">
                {work.format} · {work.duration}
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close Video & Pipeline"
              className="w-9 h-9 shrink-0 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-neutral-300 hover:bg-[#FF4D00] hover:border-[#FF7A00] hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modern Split Studio Body (Adapts for 9:16 Reels & 16:9 Trailers) */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 p-4 sm:p-7 items-center">
            {/* LEFT COLUMN: Adaptive Video Player + Custom Glass Controls */}
            <div
              className={`flex flex-col items-center ${
                work.aspect === 'landscape' ? 'lg:col-span-6' : 'lg:col-span-5'
              }`}
            >
              <div
                className={`relative w-full p-[4px] bg-gradient-to-b from-white/35 via-white/10 to-[#FF5E00]/35 shadow-[0_24px_70px_rgba(0,0,0,0.85)] ${
                  work.aspect === 'landscape'
                    ? 'max-w-[540px] aspect-[16/9] rounded-[18px] sm:rounded-[20px]'
                    : 'max-w-[230px] sm:max-w-[295px] aspect-[9/16] rounded-[24px] sm:rounded-[26px]'
                }`}
              >
                <div
                  onClick={togglePlay}
                  className={`relative w-full h-full overflow-hidden bg-black cursor-pointer group ${
                    work.aspect === 'landscape'
                      ? 'rounded-[14px] sm:rounded-[16px]'
                      : 'rounded-[20px] sm:rounded-[22px]'
                  }`}
                >
                  {work.videoUrl ? (
                    <video
                      ref={videoRef}
                      key={work.videoUrl}
                      src={work.videoUrl}
                      poster={work.poster}
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                      onTimeUpdate={handleTimeUpdate}
                      onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={work.poster}
                      alt={work.title}
                      className="w-full h-full object-cover"
                    />
                  )}

                  {!isPlaying && (
                    <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px] flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full orange-orb flex items-center justify-center shadow-2xl">
                        <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                      </div>
                    </div>
                  )}

                  <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 font-mono-tech text-[9px] uppercase tracking-wider text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
                      {activeStep.step} · {activeStep.stage}
                    </span>
                  </div>
                </div>
              </div>

              {/* Glass Transport Bar */}
              <div
                className={`mt-3.5 sm:mt-4 w-full rounded-2xl bg-white/[0.04] border border-white/12 backdrop-blur-md px-3.5 py-2.5 space-y-2 ${
                  work.aspect === 'landscape' ? 'max-w-[540px]' : 'max-w-[230px] sm:max-w-[295px]'
                }`}
              >
                <div className="relative flex items-center">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.2}
                    value={progressPct}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    aria-label="Seek video"
                    className="w-full accent-[#FF5500] cursor-pointer h-1"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="w-8 h-8 rounded-full bg-gradient-to-r from-[#FF3D00] to-[#FF7A00] flex items-center justify-center text-white hover:scale-105 transition-transform cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-white" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                      )}
                    </button>
                    <span className="font-mono-tech text-[11px] text-neutral-300">
                      {formatTime(currentTime)} <span className="text-neutral-600">/</span>{' '}
                      {duration > 0 ? formatTime(duration) : work.duration}
                    </span>
                  </div>

                  <button
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/12 flex items-center justify-center text-neutral-200 hover:border-[#FF6B00] hover:text-white transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-[#FF7A00]" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Modern Bento Pipeline Studio */}
            <div
              className={`flex flex-col gap-5 ${
                work.aspect === 'landscape' ? 'lg:col-span-6' : 'lg:col-span-7'
              }`}
            >
              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {work.title}
                </h3>
                <p className="text-sm text-white/85 italic mt-1">&ldquo;{work.tagline}&rdquo;</p>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mt-2">
                  {work.description}
                </p>
              </div>

              {/* 4-Stage Pipeline Stepper */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF7A00]">
                    EDITING PIPELINE
                  </span>
                  <span className="font-mono-tech text-[10px] text-neutral-500">
                    TAP STAGE TO JUMP TIMESTAMP
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10">
                  {work.pipeline.map((step, idx) => {
                    const isActive = idx === activeStepIndex;
                    return (
                      <button
                        key={step.step}
                        type="button"
                        onClick={() => jumpToStep(step, idx)}
                        className={`relative px-3 py-2 rounded-xl text-left transition-colors cursor-pointer flex items-center gap-2 ${
                          isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activePipelinePill"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF3D00] to-[#FF7A00] shadow-[0_0_20px_rgba(255,77,0,0.45)]"
                          />
                        )}
                        <span className="relative z-10 shrink-0">
                          <StageIcon stage={step.stage} className="w-3.5 h-3.5" />
                        </span>
                        <span className="relative z-10 text-[11px] font-semibold truncate">
                          {step.stage === 'Transitions & Finish' ? 'Finish' : step.stage}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Stage Spotlight Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="rounded-2xl border border-[#FF6B00]/45 bg-gradient-to-br from-[#FF4D00]/12 via-white/[0.04] to-transparent p-5 space-y-3 shadow-[0_0_30px_rgba(255,77,0,0.12)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF3D00] to-[#FF7A00] flex items-center justify-center text-white shadow-lg">
                        <StageIcon stage={activeStep.stage} className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF8A3D] block">
                          STAGE {activeStep.step} · {activeStep.stage}
                        </span>
                        <h4 className="text-base sm:text-lg font-semibold text-white leading-tight">
                          {activeStep.title}
                        </h4>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpToStep(activeStep, activeStepIndex)}
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/60 border border-[#FF6B00]/50 font-mono-tech text-[11px] text-[#FF934F] hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer"
                    >
                      <Clock className="w-3 h-3" />
                      {activeStep.timestampLabel}
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {activeStep.detail}
                  </p>

                  {activeStep.swatches && activeStep.swatches.length > 0 && (
                    <div className="pt-2 flex flex-wrap items-center gap-2.5 border-t border-white/10">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-neutral-400">
                        Color Grade Palette
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        {activeStep.swatches.map((hex) => (
                          <div
                            key={hex}
                            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/50 border border-white/15"
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                              style={{ backgroundColor: hex }}
                            />
                            <span className="font-mono-tech text-[9px] text-neutral-300">
                              {hex}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* 2x2 Bento Overview of All 4 Steps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {work.pipeline.map((item, idx) => {
                  const isActive = idx === activeStepIndex;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => jumpToStep(item, idx)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start justify-between gap-2.5 ${
                        isActive
                          ? 'border-[#FF6B00]/70 bg-white/[0.06]'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono-tech text-[#FF7A00]">
                          <span>{item.step}</span>
                          <span className="text-neutral-500">·</span>
                          <span className="uppercase text-neutral-400">{item.stage}</span>
                        </div>
                        <div className="text-xs font-semibold text-white truncate mt-1">
                          {item.title}
                        </div>
                      </div>
                      <span className="shrink-0 font-mono-tech text-[10px] text-neutral-400 px-2 py-0.5 rounded-full bg-black/50 border border-white/10">
                        {item.timestampLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Tools Strip */}
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-tech text-[10px] uppercase text-neutral-500 mr-1">
                    Tools:
                  </span>
                  {work.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/12 text-[10px] font-mono-tech text-neutral-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <span className="hidden sm:inline font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500">
                  Space to Play/Pause · Esc to Close
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
