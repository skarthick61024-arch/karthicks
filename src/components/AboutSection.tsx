import { motion } from 'framer-motion';
import { Download, MapPin, Mail, Briefcase, GraduationCap, Film } from 'lucide-react';
import { EDITOR_PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const getTagIcon = (tag: string) => {
    if (tag === 'Internship') return <Briefcase className="w-3.5 h-3.5 text-[#FF7A00]" />;
    if (tag === 'Education') return <GraduationCap className="w-3.5 h-3.5 text-[#FF7A00]" />;
    return <Film className="w-3.5 h-3.5 text-[#FF7A00]" />;
  };

  return (
    <section
      id="about"
      className="relative w-full bg-black py-16 sm:py-28 px-4 sm:px-10 lg:px-16 overflow-hidden border-t border-white/10"
    >
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Portrait with Signature Subtle Fanned Color Slices */}
          <div className="lg:col-span-5 flex justify-center py-2">
            <div className="relative w-full max-w-[260px] sm:max-w-[330px] lg:max-w-[350px] aspect-[3/4] mx-4 sm:mx-0">
              <motion.div
                initial={{ rotate: 0, x: 0 }}
                whileInView={{ rotate: -6, x: -12 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#0A4EA3] border border-white/10"
              />
              <motion.div
                initial={{ rotate: 0, x: 0 }}
                whileInView={{ rotate: 5, x: 12 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#FF4D00] border border-white/10"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
                className="relative z-10 w-full h-full overflow-hidden border border-white/25 bg-[#080808] shadow-[0_24px_60px_rgba(0,0,0,0.9)]"
              >
                <img
                  src="/media/karthick-profile.jpg"
                  alt={EDITOR_PROFILE.fullName}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15" />

                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[9px] sm:text-[10px] font-mono-tech uppercase tracking-widest text-[#FF7A00] truncate">
                      {EDITOR_PROFILE.role}
                    </p>
                    <p className="text-base sm:text-lg font-semibold text-white truncate">
                      {EDITOR_PROFILE.fullName}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech text-neutral-300 bg-black/70 px-2.5 py-1 rounded-full border border-white/15 shrink-0">
                    <MapPin className="w-3 h-3 text-[#FF6B00]" />
                    Madurai
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Honest Personal About Me + Internship + Resume Download */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="select-none"
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF7A00] block mb-2.5">
                01 / ABOUT ME
              </span>
              <h2 className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-medium tracking-[-0.04em] leading-[0.9] text-white">
                ABOUT
              </h2>
              <div className="flex items-center gap-3 mt-1">
                <span className="inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-full border-[2px] border-white/80 text-sm sm:text-xl font-light text-white">
                  ©
                </span>
                <span className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-semibold tracking-[-0.04em] leading-[0.9] text-white">
                  ME
                </span>
              </div>
            </motion.div>

            <div className="space-y-3.5 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
              <p className="text-white text-base sm:text-lg font-medium leading-snug">
                {EDITOR_PROFILE.aboutHeadline}
              </p>
              {EDITOR_PROFILE.aboutBio.map((p, i) => (
                <p key={i} className="text-neutral-400">
                  {p}
                </p>
              ))}
            </div>

            {/* Honest Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1">
              {EDITOR_PROFILE.highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-3 sm:p-3.5 rounded-xl border border-white/12 bg-[#070707] hover:border-[#FF6B00]/55 transition-colors"
                >
                  <div className="text-[10px] font-mono-tech uppercase tracking-wider text-neutral-500">
                    {item.label}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white mt-1">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Resume Download + Contact Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <a
                href={EDITOR_PROFILE.resumePath}
                download={EDITOR_PROFILE.resumeFileName}
                className="orange-pill px-7 py-3 inline-flex items-center justify-center gap-2.5 text-sm font-medium text-white hover:scale-[1.03] active:scale-[0.98] transition-transform"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-full border border-white/25 inline-flex items-center justify-center gap-2 text-sm text-white hover:border-[#FF6B00] hover:text-[#FF7A00] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>
        </div>

        {/* Real Experience, Freelance & Education Cards */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-white/10">
          <div className="flex items-center justify-between mb-6 sm:mb-7">
            <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#FF7A00]">
              INTERNSHIP · FREELANCE · EDUCATION
            </span>
            <span className="hidden sm:inline font-mono-tech text-[11px] text-neutral-500">
              MY BACKGROUND
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {EDITOR_PROFILE.journey.map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-5 sm:p-6 rounded-2xl border border-white/12 bg-[#070707] hover:border-[#FF6B00]/60 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/12 font-mono-tech text-[10px] uppercase tracking-wider text-neutral-200">
                      {getTagIcon(item.tag)}
                      {item.tag}
                    </span>
                    <span className="font-mono-tech text-[10px] text-neutral-500">
                      {item.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-white leading-snug">{item.role}</h3>
                    <p className="text-xs font-medium text-[#FF8A3D] mt-0.5">{item.organization}</p>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
