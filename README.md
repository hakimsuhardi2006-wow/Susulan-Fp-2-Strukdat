# Proyek 2: Aplikasi Navigasi Multi Lokasi (EC234303)

Satu titik jemput, 2 sampai 5 titik antar di sekitar ITS dan Unair Kampus C.

## Cara menjalankan
Buka folder ini di VS Code, lalu jalankan index.html dengan ekstensi Live Server (perlu internet).

## Cara memakai
1. Klik satu titik jemput, lalu titik-titik antar.
2. Pilih **Sesuai Urutan**, **Otomatis (Greedy)**, atau **Bandingkan**.

## Video simulasi

https://github.com/user-attachments/assets/8c96ea35-0f2a-425d-a64c-13ca4f587cd4


## Cara kerja
- **Graph** berbobot tak berarah, disimpan sebagai adjacency list. Simpul = lokasi, sisi = jalan.
- **Bobot** = jarak garis lurus (haversine), bukan jarak berkendara. Koordinat simpul adalah perkiraan.
- **Dijkstra** mencari jalur terpendek antara dua titik, O(V²) tanpa priority queue.
- **Sesuai Urutan** menjalankan Dijkstra dari satu titik antar ke titik berikutnya.
- **Greedy** selalu memilih titik antar terdekat (menurut Dijkstra) dari posisi sekarang. Cepat, tetapi tidak menjamin total paling pendek.

## Berkas
| Berkas | Isi |
|---|---|
| `algoritma.js` | Graph, haversine, Dijkstra, Greedy |
| `app.js` | Peta Leaflet dan interaksi |
| `index.html` | Tampilan |
