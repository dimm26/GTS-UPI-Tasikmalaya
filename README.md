<div align="center">

# GTS 2027 · IMT UPI — Inside Out Interactive Showcase

**Presentasi Web Interaktif Universitas Pendidikan Indonesia & Ikatan Mahasiswa Tasikmalaya**  
*Terinspirasi dari dunia penuh warna dan emosi **Inside Out 2** — lengkap dengan transisi morph, animasi sinematik, dan suara karakter emosi di setiap slide.*

<p>
  <img alt="React 19" src="https://img.shields.io/badge/React-19.0.1-61DAFB?style=for-the-badge&logo=react&logoColor=0b1120" />
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-Animated-FF0080?style=for-the-badge&logo=framer&logoColor=white" />
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-Motion-88CE02?style=for-the-badge&logo=greensock&logoColor=0b1120" />
</p>

<p>
  <strong>23 Slide Interaktif</strong> · <strong>9 Fakultas</strong> · <strong>5 Kampus Daerah</strong> · <strong>158 Program Studi</strong> · <strong>13 Beasiswa</strong> · <strong>7 Karakter Emosi Bersuara</strong>
</p>

---

[Tentang Proyek](#-tentang-proyek) •
[Fitur Utama](#-fitur-utama) •
[7 Karakter Emosi](#-7-karakter-emosi--profil-suara) •
[Daftar 23 Slide](#-struktur-lengkap-23-slide-presentasi) •
[Data Akademik](#-ringkasan-data-akademik--seleksi-2027) •
[Arsitektur](#-arsitektur--tech-stack) •
[Instalasi](#-panduan-instalasi--menjalankan)

</div>

---

## Tentang Proyek

**GTS 2027 · IMT UPI Inside Out Showcase** adalah aplikasi web presentasi interaktif yang mentransformasikan materi sosialisasi **Goes To School (GTS) 2027** milik **Ikatan Mahasiswa Tasikmalaya (IMT)** di **Universitas Pendidikan Indonesia (UPI)** dari file PowerPoint statis menjadi pengalaman digital yang hidup, responsif, dan menyenangkan.

Alih-alih sekadar menampilkan slide satu arah, website ini mengadopsi konsep **Markas Besar Emosi (Headquarters)** dengan navigasi *card-morph* vertikal yang memungkinkan calon mahasiswa baru (maba) mengeksplorasi kampus Bumi Siliwangi Bandung dan seluruh Kampus Daerah (Kamda) se-UPI Raya sambil ditemani oleh **7 karakter emosi**—masing-masing dengan warna khas, ekspresi unik, gaya narasi, dan **suara berbahasa Indonesia**.

### Mengapa Proyek Ini Menarik?

- **Visual Bercerita (Storytelling UI):** Menggabungkan tata letak *carousel* kartu emosi vertikal dan rel navigasi sisi kiri yang berotasi (*vertical rotated emotion rail*) sehingga berpindah antar-slide terasa seperti menekan konsol memori di film animasi.
- **Informasi Kampus Lengkap & Terstruktur:** Seluruh data 9 fakultas, 5 kampus daerah, 13 fasilitas kampus, 8 fasilitas olahraga, jadwal resmi SNBP & UTBK-SNBT 2027, 3 jalur mandiri, serta 13 beasiswa disusun rapi, dapat dicari, dan difilter secara instan.
- **Pengalaman Multi-Indra:** Dilengkapi **Voice Console** di setiap slide yang memutar narasi unik sesuai kepribadian emosi, efek bunyi lonceng *memory orb* halus via Web Audio API, dan *waveform visualizer* animasi.
- **Responsif & Ringan:** Dirancang agar tetap nyaman diakses di proyektor kelas (desktop 1440px+), laptop, tablet, maupun ponsel siswa (390px+).

---

## Fitur Utama

### 1. Interactive Emotion Card Deck & Morph Transitions
- **Beranda Headquarters:** Menampilkan logo resmi **UPI**, **IMT**, dan **GTS 2027**, ilustrasi ruang kendali emosi, ringkasan angka presentasi, serta dek 7 kartu emosi interaktif.
- **Vertical Rotated Emotion Rail:** Di sisi kiri setiap slide aktif, tersedia rel navigasi vertikal yang menampilkan slide sebelumnya, karakter aktif beserta nomor slide, dan slide berikutnya.
- **Bottom Clip Strip:** Deretan *thumbnail* horizontal 23 slide di bagian bawah agar presenter maupun audiens bisa melompat cepat ke bagian mana pun dengan satu klik.
- **Animasi Dual-Engine:**
  - **Framer Motion** menangani transisi *morph* antar slide, indikator tab navigasi (`layoutId`), animasi *waveform* suara, *hover lift* kartu, dan dialog *lightbox*.
  - **GSAP** menangani gerakan *ambient floating memory orbs* secara terus-menerus serta animasi masuk (*micro-bounce*) karakter emosi di setiap pergantian halaman.

### 2. Suara Karakter Emosi di Setiap Halaman (Voice Console)
- **Narasi Unik per Slide:** Setiap slide (1–23) memiliki naskah narasi berbahasa Indonesia yang ditulis khusus mengikuti gaya bicara karakter pemandunya.
- **Server-Side Text-to-Speech:** Menggunakan endpoint `POST /api/voice` berbasis Express dan model `@google/genai` (`gemini-3.8-flash-lite-tts` pada `apiVersion: "v1beta"`), mengembalikan berkas `audio/wav` berkualitas 24 kHz mono 16-bit.
- **Dua Lapisan Cache:**
  - *Server-side bounded in-memory cache* (maks. 60 entri) untuk mempercepat respons permintaan berulang.
  - *Client-side Object URL cache* sehingga memutar ulang suara di slide yang sama terasa instan tanpa memanggil ulang server.
- **Mode Putar Otomatis (Auto-Speak):** Presenter dapat mengaktifkan tombol **Otomatis** agar narasi karakter langsung dimulai saat berpindah slide.
- **Transkrip & Equalizer Live:** Tombol **Lihat Teks** menampilkan subtitle narasi, sementara 6 batang *equalizer* bergerak mengikuti status pemutaran.
- **Opsi Suara Perangkat:** Jika layanan suara server sedang tidak tersedia atau kuota penuh, pesan status ditampilkan secara jujur beserta tombol **Pakai Suara Perangkat** (Web Speech API `id-ID` dengan penyesuaian *pitch* & *rate* tiap emosi).
- **Chime Memory Orb:** Efek bunyi kristal lembut yang disintesis secara prosedural menggunakan Web Audio API dengan nada unik untuk tiap emosi.

### 3. Pencarian, Filter Jenjang & Tabel Super Halus
- Pada semua 9 halaman Fakultas, pengunjung dapat mencari nama program studi secara *real-time* dan memfilter berdasarkan jenjang (`Semua`, `D4`, `S1`, `S2`, `S3`, `Profesi`).
- Dilengkapi kartu ringkasan jumlah program studi per jenjang dengan tipografi angka sejajar (*tabular numerals*).
- Lapisan *scroll* tabel dioptimalkan di sisi GPU sehingga tetap mulus saat digulir cepat.

### 4. Galeri Foto & Fullscreen Lightbox
- Foto asli gedung fakultas, Gedung Isola, 5 kampus daerah, 13 fasilitas akademik/penunjang, 8 fasilitas olahraga, serta kolase logo beasiswa dapat diperbesar ke layar penuh melalui modal **Lightbox** yang mendukung tombol `Escape` dan klik area luar.

### 5. Jadwal Resmi SNBP & UTBK-SNBT 2027 Interaktif
- Menampilkan jadwal lengkap **SNBP 2027** (8 tahap) dan **UTBK-SNBT 2027** (7 tahap) lengkap dengan tab filter (`Semua Jadwal`, `SNBP 2027`, `UTBK-SNBT 2027`), sorotan kuning untuk tanggal penting utama, catatan batas waktu, serta tips pendaftaran.
- Dilengkapi halaman jalur lanjutan: **Seleksi Mandiri UPI**, **Seleksi Mandiri Prestasi Istimewa**, dan **SMMPTN-Barat**.

### 6. Direktori Beasiswa & Kolase Logo
- Menampilkan kolase logo beasiswa yang bisa diperbesar di *lightbox*, disandingkan dengan direktori 13 beasiswa yang dapat dicari dan difilter per kategori (`Semua`, `Pemerintah`, `Perbankan`, `Yayasan`, `Alumni`).

### 7. Papan Q&A Interaktif (LocalStorage)
- Pengunjung dapat membaca pertanyaan umum (FAQ) seputar IMT, SNBP/UTBK 2027, jalur masuk, dan beasiswa.
- Tersedia formulir kirim pertanyaan baru (nama/asal sekolah opsional, validasi minimal 6 karakter, dan pilihan *mood* karakter emosi) yang otomatis tersimpan di `localStorage` browser (`gts2027_imt_qa_entries_v1`) serta tombol hapus untuk pertanyaan buatan pengguna.

### 8. Slide Penutup 7 Kolom Warna Emosi
- Slide terakhir (**Terima Kasih!**) terinspirasi dari visual 7 kolom vertikal warna-warni khas Inside Out 2, menampilkan seluruh karakter emosi berdiri berdampingan di belakang logo UPI, IMT, GTS 2027, dan tombol aksi kembali ke beranda atau cek jadwal 2027.

---

## 7 Karakter Emosi & Profil Suara

Setiap karakter memiliki palet warna identitas, gaya bicara, profil suara TTS, serta bagian materi yang dipandu:

| Karakter | Makna (ID) | Warna Kartu | Profil Suara TTS | Karakterisasi Narasi | Materi Utama yang Dipandu |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **Joy** | Ceria | `#f6dc35` | `Zephyr` | Sangat ceria, hangat, antusias, dan optimis | Beranda, Fakultas & Prodi, FPEB, FPOK, Fasilitas Olahraga, Beasiswa, Terima Kasih |
| **Anger** | Semangat | `#e03c28` | `Fenrir` | Tegas, berapi-api, dramatis namun lucu & memotivasi | FIP, Kamda Cibiru & Serang |
| **Disgust** | Kritis | `#5eb93f` | `Kore` | Ekspresif, percaya diri, sedikit *sassy* & jenaka | FPBS, FPMIPA, Fasilitas Akademik & Penunjang |
| **Sadness** | Empati | `#3b82d6` | `Charon` | Lembut, pelan, penuh empati & hangat | FPSD, Papan Any Q&A? |
| **Fear** | Teliti | `#9b6be0` | `Puck` | Sedikit gugup, hati-hati, perhatian agar tidak ada info terlewat | Kamda Tasikmalaya, Jalur Mandiri & SMMPTN-Barat |
| **Anxiety** | Terencana | `#f07c24` | `Puck` | Cepat, energik, terstruktur & perfeksionis soal jadwal | FPTI, Kamda Purwakarta & Sumedang, Jadwal SNBP & UTBK-SNBT 2027 |
| **Envy** | Takjub | `#1fa8a8` | `Zephyr` | Terkagum-kagum, menggemaskan & penuh rasa ingin tahu | Apa Itu IMT?, FPIPS, FK, Fasilitas Kampus |

---

## Struktur Lengkap 23 Slide Presentasi

Website ini memuat seluruh 23 slide asli dari materi **GTS 2027 · IMT UPI**:

| No. | ID Slide | Kategori | Judul Slide | Karakter | Sorotan Konten |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | `cover` | Beranda | Universitas Pendidikan Indonesia | Joy | Hero *split*, logo UPI/IMT/GTS, dek 7 kartu emosi |
| 2 | `apa-itu-imt` | IMT | Apa Itu IMT? | Envy | Profil paguyuban mahasiswa Tasikmalaya se-UPI Raya & misi GTS 2027 |
| 3 | `fakultas-intro` | Fakultas | Fakultas dan Program Studi | Joy | Foto ikonik Gedung Isola + tombol pintas ke 9 fakultas |
| 4 | `fip` | Fakultas | Fakultas Ilmu Pendidikan (FIP) | Anger | 21 prodi (S1: 9, S2: 7, S3: 5) + foto gedung |
| 5 | `fpbs` | Fakultas | Fakultas Pendidikan Bahasa dan Sastra (FPBS) | Disgust | 17 prodi (S1: 10, S2: 5, S3: 2) + foto gedung |
| 6 | `fpeb` | Fakultas | Fakultas Pendidikan Ekonomi dan Bisnis (FPEB) | Joy | 12 prodi (S1: 7, S2: 3, S3: 2) + foto gedung |
| 7 | `fpips` | Fakultas | Fakultas Pendidikan Ilmu Pengetahuan Sosial (FPIPS) | Envy | 25 prodi (D4: 1, S1: 13, S2: 6, S3: 5) + foto gedung |
| 8 | `fpti` | Fakultas | Fakultas Pendidikan Teknik dan Industri (FPTI) | Anxiety | 19 prodi (S1: 17, S2: 1, Profesi: 1) + foto gedung |
| 9 | `fpok` | Fakultas | Fakultas Pendidikan Olahraga dan Kesehatan (FPOK) | Joy | 8 prodi (S1: 7, Profesi: 1) + foto gedung |
| 10 | `fpmipa` | Fakultas | Fakultas Pendidikan Matematika dan Pengetahuan Alam (FPMIPA) | Disgust | 20 prodi (S1: 11, S2: 7, S3: 2) + foto gedung |
| 11 | `fpsd` | Fakultas | Fakultas Pendidikan Seni dan Desain (FPSD) | Sadness | 6 prodi (S1: 6) + foto gedung |
| 12 | `fk` | Fakultas | Fakultas Kedokteran (FK) | Envy | 2 prodi (S1: 1, Profesi: 1) + foto gedung |
| 13 | `kamda-tasikmalaya` | Kamda | UPI Kamda Tasikmalaya | Fear | 6 prodi (S1: 5, S2: 1) + foto kampus Tasikmalaya |
| 14 | `kamda-cibiru-serang` | Kamda | UPI Kamda Cibiru & Serang | Anger | Perbandingan Cibiru (6 prodi) & Serang (5 prodi) |
| 15 | `kamda-purwakarta-sumedang` | Kamda | UPI Kamda Purwakarta & Sumedang | Anxiety | Perbandingan Purwakarta (5 prodi) & Sumedang (6 prodi) |
| 16 | `fasilitas-1` | Fasilitas | Fasilitas Kampus | Envy | Poliklinik, Masjid Al-Furqon, University Center, Museum Pendidikan Nasional, Ruang Kuliah |
| 17 | `fasilitas-2` | Fasilitas | Fasilitas Akademik & Penunjang | Disgust | Gedung Isola, Micro Teaching, Asrama, Balai Bahasa, Perpustakaan, University Centre, ATM Centre, Multimedia Room |
| 18 | `fasilitas-olahraga` | Fasilitas | Fasilitas Olahraga | Joy | Gymnasium, Stadion, Bola Voli, Bulu Tangkis, Kolam Renang, Softball, Tenis Outdoor & Indoor |
| 19 | `jalur-masuk-jadwal` | Jalur Masuk | Jalur Masuk: Jadwal Resmi 2027 | Anxiety | Tabel interaktif SNBP 2027 & UTBK-SNBT 2027 |
| 20 | `jalur-masuk-mandiri` | Jalur Masuk | Jalur Masuk: Mandiri & SMMPTN-Barat | Fear | Penjelasan 3 jalur tambahan UPI & BKS PTN-Barat |
| 21 | `beasiswa` | Beasiswa | Beasiswa | Joy | Kolase logo terbaru + pencarian 13 beasiswa |
| 22 | `qa` | Q&A | Any Q&A? | Sadness | FAQ + papan pengiriman pertanyaan interaktif |
| 23 | `terimakasih` | Beranda | Terima Kasih! | Joy | Penutup 7 kolom warna emosi + pintasan ulang |

---

## Ringkasan Data Akademik & Seleksi 2027

- **Total Program Studi Terdata:** **158 Program Studi**
  - **9 Fakultas Kampus Pusat (Bumi Siliwangi):** **130 Program Studi** (FIP 21, FPBS 17, FPEB 12, FPIPS 25, FPTI 19, FPOK 8, FPMIPA 20, FPSD 6, FK 2).
  - **5 Kampus Daerah (Kamda):** **28 Program Studi** (Tasikmalaya 6, Cibiru 6, Serang 5, Purwakarta 5, Sumedang 6).
- **Highlight Tanggal Penting SNPMB 2027:**
  - Pengumuman kuota sekolah SNBP: **29 Des 2026**
  - Pendaftaran SNBP: **2 – 16 Feb 2027**
  - **Pengumuman hasil SNBP: 30 Mar 2027**
  - Pendaftaran UTBK-SNBT: **29 Mar – 5 Apr 2027**
  - **Pelaksanaan UTBK: 20 – 29 Apr 2027** (10 hari · 2 sesi per hari)
  - Pengumuman hasil SNBT: **1 Jun 2027**
- **Kategori Beasiswa (13 Program):**
  - *Pemerintah:* KIP Kuliah, Beasiswa Unggulan, PBSB (Kemenag)
  - *Perbankan:* CIMB Niaga, BSI Scholarship, Bank Indonesia
  - *Yayasan:* KSE, Bright Scholarship, Glow & Lovely, Djarum Beasiswa Plus, Kaleeya, BAZNAS
  - *Alumni:* Beasiswa Ikatan Alumni UPI

---

## Arsitektur & Tech Stack

| Lapisan | Teknologi | Peran |
| :--- | :--- | :--- |
| **UI Framework** | React 19 (`react`, `react-dom`) | Antarmuka modular berbasis *hooks* |
| **Bahasa** | TypeScript 7 | Pengetikan ketat untuk data 23 slide, profil emosi, & API |
| **Build & Dev Server** | Vite 8 + `tsx` | *Bundling* cepat & penyajian modul frontend |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | Tema kustom, tipografi *Bricolage Grotesque* + *Plus Jakarta Sans* + *JetBrains Mono* |
| **Animasi** | Framer Motion & GSAP | Transisi *morph* slide, *layoutId*, equalizer, *ambient orbs*, & karakter *bounce* |
| **Ikonografi** | Lucide React | Ikon fungsional konsisten & ringan |
| **Backend API** | Express 4 (`server.ts`) | Melayani aset produksi (`dist/`) & rute proxy server-side TTS |
| **Layanan Suara** | `@google/genai` (`gemini-3.8-flash-lite-tts`) | Sintesis suara karakter emosi berbahasa Indonesia (`audio/wav`) |
| **Unit Testing** | `node:test` + `node:assert/strict` | Pengujian logika murni filter, hitungan prodi, beasiswa & navigasi |

### Alur Kerja Sistem Suara Karakter Emosi

```mermaid
flowchart LR
    A[Pengguna klik 'Suara Emosi'] --> B[Play Chime Memory Orb - Web Audio]
    A --> C{Ada di cache client?}
    C -- Ya --> D[Putar Audio WAV Instan]
    C -- Tidak --> E[POST /api/voice]
    E --> F{Ada di cache server?}
    F -- Ya --> G[Kirim Base64 WAV]
    F -- Tidak --> H[Gemini 3.8 Flash Lite TTS - v1beta]
    H -- Sukses --> I[Simpan ke Cache & Kirim WAV]
    H -- Gagal / Kuota / Offline --> J[Tampilkan Pesan + Opsi Suara Perangkat]
    G --> D
    I --> D
    J --> K[Web Speech API id-ID dengan Tuning Pitch & Rate]
```

---

## Struktur Folder Proyek

```text
.
├── public/
│   └── assets/
│       ├── aistudio/              # Lampiran asli (PDF sumber & gambar logo beasiswa terbaru)
│       └── gts/                   # Aset gambar hasil ekstraksi (gedung, karakter transparan, logo, fasilitas)
├── src/
│   ├── components/
│   │   ├── AmbientOrbs.tsx        # Animasi GSAP bola memori melayang di latar belakang
│   │   ├── EmotionDeckStrip.tsx   # Dek 7 kartu emosi vertikal di halaman Beranda
│   │   ├── Lightbox.tsx           # Dialog pratinjau foto layar penuh (support ESC)
│   │   ├── SlideViews.tsx         # Seluruh tampilan konten interaktif (IMT, Fakultas, Kamda, dll.)
│   │   ├── TopNav.tsx             # Bilah navigasi responsif 3-zona + menu seluler
│   │   └── VoiceConsole.tsx       # Pemutar suara karakter emosi, waveform, transkrip & auto-speak
│   ├── data/
│   │   └── slides.ts              # Data lengkap 23 slide, 7 emosi, jadwal 2027, beasiswa & FAQ
│   ├── utils/
│   │   ├── deckLogic.ts           # Logika murni filter prodi, beasiswa, hitungan & navigasi
│   │   ├── deckLogic.test.ts      # Unit test berbasis node:test
│   │   └── emotionVoice.ts        # Web Audio chime, konversi Base64 ke WAV URL & fallback suara perangkat
│   ├── App.tsx                    # Shell utama, vertical emotion rail, keyboard shortcuts & clip strip
│   ├── index.css                  # Konfigurasi Tailwind v4, font & utilitas smooth scroll GPU
│   └── main.tsx                   # Entry point React
├── .env.example                   # Contoh variabel environment (tanpa secret asli)
├── index.html                     # Entry HTML, meta OpenGraph & Google Fonts
├── metadata.json                  # Metadata aplikasi
├── package.json                   # Daftar dependensi & skrip npm
├── server.ts                      # Server Express + Vite middleware + endpoint /api/voice
├── tsconfig.json                  # Konfigurasi TypeScript
└── vite.config.ts                 # Konfigurasi build Vite & plugin copy aset
```

---

## Panduan Instalasi & Menjalankan

### Prasyarat
- **Node.js** versi `20+` (disarankan `22 LTS`)
- **npm** (bawaan Node.js)
- Kunci API **Gemini** (opsional namun direkomendasikan agar fitur suara karakter AI aktif penuh)

### 1. Salin Repositori & Pasang Dependensi

```bash
npm install
```

### 2. Konfigurasi Environment Variable

Salin `.env.example` menjadi `.env` lalu isi nilainya:

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY="MASUKKAN_API_KEY_GEMINI_DI_SINI"
APP_URL="http://localhost:3000"
```

> **Catatan:** Jangan pernah membagikan file `.env` ke repositori publik. Kunci API hanya dibaca di sisi server (`server.ts`) dan tidak pernah dikirim ke browser.

### 3. Menjalankan Server Development

```bash
npm run dev
```

Aplikasi akan berjalan di **`http://localhost:3000`** (Express menjalankan `vite.middlewares` secara otomatis bersama rute API `/api/*`).

### 4. Perintah Berguna Lainnya

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server development penuh (Express + Vite) pada port `3000` |
| `npm run build` | Membangun bundle produksi frontend ke folder `dist/` |
| `npm start` | Menjalankan server produksi dari `server.ts` (melayani `dist/` & `/api/*`) |
| `npm run lint` | Menjalankan pemeriksaan tipe TypeScript (`tsc --noEmit`) |
| `npx --yes tsx --test src/utils/deckLogic.test.ts` | Menjalankan seluruh unit test logika presentasi |
| `npm run clean` | Membersihkan hasil build (`dist/` dan `server.js`) |

### 5. Deploy ke Vercel

Proyek ini sudah dilengkapi **Vercel Serverless Functions** di folder `api/` (`api/voice.ts`, `api/qa.ts`, dan `api/health.ts`) serta `vercel.json` agar fitur suara karakter emosi dan Q&A privat aktif saat di-deploy ke Vercel (karena `server.ts` Express tidak otomatis berjalan di hosting statis Vercel).

1. *Push* seluruh perubahan (termasuk folder `api/` dan `vercel.json`) ke repositori GitHub.
2. Buka dashboard proyek di **Vercel → Settings → Environment Variables**.
3. Tambahkan variabel berikut (centang `Production`, `Preview`, dan `Development`):
   - **`GEMINI_API_KEY`**: API key Gemini milikmu (untuk suara karakter emosi).
   - **`GOOGLE_SHEETS_WEBHOOK_URL`**: URL Web App Google Apps Script yang terhubung ke Google Sheet pribadimu (untuk menerima pertanyaan Q&A secara privat).
   - *(Opsional alternatif Google Form)*: `GOOGLE_FORM_RESPONSE_URL`, `GOOGLE_FORM_QUESTION_ENTRY`, `GOOGLE_FORM_AUTHOR_ENTRY`, `GOOGLE_FORM_EMOTION_ENTRY`.
4. Lakukan **Redeploy** pada proyek Vercel agar variabel lingkungan serta fungsi `/api/voice` dan `/api/qa` aktif.
5. Verifikasi di `https://<domain-vercel-kamu>/api/health` — pastikan mengembalikan `{"ok":true,"ttsConfigured":true,"qaConfigured":true}`.

---

## Referensi API Server

### `GET /api/health`
Memeriksa kesehatan server dan status ketersediaan konfigurasi suara TTS serta Q&A privat.

```json
{
  "ok": true,
  "ttsConfigured": true,
  "qaConfigured": true
}
```

### `POST /api/qa`
Meneruskan pertanyaan peserta secara privat ke Google Sheets (melalui Apps Script Web App) atau Google Form pemilik proyek. Pertanyaan tidak ditampilkan kembali ke publik.

**Request Body:**
```json
{
  "author": "Raka · SMAN 1 Tasikmalaya",
  "question": "Apakah jalur SNBP bisa memilih dua prodi di UPI?",
  "emotion": "anxiety"
}
```

### `POST /api/voice`
Menghasilkan audio narasi karakter emosi dalam format WAV base64 (`audio/wav`, 24 kHz, mono, 16-bit).

**Request Body:**
```json
{
  "text": "Halo semuanya! Selamat datang di markas emosi GTS 2027!",
  "emotion": "joy",
  "slideId": "cover"
}
```

**Response Sukses (`200 OK`):**
```json
{
  "audio": "<base64-encoded-wav>",
  "mimeType": "audio/wav",
  "cached": false,
  "emotion": "joy"
}
```

**Kode Error yang Ditangani:**
- `400`: Teks kosong atau melebihi 900 karakter.
- `403`: Kunci layanan suara tidak valid.
- `429`: Batas kuota layanan suara sedang penuh.
- `502`: Upstream TTS gagal mengembalikan audio.
- `503`: `GEMINI_API_KEY` belum dikonfigurasi di server.

---

## Kontrol Keyboard, Parameter URL & Aksesibilitas

### Pintasan Keyboard
| Tombol | Aksi |
| :--- | :--- |
| `→` (Panah Kanan) | Pindah ke slide berikutnya (*wrap-around* dari 23 ke 1) |
| `←` (Panah Kiri) | Pindah ke slide sebelumnya (*wrap-around* dari 1 ke 23) |
| `Escape` | Menutup **Lightbox** foto (jika terbuka), atau kembali ke **Beranda** |

### Parameter URL Langsung
Buka slide tertentu secara instan menggunakan query parameter `?slide=`:
- `?slide=fpips` → langsung membuka Fakultas Pendidikan Ilmu Pengetahuan Sosial
- `?slide=jalur-masuk-jadwal` → langsung membuka Jadwal Resmi SNBP & UTBK-SNBT 2027
- `?slide=beasiswa` → langsung membuka halaman Beasiswa
- `?slide=23` → membuka berdasarkan nomor slide (`1`–`23`)

### Prinsip Aksesibilitas
- Seluruh kontrol interaktif menggunakan elemen HTML semantik (`<button>`, `<nav>`, `<main>`, `role="dialog"`, `role="tablist"`).
- Fokus keyboard terlihat jelas dengan cincin kontras kuning (`#f6dc35`).
- Menghormati preferensi sistem **`prefers-reduced-motion`** dengan menonaktifkan animasi *ambient* dan *bounce* bila diaktifkan pengguna.

---

## Optimasi Performa

Agar pengalaman presentasi tetap lancar di laptop sekolah maupun perangkat *mobile*:
- **GPU-Isolated Smooth Scroll:** Wadah tabel program studi dan daftar beasiswa memakai `.smooth-scroll-panel` (`contain: layout paint`, `overscroll-behavior: contain`, `transform: translateZ(0)`, `scrollbar-gutter: stable`) dengan latar belakang putih solid agar tidak memicu *repaint* berulang.
- **Zero-Blur Backdrop:** Menghapus filter `backdrop-blur` berat pada komponen di atas latar animasi dan menghapus *box-shadow* berlapis serta `blur` pada bola memori GSAP (`force3D: true`, `contain: strict`).
- **Manajemen Memori Audio:** Semua Object URL dari audio karakter otomatis dicabut (`URL.revokeObjectURL`) saat komponen dilepas (*unmount*).

---

## Rencana Pengembangan Lanjutan (Roadmap)

- [ ] Mode **Presenter Fullscreen** khusus panggung dengan *timer* presentasi dan catatan pembicara tersembunyi.
- [ ] Dukungan **Ekspor Kartu Ringkasan** (mis. ringkasan jadwal SNBP/UTBK-SNBT 2027 ke gambar PNG atau file kalender `.ics`).
- [ ] Filter pencarian lintas fakultas global (cari 1 jurusan langsung dari seluruh 158 program studi UPI).
- [ ] Sinkronisasi papan **Q&A** lintas perangkat secara *real-time* untuk sesi tanya jawab langsung di aula sekolah.
- [ ] Mini kuis interaktif **"Emosi & Jurusan Apa yang Cocok Buatmu?"** di akhir presentasi.

---

## Ucapan Terima Kasih & Kredit

- **Ikatan Mahasiswa Tasikmalaya (IMT) UPI** — Atas materi presentasi **GTS 2027**, identitas organisasi, serta semangat berbagi informasi kampus kepada siswa-siswi Tasikmalaya.
- **Universitas Pendidikan Indonesia (UPI)** — *The Education University*, sebagai sumber informasi fakultas, kampus daerah, fasilitas, dan beasiswa.
- **SNPMB 2027** — Referensi jadwal resmi SNBP 2027 dan UTBK-SNBT 2027 (`snbt.id`).
- **Inspirasi Visual:** Konsep *Inside Out 2 Morph Deck* untuk pendekatan desain interaktif penuh warna. *(Catatan: Karakter dan tema Inside Out digunakan sebagai inspirasi edukatif non-komersial untuk kegiatan sosialisasi siswa).*

---

<div align="center">

**Sampai jumpa di Kampus Bumi Siliwangi & seluruh Kampus Daerah SE-UPI Raya!**  
*Dibuat dengan penuh semangat untuk **Goes To School 2027 · IMT UPI**.*

</div>
