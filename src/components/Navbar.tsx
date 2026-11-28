import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { EDITOR_PROFILE } from '../data/portfolioData';

export function Navbar() {
  const [activeNav, setActiveNav] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'About Me' },
    { id: 'works', label: 'Selected Works' },
    { id: 'tools', label: 'Tools' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const sections = ['hero', 'about', 'works', 'tools', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveNav(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3 sm:py-4 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3">
        {/* Brand */}
        <a href="#hero" className="group flex flex-col leading-tight min-w-0">
          <span className="text-sm font-semibold tracking-wide text-white group-hover:text-[#FF6B00] transition-colors truncate">
            {EDITOR_PROFILE.fullName}
          </span>
          <span className="text-[10px] sm:text-[11px] text-neutral-400 truncate">
            {EDITOR_PROFILE.role}
          </span>
        </a>

        {/* Center Links */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-4 py-1.5 rounded-full text-xs tracking-wide transition-all ${isActive
                    ? 'bg-gradient-to-r from-[#FF3D00] to-[#FF7A00] text-white font-medium'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Resume Download CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={EDITOR_PROFILE.resumePath}
            download={EDITOR_PROFILE.resumeFileName}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full border border-white/30 bg-white/[0.04] text-xs font-medium text-white hover:border-[#FF6B00] hover:bg-[#FF5500]/15 transition-all"
          >
            <Download className="w-3.5 h-3.5 text-[#FF7A00]" />
            <span>Resume</span>
          </a>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-full border border-white/20 bg-white/[0.03] flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1.5"
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 text-sm rounded-xl transition-colors ${isActive
                    ? 'bg-gradient-to-r from-[#FF3D00]/25 to-[#FF7A00]/15 border border-[#FF6B00]/50 text-white font-medium'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
