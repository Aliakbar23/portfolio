# Panduan Gerbang Unduhan (Follow TikTok)

Setiap tombol **ZIP**, **APK**, dan **installer EXE** sekarang membuka dialog yang meminta pengunjung membuka TikTok dan follow dulu. Setelah itu tombol **Lanjut unduh** aktif.

## Alurnya

1. Pengunjung klik tombol ZIP/Unduh.
2. Dialog muncul: **Buka TikTok** (tab baru) → **Lanjut unduh** (terkunci).
3. Setelah membuka TikTok, kembali ke tab situs. Tombol **Lanjut unduh** aktif.
4. Klik tombol itu → file terunduh (atau halaman release GitHub terbuka untuk APK/EXE).

**Yang digerbang:** ZIP source, APK, EXE.
**Yang tidak digerbang:** tombol Source, Live, Release notes, dan link dokumentasi — semuanya tetap langsung supaya kode bisa diverifikasi.

## Di mana mengubah link TikTok?

- URL ada di `src/portfolio.json` → `profile.tiktokUrl`.
- Dipakai Navbar, Home, dan dialog unduhan lewat `src/App.tsx`.
- Kalau `tiktokUrl` kosong, `src/App.tsx` memakai fallback `https://www.tiktok.com/@maarb_p`. Ganti fallback itu kalau handle berubah.

## Batas jujur

Situs ini statis, jadi **tidak bisa membaca status follow TikTok** seseorang. Yang dilakukan gerbang ini adalah memastikan pengunjung membuka TikTok dulu sebelum tombol unduh aktif. Ini gerbang kepercayaan, bukan verifikasi server-side.

Kalau nanti butuh verifikasi follow yang benar-benar valid, itu perlu TikTok Login Kit/OAuth + backend, dan belum tersedia di proyek ini. Jangan menulis “terverifikasi” di UI kalau belum ada pengecekan server.

## Peta file

| Tombol | Sumber file | Perlu Google Drive? |
|---|---|---|
| BacaKu APK | `public/download/BacaKu.apk` | Tidak. Pindahkan ke Drive hanya kalau file 76 MB tidak mau ikut deploy; lalu ganti `fileUrl` di `src/content.ts`. |
| AgriLog APK | Release GitHub `Agrilog v1.0.0` | Tidak |
| Pintas EXE | Release GitHub `Pintas v0.2.2` | Tidak |
| ZIP source | `https://github.com/Aliakbar23/<repo>/archive/HEAD.zip` | Tidak |

Tidak ada ouo.io lagi di alur ini. Kalau suatu saat ingin menambahkannya, ouo bisa ditaruh sebagai tujuan akhir di dalam dialog, tapi itu berarti dua lapis gerbang dan biasanya menurunkan jumlah unduhan.

## Checklist

- [ ] Klik ZIP di Source Code → dialog muncul, tombol unduh masih terkunci.
- [ ] Klik **Buka TikTok** → tab TikTok terbuka, tombol unduh aktif setelah kembali.
- [ ] Klik **Lanjut unduh** → file benar-benar terunduh.
- [ ] APK BacaKu, AgriLog, dan Pintas mengikuti alur yang sama.
- [ ] Tombol Source/Live/Release notes tetap langsung tanpa dialog.
- [ ] Di HP, dialog bisa ditutup dan halaman di belakang tidak ikut scroll.
