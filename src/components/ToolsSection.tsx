import { motion } from 'framer-motion';
import { EDITING_TOOLS } from '../data/portfolioData';

/** Authentic Crisp Vector App Logos (Zero Broken External Links) */
function ToolLogo({ id, size = 'lg' }: { id: string; size?: 'sm' | 'lg' }) {
  const box = size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl';

  if (id === 'capcut') {
    return (
      <div
        className={`${box} shrink-0 bg-gradient-to-br from-[#1b1b1f] to-[#050506] border border-white/25 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.6)]`}
      >
        <svg viewBox="0 0 64 64" className={size === 'sm' ? 'w-4 h-4' : 'w-7 h-7 sm:w-8 sm:h-8'} fill="none">
          <path
            d="M14 20.5L26 26.5V22C26 19.8 27.8 18 30 18H46C48.2 18 50 19.8 50 22V25.5"
            stroke="#FFFFFF"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 43.5L26 37.5V42C26 44.2 27.8 46 30 46H46C48.2 46 50 44.2 50 42V38.5"
            stroke="#FFFFFF"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 20.5L50 38.5M14 43.5L50 25.5"
            stroke="#FFFFFF"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (id === 'premiere') {
    return (
      <div
        className={`${box} shrink-0 bg-[#00005B] border-[1.5px] border-[#9999FF]/70 flex items-center justify-center shadow-[0_8px_24px_rgba(153,153,255,0.22)]`}
      >
        <svg viewBox="0 0 64 64" className={size === 'sm' ? 'w-5 h-5' : 'w-8 h-8 sm:w-9 sm:h-9'}>
          <text
            x="32"
            y="43"
            textAnchor="middle"
            fill="#9999FF"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="700"
            fontSize="31"
            letterSpacing="-1.2"
          >
            Pr
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'vn') {
    return (
      <div
        className={`${box} shrink-0 bg-gradient-to-br from-[#ffffff] to-[#e4e4e7] border border-white flex items-center justify-center shadow-[0_8px_24px_rgba(255,255,255,0.16)]`}
      >
        <svg viewBox="0 0 64 64" className={size === 'sm' ? 'w-4 h-4' : 'w-7 h-7 sm:w-8 sm:h-8'} fill="none">
          <path
            d="M11 19L22.5 46L34 19"
            stroke="#09090B"
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 46V19L53 46V19"
            stroke="#09090B"
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${box} shrink-0 flex items-center justify-center border border-white/30 shadow-[0_8px_24px_rgba(0,196,204,0.28)]`}
      style={{
        background: 'linear-gradient(135deg, #00C4CC 0%, #3F63F6 52%, #7D2AE8 100%)',
      }}
    >
      <svg viewBox="0 0 64 64" className={size === 'sm' ? 'w-5 h-5' : 'w-8 h-8 sm:w-9 sm:h-9'} fill="none">
        <path
          d="M42.5 23.5C39.8 18.8 33.8 16.5 28.2 18.8C21.6 21.5 18 29.6 20 36.8C21.8 43.2 28.4 46.8 34.8 45.2C38.8 44.2 42 41.4 43.8 38"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M46 15L47.5 19.2L51.7 20.7L47.5 22.2L46 26.4L44.5 22.2L40.3 20.7L44.5 19.2L46 15Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
}

const TICKER_ITEMS = [
  { id: 'capcut', label: 'CapCut · Beat Sync & Speed Ramps' },
  { id: 'premiere', label: 'Premiere Pro · 16:9 Trailers & Audio Mix' },
  { id: 'vn', label: 'VN Video Editor · Quick Reels & Keyframes' },
  { id: 'canva-ai', label: 'Canva & AI Tools · AI Cinema & Covers' },
  { id: 'capcut', label: '9:16 Vertical Reels · Client Ready' },
  { id: 'premiere', label: 'SFX Layering · Voiceover & Dialogue Sync' },
];

export function ToolsSection() {
  const loopedCards = [...EDITING_TOOLS, ...EDITING_TOOLS];
  const loopedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      id="tools"
      className="relative w-full bg-black py-16 sm:py-28 overflow-hidden border-t border-white/10"
    >
      {/* Subtle ambient molten glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[660px] h-[260px] sm:h-[340px] rounded-full opacity-15 blur-[120px] sm:blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, #FF4D00 0%, rgba(153,153,255,0.22) 50%, rgba(0,0,0,0) 80%)',
        }}
      />

      {/* Section Header */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-10 lg:px-16 mb-10 sm:mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="select-none"
          >
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF7A00] block mb-2.5">
              03 / TOOLS I ACTUALLY USE
            </span>
            <h2 className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-medium tracking-[-0.04em] leading-[0.9] text-white">
              EDITING
            </h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-full border-[2px] border-white/80 text-sm sm:text-xl font-light text-white">
                ©
              </span>
              <span className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-semibold tracking-[-0.04em] leading-[0.9] text-white">
                TOOLS
              </span>
            </div>
          </motion.div>

          <p className="max-w-md text-xs sm:text-sm text-neutral-400 leading-relaxed">
            The real editing apps in my daily toolkit — hover or tap to explore how I use each
            tool across freelance reels, ads, and AI trailers.
          </p>
        </div>
      </div>

      {/* ROW 1: Infinite Horizontal Left-Gliding Modern Glass Tool Cards (Pauses on Hover) */}
      <div className="marquee-track relative w-full overflow-hidden py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-28 z-20 bg-gradient-to-r from-black via-black/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-28 z-20 bg-gradient-to-l from-black via-black/75 to-transparent"
        />

        <div className="flex gap-4 sm:gap-5 w-max animate-marquee-left px-2.5">
          {loopedCards.map((tool, idx) => (
            <div
              key={`${tool.id}-${idx}`}
              className="group relative w-[275px] sm:w-[360px] shrink-0 rounded-[22px] sm:rounded-[26px] p-5 sm:p-6 border border-white/14 bg-gradient-to-br from-white/[0.06] via-[#0a0a0d] to-black backdrop-blur-xl hover:border-[#FF6B00]/75 hover:-translate-y-1.5 transition-all duration-300 shadow-[0_20px_55px_rgba(0,0,0,0.75)] flex flex-col justify-between gap-4 sm:gap-5 overflow-hidden"
            >
              {/* Soft Hover Corner Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -right-14 w-40 h-40 rounded-full opacity-0 group-hover:opacity-25 blur-[55px] transition-opacity duration-500"
                style={{ backgroundColor: tool.accent }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                  <ToolLogo id={tool.id} size="lg" />

                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-mono-tech font-semibold uppercase tracking-wider border ${
                      tool.level === 'Primary Tool'
                        ? 'border-[#FF6B00]/65 bg-gradient-to-r from-[#FF3D00]/25 to-[#FF7A00]/15 text-[#FF9852]'
                        : 'border-white/15 bg-white/[0.05] text-neutral-300'
                    }`}
                  >
                    {tool.level}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white group-hover:text-[#FF8A3D] transition-colors">
                  {tool.name}
                </h3>
                <p className="text-[11px] font-mono-tech text-neutral-400 mt-1">{tool.role}</p>
                <p className="text-xs sm:text-[13px] text-neutral-300/90 leading-relaxed mt-3">
                  {tool.description}
                </p>
              </div>

              {/* Capability Chips */}
              <div className="relative z-10 pt-3.5 border-t border-white/10 flex flex-wrap gap-1.5">
                {tool.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/12 text-[10px] font-mono-tech text-neutral-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ROW 2: Opposite Right-Gliding Stylish Logo & Capability Pill Marquee (Pauses on Hover) */}
      <div className="marquee-track relative w-full overflow-hidden mt-4 sm:mt-5 py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-28 z-20 bg-gradient-to-r from-black via-black/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-28 z-20 bg-gradient-to-l from-black via-black/75 to-transparent"
        />

        <div className="flex gap-3 sm:gap-3.5 w-max animate-marquee-right px-2">
          {loopedTicker.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full border border-white/14 bg-white/[0.03] backdrop-blur-md hover:border-[#FF6B00]/65 hover:bg-white/[0.06] transition-colors shrink-0"
            >
              <ToolLogo id={item.id} size="sm" />
              <span className="text-[11px] sm:text-xs font-medium tracking-wide text-white/90 whitespace-nowrap">
                {item.label}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
