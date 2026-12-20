import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DeckSlide } from '../data/slides';
import { NAV_SECTIONS } from '../data/slides';

interface TopNavProps {
  currentSlide: DeckSlide;
  onNavigateSlideId: (slideId: string) => void;
}

export function TopNav({ currentSlide, onNavigateSlideId }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (slideId: string) => {
    setMobileOpen(false);
    onNavigateSlideId(slideId);
  };

  return (
    <header className="relative z-40 w-full px-4 sm:px-8 py-3.5 border-b border-white/10 bg-[#181031]/95">
      <div className="mx-auto max-w-[1380px] flex items-center justify-between gap-6">
        {/* Zone 1: Clean single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('cover')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group cursor-pointer"
        >
          <img
            src="/assets/aistudio/Salinan_dari_GTS_2027__1__d5f77119.png"
            alt="Logo GTS 2027"
            className="w-8 h-8 object-contain rounded-md"
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-white group-hover:text-[#f6dc35] transition-colors whitespace-nowrap shrink-0">
            GTS 2027 · IMT UPI
          </span>
        </button>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive =
              item.matchCategories.includes(currentSlide.category) &&
              !(item.targetSlideId === 'cover' && currentSlide.id === 'terimakasih');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelect(item.targetSlideId)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#f6dc35]' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#f6dc35] rounded-full"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('qa')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-bold tracking-wide bg-[#f6dc35] text-[#1b1236] hover:bg-[#ffe85e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tanya Q&amp;A
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden mt-3 pt-3 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2"
          >
            {NAV_SECTIONS.map((item) => {
              const isActive = item.matchCategories.includes(currentSlide.category);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleSelect(item.targetSlideId)}
                  className={`px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#f6dc35] text-[#1b1236]'
                      : 'bg-white/5 text-white/90 hover:bg-white/12'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('qa')}
              className="sm:hidden px-3 py-2.5 rounded-lg text-left text-sm font-bold bg-[#f6dc35]/20 text-[#f6dc35] border border-[#f6dc35]/30 cursor-pointer"
            >
              Tanya Q&amp;A
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
