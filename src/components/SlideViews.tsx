import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Lock,
  Maximize2,
  MessageSquarePlus,
  Search,
  Send,
} from 'lucide-react';
import {
  DECK_SLIDES,
  EMOTION_ORDER,
  EMOTIONS,
  INITIAL_QA,
  MANDIRI_TRACKS,
  SCHOLARSHIPS,
  SNBP_SCHEDULE,
  SNBT_SCHEDULE,
  type DeckSlide,
  type EmotionId,
  type Jenjang,
  type ScholarshipItem,
} from '../data/slides';
import {
  countProgramsByJenjang,
  filterPrograms,
  filterScholarships,
  getAvailableJenjang,
} from '../utils/deckLogic';
import type { LightboxPayload } from './Lightbox';

interface SharedViewProps {
  slide: DeckSlide;
  onNavigateSlideId: (slideId: string) => void;
  onOpenLightbox: (item: LightboxPayload) => void;
}

export function AboutImtView({ onNavigateSlideId }: SharedViewProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 flex flex-col justify-center gap-5">
        <p className="text-base sm:text-lg leading-relaxed text-[#142a2a]/90 font-medium">
          Ikatan Mahasiswa Tasikmalaya (IMT) merupakan sebuah paguyuban mahasiswa
          daerah yang mewadahi dan menghimpun mahasiswa-mahasiswa yang berasal dari
          Tasikmalaya dan saat ini sedang menempuh pendidikan di Universitas Pendidikan
          Indonesia (UPI), baik di kampus pusat maupun di seluruh lingkungan SE-UPI Raya.
        </p>
        <p className="text-base leading-relaxed text-[#142a2a]/85">
          IMT hadir sebagai ruang kolaborasi, penguatan identitas daerah, serta sarana
          untuk mempererat tali silaturahmi antar mahasiswa Tasikmalaya melalui berbagai
          kegiatan akademik, sosial, budaya, dan kebersamaan.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateSlideId('fakultas-intro')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#114f4f] text-white font-bold text-sm hover:bg-[#0d3d3d] transition-colors cursor-pointer"
          >
            Jelajahi 9 Fakultas
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigateSlideId('kamda-tasikmalaya')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/85 text-[#114f4f] font-bold text-sm hover:bg-white transition-colors cursor-pointer"
          >
            Lihat Kamda Tasikmalaya
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 grid grid-cols-1 gap-3.5 content-center">
        <div className="rounded-2xl bg-white/85 p-5 shadow-sm flex items-center gap-4">
          <img
            src="/assets/gts/logo-imt.png"
            alt="Logo IMT"
            className="w-16 h-16 object-contain shrink-0"
          />
          <div>
            <h3 className="font-display text-lg font-extrabold text-[#114f4f]">
              Ruang Kolaborasi
            </h3>
            <p className="text-sm text-[#142a2a]/80 leading-snug">
              Menghubungkan mahasiswa Tasikmalaya dari kampus pusat Bumi Siliwangi hingga
              seluruh Kamda.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white/85 p-5 shadow-sm flex items-center gap-4">
          <img
            src="/assets/aistudio/Salinan_dari_GTS_2027__1__d5f77119.png"
            alt="Logo GTS 2027"
            className="w-16 h-16 object-contain shrink-0"
          />
          <div>
            <h3 className="font-display text-lg font-extrabold text-[#114f4f]">
              Goes To School 2027
            </h3>
            <p className="text-sm text-[#142a2a]/80 leading-snug">
              Berbagi info resmi jurusan, fasilitas, beasiswa, dan strategi masuk UPI 2027.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FacultiesIntroView({
  onNavigateSlideId,
  onOpenLightbox,
}: SharedViewProps) {
  const facultySlides = DECK_SLIDES.filter((s) => s.kind === 'faculty');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: '/assets/gts/campus-isola.jpg',
              title: 'Gedung Isola · Universitas Pendidikan Indonesia',
              caption: 'Ikon Kampus Bumi Siliwangi, Bandung',
            })
          }
          className="group relative rounded-2xl overflow-hidden shadow-lg bg-white p-2.5 text-left cursor-pointer"
        >
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
            <img
              src="/assets/gts/campus-isola.jpg"
              alt="Gedung Isola Universitas Pendidikan Indonesia"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
              <div>
                <p className="font-display text-lg font-extrabold leading-tight">
                  Gedung Isola
                </p>
                <p className="text-xs text-white/85">Kampus Bumi Siliwangi, Bandung</p>
              </div>
              <Maximize2 className="w-4 h-4 text-white/90 shrink-0" />
            </div>
          </div>
        </button>

        <div className="flex items-center justify-between text-xs font-semibold text-[#1b1433]/80 px-1 tabular-nums">
          <span>9 Fakultas Utama</span>
          <span>·</span>
          <span>130 Program Studi</span>
          <span>·</span>
          <span>5 Kampus Daerah</span>
        </div>
      </div>

      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 content-start">
        {facultySlides.map((fac) => {
          const meta = EMOTIONS[fac.emotion];
          return (
            <motion.button
              key={fac.id}
              type="button"
              onClick={() => onNavigateSlideId(fac.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="group rounded-xl bg-white/90 hover:bg-white p-3.5 text-left shadow-sm transition-shadow hover:shadow-md flex flex-col gap-1.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-lg font-extrabold text-[#1b1433]">
                  {fac.facultyCode}
                </span>
                <span
                  className="text-[11px] font-bold"
                  style={{ color: meta.deepHex }}
                >
                  {fac.programs?.length ?? 0} prodi
                </span>
              </div>
              <p className="text-xs text-[#1b1433]/75 leading-snug line-clamp-2">
                {fac.title}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function FacultyDetailView({ slide, onOpenLightbox }: SharedViewProps) {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<Jenjang | 'Semua'>('Semua');
  const allPrograms = slide.programs ?? [];
  const availableLevels = getAvailableJenjang(allPrograms);
  const counts = countProgramsByJenjang(allPrograms);
  const filtered = filterPrograms(allPrograms, query, level);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left: Building photo card */}
      <div className="lg:col-span-4 flex flex-col gap-3">
        {slide.buildingImage && (
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                src: slide.buildingImage!,
                title: `${slide.facultyCode ?? ''} · ${slide.title}`,
                caption: slide.subtitle,
              })
            }
            className="group relative rounded-2xl overflow-hidden bg-white p-2 shadow-md text-left cursor-pointer"
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <img
                src={slide.buildingImage}
                alt={`Gedung ${slide.title}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/60 text-white">
                <Maximize2 className="w-4 h-4" />
              </span>
            </div>
          </button>
        )}

        <div className="rounded-xl bg-white/90 p-3.5 text-[#1b1433] shadow-sm">
          <p className="text-xs font-semibold text-[#1b1433]/65 mb-2">
            Ringkasan Jenjang
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-bold tabular-nums">
            {availableLevels.map((lvl) => (
              <span key={lvl}>
                {lvl}: {counts[lvl]}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Filterable program studi table */}
      <div className="lg:col-span-8 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <label htmlFor={`search-${slide.id}`} className="sr-only">
              Cari program studi di {slide.title}
            </label>
            <Search className="w-4 h-4 text-[#1b1433]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id={`search-${slide.id}`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama program studi..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/95 text-sm text-[#1b1433] placeholder:text-[#1b1433]/45 border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#1b1433]/30"
            />
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-xl bg-black/15"
            role="group"
            aria-label="Filter jenjang"
          >
            {(['Semua', ...availableLevels] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLevel(option)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  level === option
                    ? 'bg-white text-[#1b1433] shadow-sm'
                    : 'text-[#1b1433] hover:bg-white/40'
                }`}
                style={
                  level !== option && ['anger', 'sadness', 'fear', 'envy'].includes(slide.emotion)
                    ? { color: '#ffffff' }
                    : undefined
                }
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="smooth-scroll-panel rounded-2xl bg-white text-[#1b1433] shadow-md max-h-[340px] sm:max-h-[380px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-[#ece8f6] text-[#1b1433] text-xs font-bold shadow-[0_1px_0_rgba(27,20,51,0.1)]">
              <tr>
                <th className="py-2.5 px-3.5 w-12">No.</th>
                <th className="py-2.5 px-3.5">Program Studi</th>
                <th className="py-2.5 px-3.5 w-24 text-right">Jenjang</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1b1433]/10 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-[#1b1433]/60">
                    Tidak ada program studi yang cocok dengan pencarianmu.
                  </td>
                </tr>
              ) : (
                filtered.map((item, idx) => (
                  <tr
                    key={`${item.name}-${item.jenjang}-${item.no}`}
                    className="hover:bg-[#f4f1fa]"
                  >
                    <td className="py-2.5 px-3.5 tabular-nums text-[#1b1433]/60 font-medium">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-3.5 font-semibold text-[#1b1433]">
                      {item.name}
                    </td>
                    <td className="py-2.5 px-3.5 text-right font-mono text-xs font-semibold text-[#1b1433]/75 tabular-nums">
                      {item.jenjang}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function KamdaView({ slide, onOpenLightbox }: SharedViewProps) {
  const campuses = slide.campuses ?? [];
  const isPair = campuses.length > 1;

  return (
    <div
      className={`grid grid-cols-1 ${
        isPair ? 'lg:grid-cols-2' : 'lg:grid-cols-12'
      } gap-5 items-start`}
    >
      {campuses.map((campus) => (
        <div
          key={campus.name}
          className={
            isPair
              ? 'rounded-2xl bg-white/95 text-[#1b1433] p-4 shadow-md flex flex-col gap-3.5'
              : 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start'
          }
        >
          <div className={isPair ? '' : 'lg:col-span-5'}>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: campus.image,
                  title: campus.name,
                  caption: `Kota/Wilayah: ${campus.city}`,
                })
              }
              className="group relative w-full rounded-xl overflow-hidden bg-white shadow-sm block text-left cursor-pointer"
            >
              <div
                className={`relative ${
                  isPair ? 'aspect-[16/10]' : 'aspect-[4/3]'
                } overflow-hidden rounded-xl`}
              >
                <img
                  src={campus.image}
                  alt={campus.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between text-white">
                  <div>
                    <p className="font-display font-bold text-base leading-tight">
                      {campus.name}
                    </p>
                    <p className="text-xs text-white/85">{campus.city}</p>
                  </div>
                  <Maximize2 className="w-4 h-4 shrink-0" />
                </div>
              </div>
            </button>
          </div>

          <div
            className={
              isPair
                ? 'overflow-hidden rounded-xl border border-[#1b1433]/10'
                : 'lg:col-span-7 overflow-hidden rounded-2xl bg-white/95 text-[#1b1433] shadow-md'
            }
          >
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#ece8f6] text-[#1b1433] text-xs font-bold">
                <tr>
                  <th className="py-2.5 px-3.5 w-11">No.</th>
                  <th className="py-2.5 px-3.5">Program Studi</th>
                  <th className="py-2.5 px-3.5 w-20 text-right">Jenjang</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1b1433]/10 text-sm">
                {campus.programs.map((prog) => (
                  <tr
                    key={`${campus.name}-${prog.name}-${prog.jenjang}`}
                    className="hover:bg-[#f4f1fa] transition-colors"
                  >
                    <td className="py-2 px-3.5 tabular-nums text-[#1b1433]/60 font-medium">
                      {prog.no}
                    </td>
                    <td className="py-2 px-3.5 font-semibold text-[#1b1433]">
                      {prog.name}
                    </td>
                    <td className="py-2 px-3.5 text-right font-mono text-xs font-semibold text-[#1b1433]/75 tabular-nums">
                      {prog.jenjang}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FacilitiesView({ slide, onOpenLightbox }: SharedViewProps) {
  const items = slide.facilities ?? [];

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 ${
        items.length <= 5 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
      } gap-3.5`}
    >
      {items.map((fac) => (
        <motion.button
          key={fac.name}
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: fac.image,
              title: fac.name,
              caption: fac.note,
            })
          }
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
          className="group rounded-2xl overflow-hidden bg-white/95 text-[#1b1433] shadow-md text-left flex flex-col cursor-pointer"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1e153c]">
            <img
              src={fac.image}
              alt={fac.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-4 h-4" />
            </span>
          </div>
          <div className="p-3 flex flex-col gap-0.5">
            <h3 className="font-display text-sm sm:text-base font-extrabold leading-tight">
              {fac.name}
            </h3>
            <p className="text-xs text-[#1b1433]/70 line-clamp-2">{fac.note}</p>
          </div>
        </motion.button>
      ))}
    </div>
  );
}

export function JalurScheduleView() {
  const [tab, setTab] = useState<'both' | 'snbp' | 'snbt'>('both');

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/15"
          role="tablist"
          aria-label="Pilih jadwal seleksi 2027"
        >
          {[
            { id: 'both', label: 'Semua Jadwal' },
            { id: 'snbp', label: 'SNBP 2027' },
            { id: 'snbt', label: 'UTBK-SNBT 2027' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id as 'both' | 'snbp' | 'snbt')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'bg-white text-[#1b1433] shadow-sm'
                  : 'text-[#1b1108]/80 hover:bg-white/40'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-bold text-[#1b1108]/75 tabular-nums">
          Sorotan kuning menandai jadwal penting utama
        </span>
      </div>

      <div
        className={`grid grid-cols-1 ${
          tab === 'both' ? 'xl:grid-cols-2' : 'max-w-3xl'
        } gap-4`}
      >
        {(tab === 'both' || tab === 'snbp') && (
          <div className="rounded-2xl bg-white/95 text-[#1b1433] shadow-md overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-[#1d4ed8] text-white flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold">
                Jadwal Resmi SNBP 2027
              </h3>
              <span className="text-xs font-semibold opacity-90">8 Tahap</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#eff6ff] text-[#1e3a8a] text-xs font-bold">
                  <tr>
                    <th className="py-2 px-3 w-10">No</th>
                    <th className="py-2 px-3">Tanggal</th>
                    <th className="py-2 px-3">Kegiatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1b1433]/10">
                  {SNBP_SCHEDULE.map((row) => (
                    <tr
                      key={row.no}
                      className={row.highlight ? 'bg-[#fef08a]/70 font-bold' : ''}
                    >
                      <td className="py-2 px-3 tabular-nums text-[#1b1433]/65">
                        {row.no}
                      </td>
                      <td className="py-2 px-3 font-mono text-xs tabular-nums whitespace-nowrap">
                        {row.date}
                      </td>
                      <td className="py-2 px-3">{row.event}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-2.5 bg-[#eff6ff] text-xs text-[#1e3a8a] font-medium">
              Tips: Pastikan akun SNPMB siswamu sudah simpan permanen sebelum daftar SNBP, ya!
            </div>
          </div>
        )}

        {(tab === 'both' || tab === 'snbt') && (
          <div className="rounded-2xl bg-white/95 text-[#1b1433] shadow-md overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-[#0f766e] text-white flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold">
                Jadwal Resmi UTBK-SNBT 2027
              </h3>
              <span className="text-xs font-semibold opacity-90">7 Tahap</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#f0fdfa] text-[#115e59] text-xs font-bold">
                  <tr>
                    <th className="py-2 px-3 w-10">No</th>
                    <th className="py-2 px-3">Tanggal</th>
                    <th className="py-2 px-3">Kegiatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1b1433]/10">
                  {SNBT_SCHEDULE.map((row) => (
                    <tr
                      key={row.no}
                      className={row.highlight ? 'bg-[#fef08a]/70 font-bold' : ''}
                    >
                      <td className="py-2 px-3 tabular-nums text-[#1b1433]/65">
                        {row.no}
                      </td>
                      <td className="py-2 px-3 font-mono text-xs tabular-nums whitespace-nowrap">
                        {row.date}
                      </td>
                      <td className="py-2 px-3">
                        <div>{row.event}</div>
                        {row.note && (
                          <div className="text-[11px] font-normal text-[#1b1433]/65">
                            {row.note}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-2.5 bg-[#f0fdfa] text-xs text-[#115e59] font-medium">
              Tips: Catat tanggalnya, jangan sampai kelewat!
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function JalurTracksView({ onNavigateSlideId }: SharedViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3.5">
        {MANDIRI_TRACKS.map((track) => (
          <motion.div
            key={track.number}
            whileHover={{ x: 4 }}
            className="rounded-2xl bg-white/95 text-[#1b1433] p-5 shadow-md flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-display text-2xl font-extrabold shrink-0"
              style={{ backgroundColor: track.accent, color: track.accent === '#3b82d6' ? '#ffffff' : '#1b1433' }}
            >
              {track.number}
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-extrabold">{track.title}</h3>
              <p className="text-sm sm:text-base text-[#1b1433]/80 leading-relaxed">
                {track.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onNavigateSlideId('beasiswa')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#4b2784] font-bold text-sm hover:bg-[#f6dc35] hover:text-[#1b1433] transition-colors cursor-pointer"
        >
          Lihat Daftar Beasiswa
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function ScholarshipsView({ onOpenLightbox }: SharedViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ScholarshipItem['category'] | 'Semua'>('Semua');
  const filtered = filterScholarships(SCHOLARSHIPS, query, category);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: '/assets/aistudio/Screenshot_2026-12-20_233648_ecbe9c9f.png',
              title: 'Daftar Logo Beasiswa di UPI',
              caption: 'Beragam program beasiswa yang tersedia bagi mahasiswa UPI.',
            })
          }
          className="group relative rounded-2xl overflow-hidden bg-white p-3 shadow-md block w-full text-left cursor-pointer"
        >
          <img
            src="/assets/aistudio/Screenshot_2026-12-20_233648_ecbe9c9f.png"
            alt="Koleksi logo beasiswa UPI termasuk KIP Kuliah, Beasiswa Unggulan, Djarum, Bank Indonesia, BSI, KSE, BAZNAS"
            className="w-full h-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <p className="mt-2 text-xs text-[#1b1433]/65 flex items-center justify-between">
            <span>Klik untuk perbesar daftar logo</span>
            <Maximize2 className="w-3.5 h-3.5" />
          </p>
        </button>
      </div>

      <div className="lg:col-span-7 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[180px]">
            <label htmlFor="search-beasiswa" className="sr-only">
              Cari beasiswa
            </label>
            <Search className="w-4 h-4 text-[#1b1433]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="search-beasiswa"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama beasiswa atau penyelenggara..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/95 text-sm text-[#1b1433] placeholder:text-[#1b1433]/45 border border-black/10 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-black/15">
            {(['Semua', 'Pemerintah', 'Perbankan', 'Yayasan', 'Alumni'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === cat
                      ? 'bg-white text-[#1b1433] shadow-sm'
                      : 'text-[#1b1433]/85 hover:bg-white/45'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        <div className="smooth-scroll-panel grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
          {filtered.length === 0 ? (
            <div className="sm:col-span-2 rounded-xl bg-white/90 p-6 text-center text-sm text-[#1b1433]/70">
              Tidak ada beasiswa yang cocok dengan filter tersebut.
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.name}
                className="rounded-xl bg-white/95 text-[#1b1433] p-3.5 shadow-sm flex flex-col gap-0.5"
              >
                <p className="font-display text-sm sm:text-base font-extrabold leading-snug">
                  {item.name}
                </p>
                <p className="text-xs text-[#1b1433]/65">
                  {item.provider} · {item.category}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function QaView() {
  const [author, setAuthor] = useState('');
  const [question, setQuestion] = useState('');
  const [emotion, setEmotion] = useState<EmotionId>('joy');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanQ = question.trim();
    if (cleanQ.length < 6) {
      setFormError('Tulis pertanyaan minimal 6 karakter ya.');
      setSuccessMsg(null);
      return;
    }
    if (cleanQ.length > 1000) {
      setFormError('Pertanyaan maksimal 1000 karakter ya.');
      setSuccessMsg(null);
      return;
    }

    setFormError(null);
    setSuccessMsg(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/qa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: author.trim(),
          question: cleanQ,
          emotion,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        if (res.status === 404) {
          setFormError(
            'Endpoint /api/qa belum tersedia di deployment. Pastikan file terbaru (folder api/) sudah di-push dan di-redeploy.'
          );
        } else {
          setFormError(
            data.error || 'Pertanyaan belum berhasil terkirim. Silakan coba lagi sebentar.'
          );
        }
        return;
      }

      setSuccessMsg(
        data.message ||
          'Pertanyaan berhasil terkirim! Pesanmu bersifat privat dan hanya panitia IMT UPI yang dapat melihatnya.'
      );
      setAuthor('');
      setQuestion('');
    } catch {
      setFormError('Koneksi sedang bermasalah. Periksa internetmu lalu coba kirim ulang.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-2xl bg-white/95 text-[#1b1433] p-5 shadow-md flex flex-col gap-3.5"
      >
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-lg font-extrabold flex items-center gap-2">
            <MessageSquarePlus className="w-5 h-5 text-[#1e4d8b]" />
            Kirim Pertanyaan
          </h3>
          <p className="text-xs font-medium text-[#1b1433]/65 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#1e4d8b] shrink-0" />
            Privat — hanya panitia IMT UPI yang bisa melihat pertanyaanmu.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="qa-author" className="text-xs font-bold text-[#1b1433]/80">
            Nama / Asal Sekolah (opsional)
          </label>
          <input
            id="qa-author"
            type="text"
            maxLength={120}
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Contoh: Raka · SMAN 1 Tasikmalaya"
            disabled={isSubmitting}
            className="px-3 py-2 rounded-xl border border-[#1b1433]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#3b82d6] disabled:opacity-60"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="qa-question" className="text-xs font-bold text-[#1b1433]/80">
            Pertanyaanmu
          </label>
          <textarea
            id="qa-question"
            rows={3}
            maxLength={1000}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Tanyakan seputar jurusan, jalur masuk 2027, kehidupan kampus, atau IMT..."
            disabled={isSubmitting}
            className="px-3 py-2 rounded-xl border border-[#1b1433]/15 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#3b82d6] disabled:opacity-60"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="qa-emotion" className="text-xs font-bold text-[#1b1433]/80">
            Suasana Hati
          </label>
          <select
            id="qa-emotion"
            value={emotion}
            onChange={(e) => setEmotion(e.target.value as EmotionId)}
            disabled={isSubmitting}
            className="px-3 py-2 rounded-xl border border-[#1b1433]/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3b82d6] disabled:opacity-60"
          >
            {EMOTION_ORDER.map((eid) => (
              <option key={eid} value={eid}>
                {EMOTIONS[eid].name} — {EMOTIONS[eid].idName}
              </option>
            ))}
          </select>
        </div>

        {formError && (
          <p role="alert" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
            {formError}
          </p>
        )}

        {successMsg && (
          <p role="status" className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2.5 rounded-xl bg-[#1e4d8b] text-white font-bold text-sm hover:bg-[#173c6d] transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Mengirim...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Kirim Pertanyaan ke Panitia
            </>
          )}
        </button>
      </form>

      <div className="lg:col-span-7 flex flex-col gap-3 max-h-[380px] overflow-y-auto deck-scroll pr-1">
        <p className="text-xs font-bold uppercase tracking-wider text-white/85 px-1">
          FAQ Umum Seputar UPI &amp; IMT
        </p>
        {INITIAL_QA.map((entry) => {
          const meta = EMOTIONS[entry.emotion];
          return (
            <div
              key={entry.id}
              className="rounded-2xl bg-white/95 text-[#1b1433] p-4 shadow-sm flex flex-col gap-2"
            >
              <p className="text-xs font-bold" style={{ color: meta.deepHex }}>
                {entry.author} · {meta.name}
              </p>
              <p className="font-display text-base font-bold leading-snug">
                {entry.question}
              </p>
              <p className="text-sm text-[#1b1433]/75 leading-relaxed">
                {entry.answer}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ThanksView({ onNavigateSlideId }: SharedViewProps) {
  const columns: { emotion: EmotionId; image: string }[] = [
    { emotion: 'joy', image: '/assets/gts/char-joy-peek.png' },
    { emotion: 'anxiety', image: '/assets/gts/char-anxiety-think.png' },
    { emotion: 'anger', image: '/assets/gts/char-anger-stand.png' },
    { emotion: 'sadness', image: '/assets/gts/char-sadness-full.png' },
    { emotion: 'fear', image: '/assets/gts/char-fear-full.png' },
    { emotion: 'disgust', image: '/assets/gts/char-disgust-full.png' },
    { emotion: 'envy', image: '/assets/gts/char-envy-full.png' },
  ];

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-2xl min-h-[420px] sm:min-h-[460px] flex flex-col justify-between">
      {/* Vertical multi-color emotion columns mirroring the reference "Thank You!" slide */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-7"
      >
        {columns.map((col) => (
          <div
            key={col.emotion}
            className="relative h-full overflow-hidden flex items-end justify-center"
            style={{ backgroundColor: EMOTIONS[col.emotion].surfaceHex }}
          >
            <img
              src={col.image}
              alt=""
              className={`w-[94%] max-h-[68%] object-contain drop-shadow-xl ${
                col.emotion === 'joy' ? 'self-start' : 'mb-2'
              }`}
            />
          </div>
        ))}
      </div>

      {/* Measured contrast scrim so headline reads cleanly */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/60"
      />

      <div className="relative z-10 p-6 sm:p-10 flex flex-col items-center justify-center text-center my-auto gap-4">
        <div className="flex items-center gap-4">
          <img
            src="/assets/gts/logo-upi-nav.png"
            alt="Logo UPI The Education University"
            className="h-9 sm:h-11 object-contain"
          />
          <img
            src="/assets/gts/logo-imt.png"
            alt="Logo IMT"
            className="h-10 sm:h-12 object-contain"
          />
          <img
            src="/assets/aistudio/Salinan_dari_GTS_2027__1__d5f77119.png"
            alt="Logo GTS 2027"
            className="h-10 sm:h-12 object-contain rounded-lg"
          />
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg">
          Terima Kasih!
        </h2>
        <p className="text-sm sm:text-lg text-white/90 max-w-xl font-medium">
          Sampai jumpa di Universitas Pendidikan Indonesia · Goes To School 2027 bersama
          Ikatan Mahasiswa Tasikmalaya.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateSlideId('cover')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f6dc35] text-[#1b1236] font-bold text-sm hover:bg-[#ffe85e] transition-colors cursor-pointer"
          >
            <Building2 className="w-4 h-4" />
            Kembali ke Beranda
          </button>
          <button
            type="button"
            onClick={() => onNavigateSlideId('jalur-masuk-jadwal')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 backdrop-blur-md text-white font-bold text-sm hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            Cek Jadwal 2027
          </button>
        </div>
      </div>
    </div>
  );
}
