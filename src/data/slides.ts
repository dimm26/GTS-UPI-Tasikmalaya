export type EmotionId =
  | 'joy'
  | 'anger'
  | 'disgust'
  | 'sadness'
  | 'fear'
  | 'anxiety'
  | 'envy';

export type Jenjang = 'S1' | 'D4' | 'S2' | 'S3' | 'Profesi';

export interface ProgramItem {
  no: number;
  name: string;
  jenjang: Jenjang;
}

export interface FacilityItem {
  name: string;
  image: string;
  category: 'Kampus' | 'Olahraga';
  note: string;
}

export interface ScheduleRow {
  no: number;
  date: string;
  event: string;
  note?: string;
  highlight?: boolean;
}

export interface EmotionMeta {
  id: EmotionId;
  name: string;
  idName: string;
  tagline: string;
  /** Vibrant card fill matching the Inside Out 2 reference deck */
  surfaceHex: string;
  /** Darker tint for high-contrast buttons/borders */
  deepHex: string;
  /** Readable text color on surfaceHex */
  inkHex: string;
  /** Soft glow tint for memory orbs */
  glowRgba: string;
  /** Character image used on the vertical deck card */
  cardImage: string;
  /** Voice persona caption */
  voiceLabel: string;
}

export const EMOTIONS: Record<EmotionId, EmotionMeta> = {
  joy: {
    id: 'joy',
    name: 'Joy',
    idName: 'Ceria',
    tagline: 'Selalu melihat peluang cerah di masa depanmu.',
    surfaceHex: '#f6dc35',
    deepHex: '#b99300',
    inkHex: '#1b1433',
    glowRgba: 'rgba(246, 220, 53, 0.42)',
    cardImage: '/assets/gts/char-joy-peek.png',
    voiceLabel: 'Suara Ceria',
  },
  anger: {
    id: 'anger',
    name: 'Anger',
    idName: 'Semangat',
    tagline: 'Berapi-api mengejar cita-cita tanpa ragu!',
    surfaceHex: '#e03c28',
    deepHex: '#9f2012',
    inkHex: '#ffffff',
    glowRgba: 'rgba(224, 60, 40, 0.42)',
    cardImage: '/assets/gts/char-anger-stand.png',
    voiceLabel: 'Suara Berapi-api',
  },
  disgust: {
    id: 'disgust',
    name: 'Disgust',
    idName: 'Kritis',
    tagline: 'Selektif memilih jurusan & standar terbaik.',
    surfaceHex: '#5eb93f',
    deepHex: '#2f6d1b',
    inkHex: '#10240b',
    glowRgba: 'rgba(94, 185, 63, 0.42)',
    cardImage: '/assets/gts/char-disgust-full.png',
    voiceLabel: 'Suara Ekspresif',
  },
  sadness: {
    id: 'sadness',
    name: 'Sadness',
    idName: 'Empati',
    tagline: 'Mendalami rasa, seni, dan makna setiap karya.',
    surfaceHex: '#3b82d6',
    deepHex: '#1e4d8b',
    inkHex: '#ffffff',
    glowRgba: 'rgba(59, 130, 214, 0.45)',
    cardImage: '/assets/gts/char-sadness-full.png',
    voiceLabel: 'Suara Lembut',
  },
  fear: {
    id: 'fear',
    name: 'Fear',
    idName: 'Teliti',
    tagline: 'Memastikan kamu siap sebelum melangkah jauh.',
    surfaceHex: '#9b6be0',
    deepHex: '#5e359e',
    inkHex: '#ffffff',
    glowRgba: 'rgba(155, 107, 224, 0.42)',
    cardImage: '/assets/gts/char-fear-full.png',
    voiceLabel: 'Suara Teliti',
  },
  anxiety: {
    id: 'anxiety',
    name: 'Anxiety',
    idName: 'Terencana',
    tagline: 'Semua jadwal & strategi sudah dicatat rapi!',
    surfaceHex: '#f07c24',
    deepHex: '#a84d08',
    inkHex: '#1b1108',
    glowRgba: 'rgba(240, 124, 36, 0.45)',
    cardImage: '/assets/gts/char-anxiety-think.png',
    voiceLabel: 'Suara Cepat',
  },
  envy: {
    id: 'envy',
    name: 'Envy',
    idName: 'Takjub',
    tagline: 'Selalu terpukau melihat kerennya dunia kampus!',
    surfaceHex: '#1fa8a8',
    deepHex: '#116868',
    inkHex: '#ffffff',
    glowRgba: 'rgba(31, 168, 168, 0.42)',
    cardImage: '/assets/gts/char-envy-full.png',
    voiceLabel: 'Suara Takjub',
  },
};

export const EMOTION_ORDER: EmotionId[] = [
  'anger',
  'disgust',
  'joy',
  'anxiety',
  'sadness',
  'fear',
  'envy',
];

export type SlideKind =
  | 'cover'
  | 'about'
  | 'faculties-intro'
  | 'faculty'
  | 'kamda-single'
  | 'kamda-pair'
  | 'facilities'
  | 'jalur-schedule'
  | 'jalur-tracks'
  | 'scholarships'
  | 'qa'
  | 'thanks';

export interface KamdaCampusData {
  name: string;
  city: string;
  image: string;
  characterImage: string;
  programs: ProgramItem[];
}

export interface DeckSlide {
  id: string;
  slideNumber: number;
  kind: SlideKind;
  shortTitle: string;
  title: string;
  subtitle?: string;
  category: 'Beranda' | 'IMT' | 'Fakultas' | 'Kamda' | 'Fasilitas' | 'Jalur Masuk' | 'Beasiswa' | 'Q&A';
  emotion: EmotionId;
  characterImage: string;
  characterPlacement?: 'left' | 'peek-top' | 'corner';
  thumbnailImage: string;
  voiceLine: string;
  /** Faculty single view fields */
  facultyCode?: string;
  buildingImage?: string;
  programs?: ProgramItem[];
  /** Kamda fields */
  campuses?: KamdaCampusData[];
  /** Facilities fields */
  facilities?: FacilityItem[];
}

export const SNBP_SCHEDULE: ScheduleRow[] = [
  { no: 1, date: '29 Des 2026', event: 'Pengumuman kuota sekolah' },
  { no: 2, date: '29 Des 2026 – 15 Jan 2027', event: 'Masa sanggah kuota sekolah' },
  { no: 3, date: '4 – 22 Jan 2027', event: 'Registrasi akun sekolah' },
  { no: 4, date: '4 Jan – 1 Feb 2027', event: 'Pengisian PDSS oleh sekolah' },
  { no: 5, date: '13 Jan – 16 Feb 2027', event: 'Registrasi akun siswa' },
  { no: 6, date: '2 – 16 Feb 2027', event: 'Pendaftaran SNBP' },
  {
    no: 7,
    date: '30 Mar 2027',
    event: 'Pengumuman hasil SNBP',
    highlight: true,
  },
  { no: 8, date: '2 Feb – 30 Apr 2027', event: 'Unduh kartu peserta' },
];

export const SNBT_SCHEDULE: ScheduleRow[] = [
  {
    no: 1,
    date: '13 Jan – 5 Apr 2027',
    event: 'Registrasi akun siswa',
    note: 'Ditutup 5 April pukul 15.00 WIB',
  },
  { no: 2, date: '29 Mar – 5 Apr 2027', event: 'Pendaftaran UTBK-SNBT' },
  {
    no: 3,
    date: '29 Mar – 6 Apr 2027',
    event: 'Pembayaran biaya UTBK',
    note: '1 hari setelah pendaftaran ditutup',
  },
  {
    no: 4,
    date: '20 – 29 Apr 2027',
    event: 'Pelaksanaan UTBK',
    note: '10 hari – 2 sesi per hari',
    highlight: true,
  },
  { no: 5, date: '7 – 11 Mei 2027', event: 'Masa sanggah keikutsertaan UTBK' },
  { no: 6, date: '1 Jun 2027', event: 'Pengumuman hasil SNBT' },
  { no: 7, date: '1 Jun – 23 Jul 2027', event: 'Unduh sertifikat UTBK' },
];

export const MANDIRI_TRACKS = [
  {
    number: '3',
    title: 'Seleksi Mandiri',
    description:
      'Ditetapkan berdasarkan kombinasi hasil Ujian Tulis Berbasis Komputer (UTBK), Tes Psikologis Bidang Minat, dan Tes Terpadu yang dilakukan oleh UPI.',
    accent: '#f6dc35',
  },
  {
    number: '4',
    title: 'Seleksi Mandiri Prestasi Istimewa',
    description:
      'Seleksi siswa yang memiliki prestasi berupa prestasi akademik maupun non-akademik pada kompetisi di tingkat nasional maupun internasional.',
    accent: '#5eb93f',
  },
  {
    number: '5',
    title: 'SMMPTN-Barat',
    description:
      'SMMPTN Barat adalah seleksi mandiri masuk perguruan tinggi negeri (PTN) di wilayah Barat Indonesia. Seleksi ini dilakukan secara bersama oleh PTN yang tergabung dalam Badan Kerja Sama (BKS) PTN-Barat.',
    accent: '#3b82d6',
  },
];

export interface ScholarshipItem {
  name: string;
  provider: string;
  category: 'Pemerintah' | 'Perbankan' | 'Yayasan' | 'Alumni';
}

export const SCHOLARSHIPS: ScholarshipItem[] = [
  { name: 'KIP Kuliah', provider: 'Kemdiktisaintek', category: 'Pemerintah' },
  { name: 'Beasiswa Unggulan', provider: 'Kementerian Pendidikan', category: 'Pemerintah' },
  { name: 'PBSB (Program Beasiswa Santri Berprestasi)', provider: 'Kementerian Agama', category: 'Pemerintah' },
  { name: 'Beasiswa CIMB Niaga', provider: 'CIMB Niaga', category: 'Perbankan' },
  { name: 'BSI Scholarship', provider: 'Bank Syariah Indonesia', category: 'Perbankan' },
  { name: 'Beasiswa Bank Indonesia', provider: 'Bank Indonesia', category: 'Perbankan' },
  { name: 'Karya Salemba Empat (KSE)', provider: 'Yayasan Karya Salemba Empat', category: 'Yayasan' },
  { name: 'Bright Scholarship', provider: 'YBM BRILiaN', category: 'Yayasan' },
  { name: 'Glow & Lovely Bintang Beasiswa', provider: 'Glow & Lovely', category: 'Yayasan' },
  { name: 'Djarum Beasiswa Plus', provider: 'Djarum Foundation', category: 'Yayasan' },
  { name: 'Kaleeya Scholarship', provider: 'Kaleeya', category: 'Yayasan' },
  { name: 'Beasiswa Cendekia BAZNAS', provider: 'BAZNAS', category: 'Yayasan' },
  { name: 'Beasiswa Ikatan Alumni UPI', provider: 'IKA UPI', category: 'Alumni' },
];

export interface QaEntry {
  id: string;
  author: string;
  question: string;
  answer: string;
  emotion: EmotionId;
}

export const INITIAL_QA: QaEntry[] = [
  {
    id: 'qa-1',
    author: 'Calon Maba Tasik',
    question: 'Kalau kuliah di Kampus Daerah (Kamda) UPI, apakah bisa ikut IMT?',
    answer:
      'Tentu bisa! IMT mewadahi seluruh mahasiswa asal Tasikmalaya di kampus pusat Bumi Siliwangi maupun seluruh kampus daerah SE-UPI Raya.',
    emotion: 'joy',
  },
  {
    id: 'qa-2',
    author: 'Pejuang SNBP 2027',
    question: 'Kapan pengumuman hasil SNBP 2027 dan batas akun siswa?',
    answer:
      'Registrasi akun siswa SNBP berlangsung 13 Januari – 16 Februari 2027, dan pengumuman hasil SNBP jatuh pada 30 Maret 2027. Jangan lupa simpan permanen akun SNPMB!',
    emotion: 'anxiety',
  },
  {
    id: 'qa-3',
    author: 'Siswa Kelas 12',
    question: 'Apa saja jalur masuk UPI selain SNBP dan UTBK-SNBT?',
    answer:
      'Ada tiga jalur tambahan: Seleksi Mandiri UPI, Seleksi Mandiri Prestasi Istimewa (nasional/internasional), serta SMMPTN-Barat bersama PTN wilayah Barat.',
    emotion: 'fear',
  },
  {
    id: 'qa-4',
    author: 'Calon Penerima Beasiswa',
    question: 'Apakah tersedia beasiswa untuk mahasiswa baru di UPI?',
    answer:
      'Banyak sekali! Mulai dari KIP Kuliah, Beasiswa Unggulan, PBSB, KSE, Djarum Beasiswa Plus, Bank Indonesia, BSI, CIMB Niaga, BAZNAS, hingga Beasiswa Ikatan Alumni UPI.',
    emotion: 'envy',
  },
];

export const DECK_SLIDES: DeckSlide[] = [
  {
    id: 'cover',
    slideNumber: 1,
    kind: 'cover',
    shortTitle: 'Beranda',
    title: 'Universitas Pendidikan Indonesia',
    subtitle: 'GTS 2027 · Ikatan Mahasiswa Tasikmalaya',
    category: 'Beranda',
    emotion: 'joy',
    characterImage: '/assets/gts/char-envy-peek.png',
    thumbnailImage: '/assets/gts/bg-headquarters.jpg',
    voiceLine:
      'Halo semuanya! Selamat datang di markas emosi GTS 2027 bareng Ikatan Mahasiswa Tasikmalaya! Yuk kita kenalan lebih dekat sama Universitas Pendidikan Indonesia, kampus penuh peluang cerah untuk masa depanmu!',
  },
  {
    id: 'apa-itu-imt',
    slideNumber: 2,
    kind: 'about',
    shortTitle: 'Apa Itu IMT?',
    title: 'Apa Itu IMT?',
    subtitle: 'Ikatan Mahasiswa Tasikmalaya · SE-UPI Raya',
    category: 'IMT',
    emotion: 'envy',
    characterImage: '/assets/gts/char-envy-full.png',
    characterPlacement: 'left',
    thumbnailImage: '/assets/gts/char-envy-peek.png',
    voiceLine:
      'Waaah, keren banget! IMT alias Ikatan Mahasiswa Tasikmalaya itu rumah bersama buat semua mahasiswa asal Tasikmalaya di UPI, baik di kampus pusat maupun di seluruh kampus daerah se-UPI Raya!',
  },
  {
    id: 'fakultas-intro',
    slideNumber: 3,
    kind: 'faculties-intro',
    shortTitle: 'Fakultas & Prodi',
    title: 'Fakultas dan Program Studi',
    subtitle: '9 Fakultas di Kampus Bumi Siliwangi Bandung',
    category: 'Fakultas',
    emotion: 'joy',
    characterImage: '/assets/gts/char-joy-peek.png',
    thumbnailImage: '/assets/gts/campus-isola.jpg',
    buildingImage: '/assets/gts/campus-isola.jpg',
    voiceLine:
      'Ini dia bagian paling seru! Universitas Pendidikan Indonesia punya sembilan fakultas unggulan di Kampus Bumi Siliwangi yang megah. Ayo pilih jurusan impianmu satu per satu!',
  },
  {
    id: 'fip',
    slideNumber: 4,
    kind: 'faculty',
    shortTitle: 'FIP',
    title: 'Fakultas Ilmu Pendidikan',
    facultyCode: 'FIP',
    subtitle: 'S1, S2 & S3 · 21 Program Studi',
    category: 'Fakultas',
    emotion: 'anger',
    characterImage: '/assets/gts/char-anger-fire.png',
    characterPlacement: 'corner',
    buildingImage: '/assets/gts/fac-fip.jpg',
    thumbnailImage: '/assets/gts/fac-fip.jpg',
    voiceLine:
      'Dengarkan baik-baik! Di Fakultas Ilmu Pendidikan, bukan cuma belajar mengajar, tapi juga Psikologi, PGSD, Bimbingan Konseling, sampai Teknologi Pendidikan! Ayo semangat tentukan pilihanmu!',
    programs: [
      { no: 1, name: 'Administrasi Pendidikan', jenjang: 'S1' },
      { no: 2, name: 'Bimbingan dan Konseling', jenjang: 'S1' },
      { no: 3, name: 'PGPAUD', jenjang: 'S1' },
      { no: 4, name: 'PGSD', jenjang: 'S1' },
      { no: 5, name: 'Pendidikan Khusus', jenjang: 'S1' },
      { no: 6, name: 'Pendidikan Masyarakat', jenjang: 'S1' },
      { no: 7, name: 'Perpustakaan dan Sains', jenjang: 'S1' },
      { no: 8, name: 'Psikologi', jenjang: 'S1' },
      { no: 9, name: 'Teknologi Pendidikan', jenjang: 'S1' },
      { no: 10, name: 'Administrasi Pendidikan', jenjang: 'S2' },
      { no: 11, name: 'Bimbingan dan Konseling', jenjang: 'S2' },
      { no: 12, name: 'Pedagogik', jenjang: 'S2' },
      { no: 13, name: 'Pendidikan Anak Usia Dini', jenjang: 'S2' },
      { no: 14, name: 'Pendidikan Khusus', jenjang: 'S2' },
      { no: 15, name: 'Pendidikan Masyarakat', jenjang: 'S2' },
      { no: 16, name: 'Pengembangan Kurikulum', jenjang: 'S2' },
      { no: 17, name: 'Administrasi Pendidikan', jenjang: 'S3' },
      { no: 18, name: 'Bimbingan dan Konseling', jenjang: 'S3' },
      { no: 19, name: 'Pendidikan Khusus', jenjang: 'S3' },
      { no: 20, name: 'Pendidikan Masyarakat', jenjang: 'S3' },
      { no: 21, name: 'Pengembangan Kurikulum', jenjang: 'S3' },
    ],
  },
  {
    id: 'fpbs',
    slideNumber: 5,
    kind: 'faculty',
    shortTitle: 'FPBS',
    title: 'Fakultas Pendidikan Bahasa dan Sastra',
    facultyCode: 'FPBS',
    subtitle: 'S1, S2 & S3 · 17 Program Studi',
    category: 'Fakultas',
    emotion: 'disgust',
    characterImage: '/assets/gts/char-disgust-full.png',
    characterPlacement: 'left',
    buildingImage: '/assets/gts/fac-fpbs.jpg',
    thumbnailImage: '/assets/gts/fac-fpbs.jpg',
    voiceLine:
      'Oke, jujur saja ya, kalau kamu mau kuasai bahasa dunia dengan gaya berkelas, FPBS itu pilihan paling tepat. Ada Bahasa Korea, Jepang, Jerman, Perancis, Arab, Inggris, Indonesia, sampai Sunda!',
    programs: [
      { no: 1, name: 'Bahasa dan Sastra Indonesia', jenjang: 'S1' },
      { no: 2, name: 'Bahasa dan Sastra Inggris', jenjang: 'S1' },
      { no: 3, name: 'Pendidikan Bahasa Arab', jenjang: 'S1' },
      { no: 4, name: 'Pendidikan Bahasa dan Sastra Indonesia', jenjang: 'S1' },
      { no: 5, name: 'Pendidikan Bahasa Inggris', jenjang: 'S1' },
      { no: 6, name: 'Pendidikan Bahasa Jepang', jenjang: 'S1' },
      { no: 7, name: 'Pendidikan Bahasa Jerman', jenjang: 'S1' },
      { no: 8, name: 'Pendidikan Bahasa Korea', jenjang: 'S1' },
      { no: 9, name: 'Pendidikan Bahasa Perancis', jenjang: 'S1' },
      { no: 10, name: 'Pendidikan Bahasa Sunda', jenjang: 'S1' },
      { no: 11, name: 'Pendidikan Bahasa Arab', jenjang: 'S2' },
      { no: 12, name: 'Pendidikan Bahasa dan Budaya Sunda', jenjang: 'S2' },
      { no: 13, name: 'Pendidikan Bahasa Indonesia', jenjang: 'S2' },
      { no: 14, name: 'Pendidikan Bahasa Inggris', jenjang: 'S2' },
      { no: 15, name: 'Pendidikan Bahasa Jepang', jenjang: 'S2' },
      { no: 16, name: 'Pendidikan Bahasa Indonesia', jenjang: 'S3' },
      { no: 17, name: 'Pendidikan Bahasa Inggris', jenjang: 'S3' },
    ],
  },
  {
    id: 'fpeb',
    slideNumber: 6,
    kind: 'faculty',
    shortTitle: 'FPEB',
    title: 'Fakultas Pendidikan Ekonomi dan Bisnis',
    facultyCode: 'FPEB',
    subtitle: 'S1, S2 & S3 · 12 Program Studi',
    category: 'Fakultas',
    emotion: 'joy',
    characterImage: '/assets/gts/char-joy-peek.png',
    characterPlacement: 'peek-top',
    buildingImage: '/assets/gts/fac-fpeb.jpg',
    thumbnailImage: '/assets/gts/fac-fpeb.jpg',
    voiceLine:
      'Siapa di sini yang bercita-cita jadi ekonom, akuntan, atau pebisnis sukses? Di Fakultas Pendidikan Ekonomi dan Bisnis, ada Manajemen, Akuntansi, Ilmu Ekonomi dan Keuangan Islam, dan masih banyak lagi!',
    programs: [
      { no: 1, name: 'Akuntansi', jenjang: 'S1' },
      { no: 2, name: 'Ilmu Ekonomi dan Keuangan Islam', jenjang: 'S1' },
      { no: 3, name: 'Manajemen', jenjang: 'S1' },
      { no: 4, name: 'Pendidikan Akuntansi', jenjang: 'S1' },
      { no: 5, name: 'Pendidikan Bisnis', jenjang: 'S1' },
      { no: 6, name: 'Pendidikan Ekonomi', jenjang: 'S1' },
      { no: 7, name: 'Pendidikan Manajemen Perkantoran', jenjang: 'S1' },
      { no: 8, name: 'Ilmu Akuntansi', jenjang: 'S2' },
      { no: 9, name: 'Manajemen', jenjang: 'S2' },
      { no: 10, name: 'Pendidikan Ekonomi', jenjang: 'S2' },
      { no: 11, name: 'Manajemen', jenjang: 'S3' },
      { no: 12, name: 'Pendidikan Ekonomi', jenjang: 'S3' },
    ],
  },
  {
    id: 'fpips',
    slideNumber: 7,
    kind: 'faculty',
    shortTitle: 'FPIPS',
    title: 'Fakultas Pendidikan Ilmu Pengetahuan Sosial',
    facultyCode: 'FPIPS',
    subtitle: 'D4, S1, S2 & S3 · 25 Program Studi',
    category: 'Fakultas',
    emotion: 'envy',
    characterImage: '/assets/gts/char-envy-full.png',
    characterPlacement: 'left',
    buildingImage: '/assets/gts/fac-fpips.jpg',
    thumbnailImage: '/assets/gts/fac-fpips.jpg',
    voiceLine:
      'Whoa, FPIPS punya program studi paling banyak di sini! Dari Ilmu Hukum, Ilmu Komunikasi, Pariwisata, Resort dan Leisure, sampai Sains Informasi Geografi. Semuanya seru banget!',
    programs: [
      { no: 1, name: 'Ilmu Hukum', jenjang: 'S1' },
      { no: 2, name: 'Ilmu Komunikasi', jenjang: 'S1' },
      { no: 3, name: 'Ilmu Pendidikan Agama Islam', jenjang: 'S1' },
      { no: 4, name: 'Manajemen Industri Katering', jenjang: 'S1' },
      { no: 5, name: 'Manajemen Pemasaran Pariwisata', jenjang: 'S1' },
      { no: 6, name: 'Manajemen Resort dan Leisure', jenjang: 'S1' },
      { no: 7, name: 'Pendidikan Geografi', jenjang: 'S1' },
      { no: 8, name: 'Pendidikan IPS', jenjang: 'S1' },
      { no: 9, name: 'Pendidikan Pancasila dan Kewarganegaraan', jenjang: 'S1' },
      { no: 10, name: 'Pendidikan Pariwisata', jenjang: 'S1' },
      { no: 11, name: 'Pendidikan Sejarah', jenjang: 'S1' },
      { no: 12, name: 'Pendidikan Sosiologi', jenjang: 'S1' },
      { no: 13, name: 'Sains Informasi Geografi', jenjang: 'S1' },
      { no: 14, name: 'Survei Pemetaan dan Informasi Geografis', jenjang: 'D4' },
      { no: 15, name: 'Pendidikan Agama Islam', jenjang: 'S2' },
      { no: 16, name: 'Pendidikan Geografi', jenjang: 'S2' },
      { no: 17, name: 'Pendidikan IPS', jenjang: 'S2' },
      { no: 18, name: 'Pendidikan Kewarganegaraan', jenjang: 'S2' },
      { no: 19, name: 'Pendidikan Sejarah', jenjang: 'S2' },
      { no: 20, name: 'Pendidikan Sosiologi', jenjang: 'S2' },
      { no: 21, name: 'Pendidikan Agama Islam', jenjang: 'S3' },
      { no: 22, name: 'Pendidikan Geografi', jenjang: 'S3' },
      { no: 23, name: 'Pendidikan IPS', jenjang: 'S3' },
      { no: 24, name: 'Pendidikan Kewarganegaraan', jenjang: 'S3' },
      { no: 25, name: 'Pendidikan Sejarah', jenjang: 'S3' },
    ],
  },
  {
    id: 'fpti',
    slideNumber: 8,
    kind: 'faculty',
    shortTitle: 'FPTI',
    title: 'Fakultas Pendidikan Teknik dan Industri',
    facultyCode: 'FPTI',
    subtitle: 'S1, S2 & Profesi · 19 Program Studi',
    category: 'Fakultas',
    emotion: 'anxiety',
    characterImage: '/assets/gts/char-anxiety-wide.png',
    characterPlacement: 'left',
    buildingImage: '/assets/gts/fac-fpti.jpg',
    thumbnailImage: '/assets/gts/fac-fpti.jpg',
    voiceLine:
      'Oke, catat semua ya! FPTI punya 19 program studi mulai dari Arsitektur, Teknik Sipil, Elektro, Kimia, Robotika, Energi Terbarukan, sampai Teknologi Pangan dan Tata Boga! Jangan sampai salah pilih!',
    programs: [
      { no: 1, name: 'Arsitektur', jenjang: 'S1' },
      { no: 2, name: 'Pendidikan Kesejahteraan Keluarga', jenjang: 'S1' },
      { no: 3, name: 'Pendidikan Tata Boga', jenjang: 'S1' },
      { no: 4, name: 'Pendidikan Tata Busana', jenjang: 'S1' },
      { no: 5, name: 'Pendidikan Teknik Arsitektur', jenjang: 'S1' },
      { no: 6, name: 'Pendidikan Teknik Bangunan', jenjang: 'S1' },
      { no: 7, name: 'Pendidikan Teknik Elektro', jenjang: 'S1' },
      { no: 8, name: 'Pendidikan Teknik Mesin', jenjang: 'S1' },
      { no: 9, name: 'Pendidikan Teknik Otomasi Industri dan Robotika', jenjang: 'S1' },
      { no: 10, name: 'Pendidikan Teknik Otomotif', jenjang: 'S1' },
      { no: 11, name: 'Pendidikan Teknologi', jenjang: 'S1' },
      { no: 12, name: 'Teknik Elektro', jenjang: 'S1' },
      { no: 13, name: 'Teknik Energi Terbarukan', jenjang: 'S1' },
      { no: 14, name: 'Teknik Kimia', jenjang: 'S1' },
      { no: 15, name: 'Teknik Logistik', jenjang: 'S1' },
      { no: 16, name: 'Teknik Sipil', jenjang: 'S1' },
      { no: 17, name: 'Teknologi Pangan', jenjang: 'S1' },
      { no: 18, name: 'Arsitektur', jenjang: 'S2' },
      { no: 19, name: 'Profesi Insinyur', jenjang: 'Profesi' },
    ],
  },
  {
    id: 'fpok',
    slideNumber: 9,
    kind: 'faculty',
    shortTitle: 'FPOK',
    title: 'Fakultas Pendidikan Olahraga dan Kesehatan',
    facultyCode: 'FPOK',
    subtitle: 'S1 & Profesi · 8 Program Studi',
    category: 'Fakultas',
    emotion: 'joy',
    characterImage: '/assets/gts/char-joy-peek.png',
    characterPlacement: 'peek-top',
    buildingImage: '/assets/gts/fac-fpok.jpg',
    thumbnailImage: '/assets/gts/fac-fpok.jpg',
    voiceLine:
      'Tetap sehat dan penuh energi! Fakultas Pendidikan Olahraga dan Kesehatan siap melatih kamu di bidang Gizi, Keperawatan, Ilmu Keolahragaan, Kepelatihan Fisik, hingga Profesi Ners!',
    programs: [
      { no: 1, name: 'Gizi', jenjang: 'S1' },
      { no: 2, name: 'Ilmu Keolahragaan', jenjang: 'S1' },
      { no: 3, name: 'Kepelatihan Fisik Olahraga', jenjang: 'S1' },
      { no: 4, name: 'Keperawatan', jenjang: 'S1' },
      { no: 5, name: 'PGSD Pendidikan Jasmani', jenjang: 'S1' },
      { no: 6, name: 'Pendidikan Jasmani, Kesehatan dan Rekreasi', jenjang: 'S1' },
      { no: 7, name: 'Pendidikan Kepelatihan Olahraga', jenjang: 'S1' },
      { no: 8, name: 'Profesi Ners', jenjang: 'Profesi' },
    ],
  },
  {
    id: 'fpmipa',
    slideNumber: 10,
    kind: 'faculty',
    shortTitle: 'FPMIPA',
    title: 'Fakultas Pendidikan Matematika dan Pengetahuan Alam',
    facultyCode: 'FPMIPA',
    subtitle: 'S1, S2 & S3 · 20 Program Studi',
    category: 'Fakultas',
    emotion: 'disgust',
    characterImage: '/assets/gts/char-disgust-full.png',
    characterPlacement: 'left',
    buildingImage: '/assets/gts/fac-fpmipa.jpg',
    thumbnailImage: '/assets/gts/fac-fpmipa.jpg',
    voiceLine:
      'Buat kamu yang suka logika dan sains serius, FPMIPA itu paket lengkap. Ada Ilmu Komputer, Biologi, Fisika, Kimia, Matematika, beserta seluruh program pendidikannya sampai jenjang doktor!',
    programs: [
      { no: 1, name: 'Biologi', jenjang: 'S1' },
      { no: 2, name: 'Fisika', jenjang: 'S1' },
      { no: 3, name: 'Ilmu Komputer', jenjang: 'S1' },
      { no: 4, name: 'Kimia', jenjang: 'S1' },
      { no: 5, name: 'Matematika', jenjang: 'S1' },
      { no: 6, name: 'Pendidikan Biologi', jenjang: 'S1' },
      { no: 7, name: 'Pendidikan Fisika', jenjang: 'S1' },
      { no: 8, name: 'Pendidikan Ilmu Komputer', jenjang: 'S1' },
      { no: 9, name: 'Pendidikan IPA', jenjang: 'S1' },
      { no: 10, name: 'Pendidikan Kimia', jenjang: 'S1' },
      { no: 11, name: 'Pendidikan Matematika', jenjang: 'S1' },
      { no: 12, name: 'Kimia', jenjang: 'S2' },
      { no: 13, name: 'Pendidikan Biologi', jenjang: 'S2' },
      { no: 14, name: 'Pendidikan Fisika', jenjang: 'S2' },
      { no: 15, name: 'Pendidikan Ilmu Komputer', jenjang: 'S2' },
      { no: 16, name: 'Pendidikan IPA', jenjang: 'S2' },
      { no: 17, name: 'Pendidikan Kimia', jenjang: 'S2' },
      { no: 18, name: 'Pendidikan Matematika', jenjang: 'S2' },
      { no: 19, name: 'Pendidikan IPA', jenjang: 'S3' },
      { no: 20, name: 'Pendidikan Matematika', jenjang: 'S3' },
    ],
  },
  {
    id: 'fpsd',
    slideNumber: 11,
    kind: 'faculty',
    shortTitle: 'FPSD',
    title: 'Fakultas Pendidikan Seni dan Desain',
    facultyCode: 'FPSD',
    subtitle: 'S1 · 6 Program Studi',
    category: 'Fakultas',
    emotion: 'sadness',
    characterImage: '/assets/gts/char-sadness-full.png',
    characterPlacement: 'left',
    buildingImage: '/assets/gts/fac-fpsd.jpg',
    thumbnailImage: '/assets/gts/fac-fpsd.jpg',
    voiceLine:
      'Setiap perasaan bisa jadi karya indah di Fakultas Pendidikan Seni dan Desain... Ada Desain Komunikasi Visual, Film dan Televisi, Musik, Seni Rupa, sampai Seni Tari.',
    programs: [
      { no: 1, name: 'Desain Komunikasi Visual', jenjang: 'S1' },
      { no: 2, name: 'Film dan Televisi', jenjang: 'S1' },
      { no: 3, name: 'Musik', jenjang: 'S1' },
      { no: 4, name: 'Pendidikan Seni Musik', jenjang: 'S1' },
      { no: 5, name: 'Pendidikan Seni Rupa', jenjang: 'S1' },
      { no: 6, name: 'Pendidikan Seni Tari', jenjang: 'S1' },
    ],
  },
  {
    id: 'fk',
    slideNumber: 12,
    kind: 'faculty',
    shortTitle: 'FK',
    title: 'Fakultas Kedokteran',
    facultyCode: 'FK',
    subtitle: 'S1 & Profesi · 2 Program Studi',
    category: 'Fakultas',
    emotion: 'envy',
    characterImage: '/assets/gts/char-envy-full.png',
    characterPlacement: 'left',
    buildingImage: '/assets/gts/fac-fk.jpg',
    thumbnailImage: '/assets/gts/fac-fk.jpg',
    voiceLine:
      'Keren banget! UPI juga punya Fakultas Kedokteran sendiri loh! Tersedia program S1 Kedokteran dan Pendidikan Profesi Dokter buat kamu yang ingin mengabdi di dunia kesehatan.',
    programs: [
      { no: 1, name: 'Kedokteran', jenjang: 'S1' },
      { no: 2, name: 'Pendidikan Profesi Dokter', jenjang: 'Profesi' },
    ],
  },
  {
    id: 'kamda-tasikmalaya',
    slideNumber: 13,
    kind: 'kamda-single',
    shortTitle: 'Kamda Tasik',
    title: 'UPI Kamda Tasikmalaya',
    subtitle: 'Kampus Daerah Kebanggaan Kita · 6 Program Studi',
    category: 'Kamda',
    emotion: 'fear',
    characterImage: '/assets/gts/char-fear-full.png',
    characterPlacement: 'left',
    thumbnailImage: '/assets/gts/kamda-tasik.jpg',
    voiceLine:
      'Ehh, jangan lupa ya! Di kampung halaman kita sendiri ada UPI Kampus Daerah Tasikmalaya! Mulai dari Bisnis Digital, Desain Produk Industri, Kewirausahaan, PGPAUD, sampai PGSD S1 dan S2!',
    campuses: [
      {
        name: 'UPI Kamda Tasikmalaya',
        city: 'Tasikmalaya',
        image: '/assets/gts/kamda-tasik.jpg',
        characterImage: '/assets/gts/char-fear-full.png',
        programs: [
          { no: 1, name: 'Bisnis Digital', jenjang: 'S1' },
          { no: 2, name: 'Desain Produk Industri', jenjang: 'S1' },
          { no: 3, name: 'Kewirausahaan', jenjang: 'S1' },
          { no: 4, name: 'PGPAUD', jenjang: 'S1' },
          { no: 5, name: 'PGSD', jenjang: 'S1' },
          { no: 6, name: 'PGSD', jenjang: 'S2' },
        ],
      },
    ],
  },
  {
    id: 'kamda-cibiru-serang',
    slideNumber: 14,
    kind: 'kamda-pair',
    shortTitle: 'Cibiru & Serang',
    title: 'UPI Kamda Cibiru & Serang',
    subtitle: 'Pilihan Strategis di Jawa Barat dan Banten',
    category: 'Kamda',
    emotion: 'anger',
    characterImage: '/assets/gts/char-anger-stand.png',
    characterPlacement: 'left',
    thumbnailImage: '/assets/gts/kamda-cibiru.jpg',
    voiceLine:
      'Makin banyak pilihan! Di Cibiru ada Rekayasa Perangkat Lunak, Teknik Komputer, dan Pendidikan Multimedia. Di Serang ada Sistem Informasi Kelautan dan Logistik Kelautan. Keren habis!',
    campuses: [
      {
        name: 'UPI Kamda Cibiru',
        city: 'Kab. Bandung',
        image: '/assets/gts/kamda-cibiru.jpg',
        characterImage: '/assets/gts/char-anger-stand.png',
        programs: [
          { no: 1, name: 'PGPAUD', jenjang: 'S1' },
          { no: 2, name: 'PGSD', jenjang: 'S1' },
          { no: 3, name: 'Pendidikan Multimedia', jenjang: 'S1' },
          { no: 4, name: 'Rekayasa Perangkat Lunak', jenjang: 'S1' },
          { no: 5, name: 'Teknik Komputer', jenjang: 'S1' },
          { no: 6, name: 'PGSD', jenjang: 'S2' },
        ],
      },
      {
        name: 'UPI Kamda Serang',
        city: 'Banten',
        image: '/assets/gts/kamda-serang.jpg',
        characterImage: '/assets/gts/char-anger-shout.png',
        programs: [
          { no: 1, name: 'Logistik Kelautan', jenjang: 'S1' },
          { no: 2, name: 'PGPAUD', jenjang: 'S1' },
          { no: 3, name: 'PGSD', jenjang: 'S1' },
          { no: 4, name: 'Pendidikan Kelautan dan Perikanan', jenjang: 'S1' },
          { no: 5, name: 'Sistem Informasi Kelautan', jenjang: 'S1' },
        ],
      },
    ],
  },
  {
    id: 'kamda-purwakarta-sumedang',
    slideNumber: 15,
    kind: 'kamda-pair',
    shortTitle: 'Purwakarta & Sumedang',
    title: 'UPI Kamda Purwakarta & Sumedang',
    subtitle: 'Teknologi Masa Depan, Kesehatan & Pariwisata',
    category: 'Kamda',
    emotion: 'anxiety',
    characterImage: '/assets/gts/char-anxiety-think.png',
    characterPlacement: 'left',
    thumbnailImage: '/assets/gts/kamda-purwakarta.jpg',
    voiceLine:
      'Tunggu dulu, ini juga wajib masuk daftar risetmu! Purwakarta punya Mekatronika dan Kecerdasan Buatan serta Sistem Telekomunikasi. Sumedang punya Keperawatan, Industri Pariwisata, dan Profesi Ners!',
    campuses: [
      {
        name: 'UPI Kamda Purwakarta',
        city: 'Purwakarta',
        image: '/assets/gts/kamda-purwakarta.jpg',
        characterImage: '/assets/gts/char-anxiety-wide.png',
        programs: [
          { no: 1, name: 'Mekatronika dan Kecerdasan Buatan', jenjang: 'S1' },
          { no: 2, name: 'PGPAUD', jenjang: 'S1' },
          { no: 3, name: 'PGSD', jenjang: 'S1' },
          { no: 4, name: 'Pendidikan Sistem dan Teknologi Informasi', jenjang: 'S1' },
          { no: 5, name: 'Sistem Telekomunikasi', jenjang: 'S1' },
        ],
      },
      {
        name: 'UPI Kamda Sumedang',
        city: 'Sumedang',
        image: '/assets/gts/kamda-sumedang.jpg',
        characterImage: '/assets/gts/char-anxiety-think.png',
        programs: [
          { no: 1, name: 'PGSD', jenjang: 'S1' },
          { no: 2, name: 'PGSD Pendidikan Jasmani', jenjang: 'S1' },
          { no: 3, name: 'Keperawatan', jenjang: 'S1' },
          { no: 4, name: 'Industri Pariwisata', jenjang: 'S1' },
          { no: 5, name: 'Pendidikan Jasmani', jenjang: 'S2' },
          { no: 6, name: 'Profesi Ners', jenjang: 'Profesi' },
        ],
      },
    ],
  },
  {
    id: 'fasilitas-1',
    slideNumber: 16,
    kind: 'facilities',
    shortTitle: 'Fasilitas 1',
    title: 'Fasilitas Kampus',
    subtitle: 'Sarana Ibadah, Kesehatan, Museum & Ruang Belajar',
    category: 'Fasilitas',
    emotion: 'envy',
    characterImage: '/assets/gts/char-envy-full.png',
    thumbnailImage: '/assets/gts/fas1-b.jpg',
    voiceLine:
      'Lihat fasilitasnya deh, lengkap banget! Mulai dari Poliklinik, Masjid Al-Furqon yang megah, University Center, Museum Pendidikan Nasional, sampai ruang kuliah yang nyaman.',
    facilities: [
      {
        name: 'Poliklinik',
        image: '/assets/gts/fas1-a.jpg',
        category: 'Kampus',
        note: 'Layanan kesehatan mahasiswa & sivitas akademika UPI.',
      },
      {
        name: 'Masjid Al-Furqon',
        image: '/assets/gts/fas1-b.jpg',
        category: 'Kampus',
        note: 'Ikon pusat ibadah dan kegiatan kerohanian kampus.',
      },
      {
        name: 'University Center',
        image: '/assets/gts/fas1-c.jpg',
        category: 'Kampus',
        note: 'Ruang aktivitas mahasiswa, seminar, dan acara organisasi.',
      },
      {
        name: 'Museum Pendidikan Nasional',
        image: '/assets/gts/fas1-d.jpg',
        category: 'Kampus',
        note: 'Koleksi sejarah pendidikan Indonesia bernilai tinggi.',
      },
      {
        name: 'Ruang Kuliah',
        image: '/assets/gts/fas1-e.jpg',
        category: 'Kampus',
        note: 'Kelas multimedia nyaman untuk pembelajaran interaktif.',
      },
    ],
  },
  {
    id: 'fasilitas-2',
    slideNumber: 17,
    kind: 'facilities',
    shortTitle: 'Fasilitas 2',
    title: 'Fasilitas Akademik & Penunjang',
    subtitle: 'Gedung Isola, Perpustakaan, Asrama, Bahasa & Multimedia',
    category: 'Fasilitas',
    emotion: 'disgust',
    characterImage: '/assets/gts/char-disgust-bust.png',
    thumbnailImage: '/assets/gts/fas2-a.jpg',
    voiceLine:
      'Standar fasilitas akademiknya nggak main-main! Ada Gedung Isola ikonik, Micro Teaching, Asrama Mahasiswa, Balai Bahasa, Perpustakaan, ATM Centre, sampai Multimedia Room modern.',
    facilities: [
      {
        name: 'Gedung Isola',
        image: '/assets/gts/fas2-a.jpg',
        category: 'Kampus',
        note: 'Bangunan cagar budaya bersejarah dan ikon utama UPI.',
      },
      {
        name: 'Micro Teaching',
        image: '/assets/gts/fas2-b.jpg',
        category: 'Kampus',
        note: 'Ruang simulasi praktik mengajar modern bagi mahasiswa.',
      },
      {
        name: 'Asrama Mahasiswa',
        image: '/assets/gts/fas2-c.jpg',
        category: 'Kampus',
        note: 'Hunian kampus nyaman bagi mahasiswa dari berbagai daerah.',
      },
      {
        name: 'Balai Bahasa',
        image: '/assets/gts/fas2-d.jpg',
        category: 'Kampus',
        note: 'Pusat pelatihan, sertifikasi, dan pengembangan bahasa.',
      },
      {
        name: 'Perpustakaan',
        image: '/assets/gts/fas2-h.jpg',
        category: 'Kampus',
        note: 'Koleksi buku, jurnal ilmiah, dan ruang baca tenang.',
      },
      {
        name: 'Gedung University Centre',
        image: '/assets/gts/fas2-g.jpg',
        category: 'Kampus',
        note: 'Pusat kegiatan kemahasiswaan dan organisasi intra.',
      },
      {
        name: 'ATM Centre',
        image: '/assets/gts/fas2-f.jpg',
        category: 'Kampus',
        note: 'Akses transaksi perbankan praktis di lingkungan kampus.',
      },
      {
        name: 'Multimedia Room',
        image: '/assets/gts/fas2-e.jpg',
        category: 'Kampus',
        note: 'Ruang diskusi kolaboratif dengan perangkat digital terkini.',
      },
    ],
  },
  {
    id: 'fasilitas-olahraga',
    slideNumber: 18,
    kind: 'facilities',
    shortTitle: 'Olahraga',
    title: 'Fasilitas Olahraga',
    subtitle: 'Arena Indoor & Outdoor Berstandar Kampus Nasional',
    category: 'Fasilitas',
    emotion: 'joy',
    characterImage: '/assets/gts/char-joy-peek.png',
    thumbnailImage: '/assets/gts/sport-stadion.jpg',
    voiceLine:
      'Yeeey, buat kamu yang aktif berolahraga pasti betah! Di UPI ada Gymnasium, Stadion, Kolam Renang, Lapangan Voli, Bulu Tangkis, Softball, sampai Tenis Indoor dan Outdoor!',
    facilities: [
      {
        name: 'Gymnasium',
        image: '/assets/gts/sport-gymnasium.jpg',
        category: 'Olahraga',
        note: 'Gedung serbaguna untuk olahraga indoor dan wisuda.',
      },
      {
        name: 'Stadion',
        image: '/assets/gts/sport-stadion.jpg',
        category: 'Olahraga',
        note: 'Lintasan atletik dan lapangan sepak bola terbuka.',
      },
      {
        name: 'Lapangan Bola Voli',
        image: '/assets/gts/sport-voli.jpg',
        category: 'Olahraga',
        note: 'Arena latihan dan turnamen bola voli indoor.',
      },
      {
        name: 'Lapangan Bulu Tangkis',
        image: '/assets/gts/sport-badminton.jpg',
        category: 'Olahraga',
        note: 'Berbagai lapangan bulu tangkis berstandar kompetisi.',
      },
      {
        name: 'Kolam Renang',
        image: '/assets/gts/sport-renang.jpg',
        category: 'Olahraga',
        note: 'Kolam akuatik berstandar lomba dengan tribun penonton.',
      },
      {
        name: 'Lapangan Softball',
        image: '/assets/gts/sport-softball.jpg',
        category: 'Olahraga',
        note: 'Lapangan luas khusus softball dan baseball mahasiswa.',
      },
      {
        name: 'Lapangan Tenis Outdoor',
        image: '/assets/gts/sport-tenis-out.jpg',
        category: 'Olahraga',
        note: 'Area tenis terbuka dikelilingi pepohonan rindang.',
      },
      {
        name: 'Lapangan Tenis Indoor',
        image: '/assets/gts/sport-tenis-in.jpg',
        category: 'Olahraga',
        note: 'Lapangan tenis tertutup siap pakai segala cuaca.',
      },
    ],
  },
  {
    id: 'jalur-masuk-jadwal',
    slideNumber: 19,
    kind: 'jalur-schedule',
    shortTitle: 'SNBP & SNBT 2027',
    title: 'Jalur Masuk: Jadwal Resmi 2027',
    subtitle: 'Sumber: Konferensi Pers (SNPMB) 2027 · @snpmb.snbt · snbt.id',
    category: 'Jalur Masuk',
    emotion: 'anxiety',
    characterImage: '/assets/gts/char-anxiety-think.png',
    characterPlacement: 'left',
    thumbnailImage: '/assets/gts/char-anxiety-think.png',
    voiceLine:
      'Catat baik-baik ya, jangan sampai ada satu pun tanggal yang kelewat! Pengumuman hasil SNBP 30 Maret 2027, lalu UTBK dilaksanakan 20 sampai 29 April 2027. Pastikan akun SNPMB kamu sudah simpan permanen!',
  },
  {
    id: 'jalur-masuk-mandiri',
    slideNumber: 20,
    kind: 'jalur-tracks',
    shortTitle: 'Jalur Mandiri',
    title: 'Jalur Masuk: Mandiri & SMMPTN-Barat',
    subtitle: '3 Jalur Tambahan Menuju Kampus Impianmu',
    category: 'Jalur Masuk',
    emotion: 'fear',
    characterImage: '/assets/gts/char-fear-full.png',
    characterPlacement: 'left',
    thumbnailImage: '/assets/gts/char-fear-full.png',
    voiceLine:
      'Tenang, jangan panik kalau belum lolos jalur nasional! Masih ada Seleksi Mandiri UPI, Seleksi Mandiri Prestasi Istimewa buat yang punya prestasi kejuaraan, dan SMMPTN-Barat!',
  },
  {
    id: 'beasiswa',
    slideNumber: 21,
    kind: 'scholarships',
    shortTitle: 'Beasiswa',
    title: 'Beasiswa',
    subtitle: '13 Peluang Beasiswa Pemerintah, Bank, Yayasan & Alumni',
    category: 'Beasiswa',
    emotion: 'joy',
    characterImage: '/assets/gts/char-joy-peek.png',
    thumbnailImage: '/assets/aistudio/Screenshot_2026-12-20_233648_ecbe9c9f.png',
    voiceLine:
      'Soal biaya kuliah jangan khawatir dulu! UPI punya banyak pilihan beasiswa keren seperti KIP Kuliah, Beasiswa Unggulan, Djarum Beasiswa Plus, Bank Indonesia, BSI, KSE, BAZNAS, sampai Ikatan Alumni UPI!',
  },
  {
    id: 'qa',
    slideNumber: 22,
    kind: 'qa',
    shortTitle: 'Any Q&A?',
    title: 'Any Q&A?',
    subtitle: 'Tulis pertanyaanmu seputar UPI, IMT, atau jalur masuk 2027',
    category: 'Q&A',
    emotion: 'sadness',
    characterImage: '/assets/gts/char-sadness-full.png',
    characterPlacement: 'left',
    thumbnailImage: '/assets/gts/char-sadness-full.png',
    voiceLine:
      'Kalau masih ada pertanyaan yang bikin kepikiran, tenang saja... Tulis saja di papan tanya jawab di sini. Kita bahas bareng-bareng pelan-pelan sampai kamu benar-benar yakin.',
  },
  {
    id: 'terimakasih',
    slideNumber: 23,
    kind: 'thanks',
    shortTitle: 'Terima Kasih',
    title: 'Terima Kasih!',
    subtitle: 'Sampai Jumpa di Universitas Pendidikan Indonesia · GTS 2027',
    category: 'Beranda',
    emotion: 'joy',
    characterImage: '/assets/gts/char-envy-peek.png',
    thumbnailImage: '/assets/gts/bg-headquarters.jpg',
    voiceLine:
      'Terima kasih banyak sudah menyimak presentasi GTS 2027 bareng kami semua! Jangan pernah berhenti bermimpi, sampai jumpa di kampus Universitas Pendidikan Indonesia bersama Keluarga Besar IMT!',
  },
];

export const ALL_FACILITIES: FacilityItem[] = DECK_SLIDES.flatMap(
  (slide) => slide.facilities ?? []
);

export const NAV_SECTIONS: { label: string; targetSlideId: string; matchCategories: DeckSlide['category'][] }[] = [
  { label: 'Beranda', targetSlideId: 'cover', matchCategories: ['Beranda'] },
  { label: 'Tentang IMT', targetSlideId: 'apa-itu-imt', matchCategories: ['IMT'] },
  { label: 'Fakultas', targetSlideId: 'fakultas-intro', matchCategories: ['Fakultas'] },
  { label: 'Kamda', targetSlideId: 'kamda-tasikmalaya', matchCategories: ['Kamda'] },
  { label: 'Fasilitas', targetSlideId: 'fasilitas-1', matchCategories: ['Fasilitas'] },
  { label: 'Jalur Masuk', targetSlideId: 'jalur-masuk-jadwal', matchCategories: ['Jalur Masuk'] },
  { label: 'Beasiswa', targetSlideId: 'beasiswa', matchCategories: ['Beasiswa'] },
];
