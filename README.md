# Portofolio

Website portofolio pribadi sederhana milik **Luthfi Abdillah**, dibangun dengan HTML, CSS, dan JavaScript murni dalam satu file (`porto.html`).

## Bagian Halaman

- **Intro** (`#intro`) — Layar pembuka dengan nama dan tombol `Continue`.
- **About me** (`#about`) — Menu navigasi menuju Education, Work experience, Interests, dan Contact.
- **Education** (`#education`) — Latar belakang pendidikan (mahasiswa Informatika semester 1 di UPNVJ).
- **Work experience** (`#work`) — Bagian pengalaman kerja (siap diperbarui).
- **Interests** (`#interests`) — Minat di bidang UI/UX design dan cybersecurity.
- **Contact** (`#contact`) — Tautan menuju Instagram, Email, dan GitHub.

## Fitur

- **Single-file** — Seluruh struktur, style, dan logika berada di `porto.html` tanpa build tool atau dependensi tambahan.
- **Navigasi berbasis hash** — Berpindah antar bagian tanpa reload halaman.
- **Animasi transisi halaman** — Efek gulir vertikal dengan **View Transitions API** yang menyesuaikan arah maju/mundur, serta menghormati preferensi `prefers-reduced-motion`.
- **Responsif** — Menggunakan meta viewport dan tipografi fleksibel (`clamp()`).
- **Tampilan visual** — Menggunakan Google Fonts (**Italiana** untuk judul, **Jura** untuk teks dan tombol), palet warna `#14201c`, `#d9b45a`, dan `#ede6d3`, serta tombol bersudut terpotong (`clip-path`).

## Struktur File

```text
Portofolio/
├── porto.html   # File utama (HTML, CSS, dan JavaScript)
├── README.md    # Dokumentasi repository
└── .gitignore   # Mengabaikan folder .vscode/
```

## Cara Menjalankan

```bash
git clone https://github.com/filuthfii/Portofolio.git
cd Portofolio
```

Setelah itu, buka file `porto.html` langsung di browser (atau jalankan dengan ekstensi Live Server di VS Code).

## Kontak

- **GitHub**: [github.com/filuthfii](https://github.com/filuthfii)
- **Instagram**: [@p1ieee](https://instagram.com/p1ieee)
- **Email**: [luthfiabdillah1165@gmail.com](mailto:luthfiabdillah1165@gmail.com)
