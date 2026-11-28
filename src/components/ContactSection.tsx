import { useState, useRef, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Copy,
  Check,
  ArrowUpRight,
  Send,
  Download,
  Phone,
  Volume2,
  VolumeX,
  Instagram,
  Github,
  Mail,
} from 'lucide-react';
import { EDITOR_PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleSound = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EDITOR_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-black pt-16 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-10 lg:px-16 overflow-hidden border-t border-white/10"
    >
      {/* Full-Bleed Horizontal 1080p HD Nature Cinematography Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          src="/videos/footer-bg-hd.mp4"
          poster="/media/footer-bg-poster.jpg"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          className="w-full h-full object-cover scale-[1.01]"
        />

        {/* Smooth top blend from pure black + readable dark film veil */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black via-black/55 to-black/88"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.72) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Personal Contact Info & Resume Download */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="select-none"
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF7A00] block mb-2.5 drop-shadow">
                04 / CONTACT &amp; RESUME
              </span>
              <h2 className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-medium tracking-[-0.04em] leading-[0.9] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.75)]">
                GET IN
              </h2>
              <div className="flex items-center gap-3 mt-1">
                <span className="inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-full border-[2px] border-white/85 bg-black/40 backdrop-blur-sm text-sm sm:text-xl font-light text-white">
                  ©
                </span>
                <span className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-semibold tracking-[-0.04em] leading-[0.9] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.75)]">
                  TOUCH
                </span>
              </div>
            </motion.div>

            <p className="text-sm text-white/85 leading-relaxed max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Looking for a video editor for your Reels, Product Ads, or a junior editing role?
              Feel free to reach out or download my resume below.
            </p>

            {/* Prominent Resume Download Button */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={EDITOR_PROFILE.resumePath}
                download={EDITOR_PROFILE.resumeFileName}
                className="w-full sm:w-auto orange-pill px-7 py-3 inline-flex items-center justify-center gap-2.5 text-sm font-medium text-white hover:scale-[1.03] active:scale-[0.98] transition-transform"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>

            {/* Direct Email & Phone */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={`mailto:${EDITOR_PROFILE.email}`}
                  className="text-sm sm:text-lg font-medium text-white hover:text-[#FF7A00] transition-colors underline decoration-white/40 underline-offset-4 drop-shadow break-all"
                >
                  {EDITOR_PROFILE.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/30 bg-black/55 backdrop-blur-md text-xs font-mono-tech text-white hover:border-[#FF6B00] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={`tel:${EDITOR_PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-sm text-white/85 hover:text-[#FF7A00] transition-colors drop-shadow"
              >
                <Phone className="w-4 h-4 text-[#FF7A00]" />
                <span>{EDITOR_PROFILE.phone}</span>
              </a>
            </div>

            {/* Modern Stylish Glass Social Links */}
            <div className="space-y-2.5 max-w-md pt-2">
              {EDITOR_PROFILE.socials.map((social) => {
                const isIg = social.label === 'Instagram';
                const isGh = social.label === 'GitHub';
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                    className="group relative rounded-2xl p-3.5 border border-white/15 bg-black/55 backdrop-blur-xl hover:border-[#FF6B00]/75 hover:bg-black/75 transition-all duration-300 flex items-center justify-between gap-3 overflow-hidden shadow-[0_12px_35px_rgba(0,0,0,0.45)]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center border border-white/15 transition-all duration-300 group-hover:scale-105 ${
                          isIg
                            ? 'bg-gradient-to-br from-[#F58529]/25 via-[#DD2A7B]/25 to-[#8134AF]/25 text-pink-300 group-hover:border-pink-400/60'
                            : isGh
                              ? 'bg-white/[0.08] text-white group-hover:border-white/40'
                              : 'bg-[#FF5500]/20 text-[#FF8A3D] group-hover:border-[#FF6B00]/70'
                        }`}
                      >
                        {isIg ? (
                          <Instagram className="w-4 h-4" />
                        ) : isGh ? (
                          <Github className="w-4 h-4" />
                        ) : (
                          <Mail className="w-4 h-4" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="text-xs font-semibold tracking-wide text-white group-hover:text-[#FF8A3D] transition-colors">
                          {social.label}
                        </div>
                        <div className="text-[11px] font-mono-tech text-neutral-300 truncate">
                          {social.handle}
                        </div>
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-full shrink-0 bg-white/[0.05] border border-white/12 flex items-center justify-center text-neutral-300 group-hover:bg-[#FF4D00] group-hover:border-[#FF7A00] group-hover:text-white transition-all">
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Modern Rounded Frosted Glass Personal Contact Form */}
          <div className="lg:col-span-6 rounded-[22px] sm:rounded-[24px] border border-white/20 bg-black/60 backdrop-blur-xl p-5 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full orange-orb mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white">Message Sent</h3>
                <p className="text-sm text-neutral-300 max-w-sm mx-auto">
                  Thanks {name}! I will get back to you at{' '}
                  <span className="text-white break-all">{email}</span> soon.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-2 px-5 py-2 rounded-full border border-white/30 text-xs font-mono-tech uppercase text-white hover:border-[#FF6B00] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Send a Message</h3>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono-tech uppercase tracking-wider text-neutral-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl px-3.5 py-2.5 bg-black/65 border border-white/20 text-base sm:text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#FF6B00] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono-tech uppercase tracking-wider text-neutral-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl px-3.5 py-2.5 bg-black/65 border border-white/20 text-base sm:text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#FF6B00] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-mono-tech uppercase tracking-wider text-neutral-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the video edit or role you have in mind..."
                    className="w-full rounded-xl px-3.5 py-2.5 bg-black/65 border border-white/20 text-base sm:text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#FF6B00] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full orange-pill py-3.5 px-6 flex items-center justify-center gap-2 text-sm font-medium text-white hover:scale-[1.01] active:scale-[0.99] transition-transform cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom Bar + Footer Video Audio Toggle */}
        <footer className="mt-12 sm:mt-16 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] font-mono-tech text-white/75">
          <span>© 2026 {EDITOR_PROFILE.fullName} — VIDEO EDITOR PORTFOLIO</span>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span>{EDITOR_PROFILE.location}</span>
            <button
              onClick={toggleSound}
              aria-label={isMuted ? 'Unmute footer video' : 'Mute footer video'}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/25 text-white hover:border-[#FF6B00] transition-colors cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3 h-3 text-neutral-300" />
                  <span>Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3 h-3 text-[#FF7A00]" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
