import { motion } from 'framer-motion';
import { EMOTION_ORDER, EMOTIONS, type EmotionId } from '../data/slides';

interface EmotionDeckStripProps {
  onOpenEmotionSlide: (slideId: string) => void;
}

const EMOTION_TARGETS: Record<EmotionId, { slideId: string; topic: string }> = {
  anger: { slideId: 'fip', topic: 'FIP & Kamda' },
  disgust: { slideId: 'fpbs', topic: 'FPBS & MIPA' },
  joy: { slideId: 'fakultas-intro', topic: 'Fakultas & Olahraga' },
  anxiety: { slideId: 'jalur-masuk-jadwal', topic: 'Jadwal 2027' },
  sadness: { slideId: 'fpsd', topic: 'Seni & Q&A' },
  fear: { slideId: 'kamda-tasikmalaya', topic: 'Kamda Tasik' },
  envy: { slideId: 'apa-itu-imt', topic: 'Apa Itu IMT?' },
};

export function EmotionDeckStrip({ onOpenEmotionSlide }: EmotionDeckStripProps) {
  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-4 mb-2.5 px-1">
        <div>
          <h2 className="font-display text-base sm:text-lg font-bold text-white">
            Pilih Kartu Emosi untuk Mulai
          </h2>
          <p className="text-xs text-white/70">
            Setiap karakter memandu bagian khusus presentasi UPI · GTS 2027
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {EMOTION_ORDER.map((emotionId, idx) => {
          const meta = EMOTIONS[emotionId];
          const target = EMOTION_TARGETS[emotionId];
          const isJoyPeek = emotionId === 'joy';

          return (
            <motion.button
              key={emotionId}
              type="button"
              onClick={() => onOpenEmotionSlide(target.slideId)}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: idx * 0.05,
                type: 'spring',
                stiffness: 260,
                damping: 22,
              }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group relative h-44 sm:h-48 lg:h-[196px] rounded-2xl overflow-hidden flex flex-col justify-end p-3 text-left cursor-pointer shadow-xl"
              style={{
                backgroundColor: meta.surfaceHex,
                color: meta.inkHex,
              }}
            >
              {/* Soft glossy top sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-black/20"
              />

              {/* Character cutout */}
              <img
                src={meta.cardImage}
                alt={`Karakter ${meta.name}`}
                className={`pointer-events-none absolute left-1/2 -translate-x-1/2 object-contain transition-transform duration-300 group-hover:scale-105 ${
                  isJoyPeek
                    ? 'top-0 w-[86%] max-h-[68%]'
                    : 'bottom-12 w-[92%] max-h-[72%]'
                }`}
              />

              {/* Card caption */}
              <div className="relative z-10 mt-auto">
                <p className="font-display text-lg font-extrabold leading-tight">
                  {meta.name}
                </p>
                <p
                  className="text-xs font-semibold opacity-85 truncate"
                >
                  {target.topic}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
