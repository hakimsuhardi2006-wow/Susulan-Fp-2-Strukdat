// Simpul graph: [nama, latitude, longitude] (koordinat perkiraan)
const SIMPUL = {
  A: ["Kampus C Unair", -7.2660, 112.7845],
  B: ["RS Unair", -7.2700, 112.7848],
  C: ["Galaxy Mall", -7.2756, 112.7815],
  D: ["Gebang Putih", -7.2870, 112.7790],
  E: ["Bundaran ITS", -7.2790, 112.7905],
  F: ["Masjid Manarul", -7.2840, 112.7928],
  G: ["Perpustakaan ITS", -7.2817, 112.7955],
  H: ["Tower 2 ITS", -7.2855, 112.7965],
  I: ["Asrama ITS", -7.2905, 112.7945],
  J: ["Pakuwon City", -7.2768, 112.8070],
  K: ["Pasar Keputih", -7.2940, 112.8010],
  L: ["Terminal Keputih", -7.2975, 112.8040],
};

// Sisi graph (jalan dua arah)
const SISI = ["AB","BC","CD","CE","DF","DI","EF","EG","EJ","FG","FH","GH","GJ","HI","HK","IK","JK","KL"];

// Haversine: jarak garis lurus (km) antara dua koordinat
function jarak(a, b) {
  const rad = (d) => (d * Math.PI) / 180;
  const [, lat1, lon1] = SIMPUL[a], [, lat2, lon2] = SIMPUL[b];
  const h = Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

// Adjacency list: { A: { B: bobot }, ... }
const GRAPH = {};
for (const id in SIMPUL) GRAPH[id] = {};
for (const [a, b] of SISI) GRAPH[a][b] = GRAPH[b][a] = jarak(a, b);

// Dijkstra: jalur terpendek dari asal ke tujuan
function dijkstra(asal, tujuan) {
  const d = {}, sebelum = {}, belum = new Set(Object.keys(GRAPH));
  for (const v of belum) d[v] = Infinity;
  d[asal] = 0;
  while (belum.size) {
    let u = null;
    for (const v of belum) if (u === null || d[v] < d[u]) u = v; // ambil yang terdekat
    belum.delete(u);
    if (u === tujuan) break;
    for (const v in GRAPH[u]) {
      const baru = d[u] + GRAPH[u][v]; // relaksasi sisi
      if (baru < d[v]) { d[v] = baru; sebelum[v] = u; }
    }
  }
  const jalur = [tujuan];
  while (jalur[0] !== asal) jalur.unshift(sebelum[jalur[0]]);
  return { jalur, km: d[tujuan] };
}

// Cara 1: kunjungi sesuai urutan klik
function sesuaiUrutan(jemput, antar) {
  let posisi = jemput;
  const ruas = antar.map((t) => {
    const r = { dari: posisi, ke: t, ...dijkstra(posisi, t) };
    posisi = t;
    return r;
  });
  return { ruas, urutan: antar, total: ruas.reduce((s, r) => s + r.km, 0) };
}

// Cara 2: Greedy, selalu pilih tujuan terdekat dari posisi sekarang
function greedy(jemput, antar) {
  const sisa = [...antar], urutan = [];
  let posisi = jemput;
  while (sisa.length) {
    let terbaik = 0;
    for (let i = 1; i < sisa.length; i++)
      if (dijkstra(posisi, sisa[i]).km < dijkstra(posisi, sisa[terbaik]).km) terbaik = i;
    posisi = sisa.splice(terbaik, 1)[0];
    urutan.push(posisi);
  }
  return sesuaiUrutan(jemput, urutan);
}

if (typeof module !== "undefined") module.exports = { SIMPUL, GRAPH, dijkstra, sesuaiUrutan, greedy };
