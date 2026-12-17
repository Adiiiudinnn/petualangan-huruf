# 🌈 Petualangan Dunia Huruf

Game edukasi interaktif berbahasa Indonesia untuk membantu anak usia dini (TK/PAUD) belajar mengenal huruf alfabet **A–Z**, membedakan vokal dan konsonan, mencocokkan huruf besar-kecil, hingga menyusun kata sederhana sambil bermain.

---

## ✨ Fitur Utama

### 🎮 6 Aktivitas Belajar & Permainan
1. **🔤 Kenalan Huruf** — Mengenal huruf A–Z dengan filter **Semua (26)**, **Vokal (5)**, dan **Konsonan (21)**, fitur **Baca Berurutan**, serta **Kartu Pintar** (huruf besar & kecil, contoh benda, dan pemenggalan suku kata).
2. **🎯 Vokal & Konsonan** — Kuis 10 soal untuk membedakan huruf vokal (`A, I, U, E, O`) dan konsonan.
3. **🧩 Pasangkan Huruf** — Kuis 10 soal mencocokkan huruf kapital dengan huruf kecil yang tepat.
4. **🎁 Tebak Benda** — Kuis 10 soal menebak nama benda berdasarkan gambar dan huruf awal.
5. **🎧 Tebak Suara** — Kuis 10 soal audio untuk mendengarkan pelafalan huruf lalu memilih kartu huruf yang sesuai.
6. **🪄 Susun Kata** — Merangkai 8 kata benda dari ubin huruf acak lengkap dengan tombol bantuan dan ulangi.

### ⭐ Progres, Audio, & Pencapaian
- **Suara & Efek Audio**: Pelafalan Bahasa Indonesia menggunakan Web Speech API (`id-ID`) dan efek suara ceria berbasis Web Audio API (dengan tombol aktifkan/matikan suara di header).
- **Koleksi Stiker & Progres**: Total bintang, poin, rekor terbaik tiap permainan, huruf yang sudah dipelajari, dan **8 stiker pencapaian** tersimpan otomatis di `localStorage`.
- **Dukungan Keyboard di Kuis**: Tekan tombol `1`–`4` untuk memilih jawaban dan `Enter`/`Space` untuk lanjut ke soal berikutnya.
- **Responsif**: Nyaman dimainkan di desktop, tablet, maupun ponsel.

---

## 🛠️ Teknologi yang Digunakan

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **CSS3** (animasi, tata letak grid/flexbox responsif, tipografi Google Fonts `Fredoka` & `Nunito`)
- **Web Audio API** & **Web Speech API**
- **ESLint 10** untuk pemeriksaan kualitas kode

---

## 📁 Struktur Project

```text
petualangan-huruf/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── alphabet.js        # Data huruf A-Z, kosakata Susun Kata, daftar game & stiker
    ├── utils/
    │   ├── sound.js           # Efek suara Web Audio API & pelafalan SpeechSynthesis
    │   └── storage.js         # Penyimpanan progres ke localStorage & evaluasi stiker
    └── components/
        ├── Header.jsx         # Navigasi atas, total bintang, stiker, & tombol suara
        ├── HomeView.jsx       # Beranda, hero, daftar permainan, & pratinjau alfabet
        ├── AlphabetGrid.jsx   # Grid kartu huruf A-Z
        ├── AlphabetView.jsx   # Mode belajar alfabet + Kartu Pintar & baca berurutan
        ├── QuizView.jsx       # Tampilan kuis interaktif (Vokal, Pasangkan, Benda, Suara)
        ├── WordBuilderView.jsx# Permainan Susun Kata
        ├── ResultView.jsx     # Halaman hasil permainan dengan konfeti & stiker baru
        └── BadgesModal.jsx    # Modal ringkasan progres & koleksi stiker
```

---

## 🚀 Cara Menjalankan secara Lokal

Pastikan **Node.js** sudah terinstal di komputer Anda.

1. **Clone repository**
   ```bash
   git clone https://github.com/Adiiiudinnn/petualangan-huruf.git
   cd petualangan-huruf
   ```

2. **Instal dependensi**
   ```bash
   npm install
   ```

3. **Jalankan mode pengembangan**
   ```bash
   npm run dev
   ```
   Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).

4. **Perintah lainnya**
   - Cek lint: `npm run lint`
   - Build produksi: `npm run build`
   - Pratinjau hasil build: `npm run preview`

---

## 💡 Catatan Browser
Fitur pelafalan huruf memanfaatkan **Web Speech API** bawaan browser dengan target bahasa `id-ID`. Untuk pengalaman suara Bahasa Indonesia terbaik, disarankan menggunakan **Google Chrome** atau **Microsoft Edge**.
