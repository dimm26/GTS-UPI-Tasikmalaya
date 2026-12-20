import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Play,
  X,
} from 'lucide-react';
import { DECK_SLIDES, EMOTIONS, type DeckSlide } from './data/slides';
import { stepSlideIndex } from './utils/deckLogic';
import { AmbientOrbs } from './components/AmbientOrbs';
import { TopNav } from './components/TopNav';
import { VoiceConsole } from './components/VoiceConsole';
import { EmotionDeckStrip } from './components/EmotionDeckStrip';
import { Lightbox, type LightboxPayload } from './components/Lightbox';
import {
  AboutImtView,
  FacultiesIntroView,
  FacultyDetailView,
  FacilitiesView,
  JalurScheduleView,
  JalurTracksView,
  KamdaView,
  QaView,
  ScholarshipsView,
  ThanksView,
} from './components/SlideViews';

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    const params = new URLSearchParams(window.location.search);
    const target = params.get('slide');
    if (target) {
      const idx = DECK_SLIDES.findIndex((s) => s.id === target);
      if (idx !== -1) return idx;
      const num = Number(target);
      if (!Number.isNaN(num) && num >= 1 && num <= DECK_SLIDES.length) {
        return num - 1;
      }
    }
    return 0;
  });

  const [autoSpeak, setAutoSpeak] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);

  const currentSlide = DECK_SLIDES[slideIndex];
  const prevSlide = DECK_SLIDES[stepSlideIndex(slideIndex, -1, DECK_SLIDES.length)];
  const nextSlide = DECK_SLIDES[stepSlideIndex(slideIndex, 1, DECK_SLIDES.length)];
  const emotionMeta = EMOTIONS[currentSlide.emotion];

  const charRef = useRef<HTMLImageElement>(null);
  const clipStripRef = useRef<HTMLDivElement>(null);

  const goToIndex = useCallback((nextIdx: number) => {
    setSlideIndex(nextIdx);
  }, []);

  const goToSlideId = useCallback((slideId: string) => {
    const idx = DECK_SLIDES.findIndex((s) => s.id === slideId);
    if (idx !== -1) {
      setSlideIndex(idx);
    }
  }, []);

  const handleStep = useCallback((delta: number) => {
    setSlideIndex((prev) => stepSlideIndex(prev, delta, DECK_SLIDES.length));
  }, []);

  // GSAP entrance micro-bounce on the active slide character cutout.
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !charRef.current) return;

    const anim = gsap.fromTo(
      charRef.current,
      { y: currentSlide.characterPlacement === 'peek-top' ? -24 : 26, scale: 0.9, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)' }
    );
    return () => {
      anim.kill();
    };
  }, [currentSlide.id, currentSlide.characterPlacement]);

  // Keep active thumbnail visible horizontally inside the clip strip without scrolling the whole page vertically.
  useEffect(() => {
    const strip = clipStripRef.current;
    if (!strip) return;
    const activeBtn = strip.querySelector<HTMLElement>('[data-active-clip="true"]');
    if (activeBtn) {
      const targetLeft =
        activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [slideIndex]);

  // Keyboard navigation (ArrowLeft / ArrowRight / Escape).
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxItem) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isTyping) return;

      if (e.key === 'ArrowRight') {
        handleStep(1);
      } else if (e.key === 'ArrowLeft') {
        handleStep(-1);
      } else if (e.key === 'Escape' && slideIndex !== 0) {
        goToIndex(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleStep, goToIndex, lightboxItem, slideIndex]);

  const renderedSlideBody = useMemo(() => {
    const shared = {
      slide: currentSlide,
      onNavigateSlideId: goToSlideId,
      onOpenLightbox: setLightboxItem,
    };
    switch (currentSlide.kind) {
      case 'about':
        return <AboutImtView {...shared} />;
      case 'faculties-intro':
        return <FacultiesIntroView {...shared} />;
      case 'faculty':
        return <FacultyDetailView {...shared} />;
      case 'kamda-single':
      case 'kamda-pair':
        return <KamdaView {...shared} />;
      case 'facilities':
        return <FacilitiesView {...shared} />;
      case 'jalur-schedule':
        return <JalurScheduleView />;
      case 'jalur-tracks':
        return <JalurTracksView {...shared} />;
      case 'scholarships':
        return <ScholarshipsView {...shared} />;
      case 'qa':
        return <QaView />;
      case 'thanks':
        return <ThanksView {...shared} />;
      default:
        return null;
    }
  }, [currentSlide, goToSlideId]);

  const isCover = currentSlide.kind === 'cover';
  const isThanks = currentSlide.kind === 'thanks';

  const getEmotionLabelColor = (slide: DeckSlide) => EMOTIONS[slide.emotion].inkHex;

  return (
    <div className="hq-canvas relative min-h-screen flex flex-col overflow-x-hidden">
      <AmbientOrbs activeEmotion={currentSlide.emotion} />

      <TopNav currentSlide={currentSlide} onNavigateSlideId={goToSlideId} />

      <main className="relative z-10 flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-8 py-4 sm:py-4 flex flex-col gap-4">
        <AnimatePresence mode="wait">
          {isCover ? (
            /* ===== COVER / DISNEY+ INSIDE OUT 2 HERO + EMOTION DECK ===== */
            <motion.section
              key="cover-stage"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-5"
            >
              {/* Split Hero Stage */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center gap-4 lg:pr-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/assets/gts/logo-upi-nav.png"
                      alt="Logo Universitas Pendidikan Indonesia"
                      className="h-7 sm:h-8 object-contain"
                    />
                    <span className="text-white/35" aria-hidden="true">·</span>
                    <img
                      src="/assets/gts/logo-imt.png"
                      alt="Logo Ikatan Mahasiswa Tasikmalaya"
                      className="h-9 sm:h-10 object-contain"
                    />
                    <span className="text-white/35" aria-hidden="true">·</span>
                    <img
                      src="/assets/aistudio/Salinan_dari_GTS_2027__1__d5f77119.png"
                      alt="Logo GTS 2027"
                      className="h-9 sm:h-10 object-contain rounded-lg"
                    />
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.6rem] font-extrabold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
                    Universitas Pendidikan{' '}
                    <span className="text-[#f6dc35]">Indonesia</span>
                  </h1>

                  <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                    Presentasi interaktif <strong className="text-white">GTS 2027</strong>{' '}
                    persembahan <strong className="text-white">Ikatan Mahasiswa Tasikmalaya</strong>.
                    Kenali 9 fakultas, 5 kampus daerah, fasilitas, jadwal resmi SNBP &amp;
                    UTBK-SNBT 2027, serta beasiswa ditemani suara karakter emosi.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => goToSlideId('apa-itu-imt')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f6dc35] text-[#1b1236] font-extrabold text-sm hover:bg-[#ffe85e] transition-colors shadow-lg cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      Mulai Presentasi
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSlideId('jalur-masuk-jadwal')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors cursor-pointer"
                    >
                      Jadwal SNBP 2027
                    </button>
                  </div>

                  {/* Hero Voice Console */}
                  <div className="pt-1">
                    <VoiceConsole
                      slide={currentSlide}
                      autoSpeak={autoSpeak}
                      onToggleAutoSpeak={() => setAutoSpeak((prev) => !prev)}
                      compact
                    />
                  </div>
                </div>

                {/* Right: Inside Out 2 Headquarters Cast Artwork */}
                <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-2xl min-h-[250px] sm:min-h-[300px] lg:min-h-[320px] flex items-end bg-[#1d143b]">
                  <img
                    src="/assets/gts/bg-headquarters.jpg"
                    alt="Para karakter emosi Inside Out 2 di ruang kendali"
                    className="absolute inset-0 w-full h-full object-cover object-left"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#160e2e]/85 via-transparent to-[#160e2e]/15"
                  />
                  <img
                    ref={charRef}
                    src="/assets/gts/char-envy-peek.png"
                    alt="Karakter Envy menyapa"
                    className="hidden sm:block absolute bottom-2 right-3 w-24 lg:w-28 object-contain drop-shadow-2xl"
                  />
                  <div className="relative z-10 p-5 flex items-end justify-between w-full">
                    <div>
                      <img
                        src="/assets/gts/logo-upi-nav.png"
                        alt="UPI The Education University"
                        className="h-9 sm:h-10 object-contain mb-1.5"
                      />
                      <p className="text-xs sm:text-sm font-semibold text-white/85 tabular-nums">
                        23 Slide · 9 Fakultas · 5 Kamda · 158 Program Studi
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Iconic Inside Out 2 Vertical Emotion Deck Carousel */}
              <EmotionDeckStrip onOpenEmotionSlide={goToSlideId} />
            </motion.section>
          ) : isThanks ? (
            /* ===== FINALE THANK YOU SLIDE (Multi-color emotion columns) ===== */
            <motion.section
              key="thanks-stage"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-4"
            >
              <ThanksView
                slide={currentSlide}
                onNavigateSlideId={goToSlideId}
                onOpenLightbox={setLightboxItem}
              />
              <VoiceConsole
                slide={currentSlide}
                autoSpeak={autoSpeak}
                onToggleAutoSpeak={() => setAutoSpeak((prev) => !prev)}
              />
            </motion.section>
          ) : (
            /* ===== EXPANDED MORPH SLIDE STAGE (Matching Disney+ Inside Out 2 Reference) ===== */
            <motion.section
              key={currentSlide.id}
              initial={{ opacity: 0, x: 24, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -24, scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="flex flex-col gap-4"
            >
              {/* Main Morph Container with Left Vertical Rotated Emotion Rail */}
              <div
                className="relative rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[480px]"
                style={{
                  backgroundColor: emotionMeta.surfaceHex,
                  color: getEmotionLabelColor(currentSlide),
                }}
              >
                {/* Top-right gloss */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/22 via-transparent to-black/18"
                />

                {/* Left Vertical Emotion Rail (desktop) */}
                <aside
                  aria-label="Navigasi rel slide"
                  className="hidden md:flex flex-col items-center justify-between w-14 shrink-0 py-4 bg-black/22 text-white relative z-10"
                >
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label={`Slide sebelumnya: ${prevSlide.shortTitle}`}
                    className="flex flex-col items-center gap-2 hover:text-[#f6dc35] transition-colors cursor-pointer"
                  >
                    <ChevronUp className="w-5 h-5" />
                    <span className="vertical-rail-label text-[11px] font-semibold opacity-80 max-h-24 truncate">
                      {prevSlide.shortTitle}
                    </span>
                  </button>

                  <div className="flex flex-col items-center gap-2">
                    <span className="vertical-rail-label font-display text-sm font-extrabold tracking-wide max-h-36 truncate">
                      {emotionMeta.name} · {currentSlide.slideNumber}/23
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label={`Slide berikutnya: ${nextSlide.shortTitle}`}
                    className="flex flex-col items-center gap-2 hover:text-[#f6dc35] transition-colors cursor-pointer"
                  >
                    <span className="vertical-rail-label text-[11px] font-semibold opacity-80 max-h-24 truncate">
                      {nextSlide.shortTitle}
                    </span>
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </aside>

                {/* Main Panel Content */}
                <div className="relative z-10 flex-1 p-5 sm:p-7 flex flex-col gap-5">
                  {/* Slide Header Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4 min-w-0">
                      {/* Character Avatar on Desktop */}
                      <div className="hidden sm:flex items-center justify-center w-20 h-20 lg:w-24 lg:h-24 shrink-0 relative">
                        <img
                          ref={charRef}
                          src={currentSlide.characterImage}
                          alt={`Karakter ${emotionMeta.name}`}
                          className={`w-full h-full object-contain drop-shadow-xl ${
                            currentSlide.characterPlacement === 'peek-top'
                              ? 'object-top'
                              : 'object-bottom'
                          }`}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-bold opacity-80 tabular-nums">
                          Slide {currentSlide.slideNumber} dari {DECK_SLIDES.length} ·{' '}
                          {currentSlide.category} · Dipandu {emotionMeta.name}
                        </p>
                        <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight [text-wrap:balance]">
                          {currentSlide.title}
                        </h1>
                        {currentSlide.subtitle && (
                          <p className="text-sm sm:text-base font-medium opacity-85 mt-0.5">
                            {currentSlide.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => goToIndex(0)}
                      aria-label="Tutup slide dan kembali ke beranda"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/25 hover:bg-black/40 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                      Tutup
                    </button>
                  </div>

                  {/* Interactive Slide Body */}
                  <div className="flex-1">{renderedSlideBody}</div>

                  {/* Emotion Voice Narration Bar on every slide */}
                  <VoiceConsole
                    slide={currentSlide}
                    autoSpeak={autoSpeak}
                    onToggleAutoSpeak={() => setAutoSpeak((prev) => !prev)}
                  />
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Bottom Horizontal Clip Thumbnail Strip + Prev/Next Controls */}
        <section
          aria-label="Daftar seluruh slide"
          className="mt-auto pt-1 flex flex-col gap-2.5"
        >
          <div className="flex items-center justify-between gap-3 px-1">
            <p className="text-xs font-semibold text-white/75 tabular-nums">
              Navigasi Slide ({slideIndex + 1}/{DECK_SLIDES.length}) · Tekan panah kiri/kanan keyboard
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Slide sebelumnya"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Slide berikutnya"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={clipStripRef}
            className="deck-scroll flex items-center gap-2.5 overflow-x-auto pb-2 px-0.5"
          >
            {DECK_SLIDES.map((slide, idx) => {
              const active = idx === slideIndex;
              const sMeta = EMOTIONS[slide.emotion];
              return (
                <button
                  key={slide.id}
                  type="button"
                  data-active-clip={active ? 'true' : undefined}
                  onClick={() => goToIndex(idx)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative shrink-0 w-32 sm:w-36 rounded-xl overflow-hidden text-left transition-all cursor-pointer ${
                    active
                      ? 'ring-2 ring-[#f6dc35] scale-[1.03] shadow-lg'
                      : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <div
                    className="relative h-16 w-full overflow-hidden flex items-center justify-center"
                    style={{ backgroundColor: sMeta.surfaceHex }}
                  >
                    <img
                      src={slide.thumbnailImage}
                      alt=""
                      className={`w-full h-full ${
                        slide.thumbnailImage.includes('char-')
                          ? 'object-contain p-1'
                          : 'object-cover'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute bottom-1 left-2 right-2 text-[11px] font-bold text-white truncate tabular-nums">
                      {slide.slideNumber}. {slide.shortTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
