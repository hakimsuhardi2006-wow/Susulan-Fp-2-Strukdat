const $ = (id) => document.getElementById(id);
const nama = (id) => SIMPUL[id][0];
const posisi = (id) => [SIMPUL[id][1], SIMPUL[id][2]];
let jemput = null, antar = [];

const peta = L.map("peta");
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(peta);
peta.fitBounds(Object.keys(SIMPUL).map(posisi), { padding: [30, 30] });

// Gambar semua sisi beserta bobotnya
for (const [a, b] of SISI)
  L.polyline([posisi(a), posisi(b)], { color: "#555", weight: 2, dashArray: "4 4" })
    .bindTooltip(GRAPH[a][b].toFixed(2) + " km").addTo(peta);

const lapisRute = L.layerGroup().addTo(peta);
const penanda = {};
for (const id in SIMPUL) {
  penanda[id] = L.circleMarker(posisi(id), { radius: 11, color: "#111", weight: 2, fillOpacity: 1 })
    .on("click", () => pilih(id)).addTo(peta);
}

function pilih(id) {
  if (!jemput) jemput = id;
  else if (id !== jemput && !antar.includes(id) && antar.length < 5) antar.push(id);
  else return;
  bersihkan();
  perbarui();
}

function bersihkan() { lapisRute.clearLayers(); $("hasil").innerHTML = ""; }

function perbarui() {
  for (const id in SIMPUL) {
    const n = antar.indexOf(id);
    penanda[id].setStyle({ fillColor: id === jemput ? "#ffc400" : n >= 0 ? "#e5396b" : "#fff" });
    const label = id === jemput ? "Jemput: " : n >= 0 ? n + 1 + ". " : "";
    penanda[id].unbindTooltip().bindTooltip(label + nama(id), { permanent: label !== "", direction: "top" });
  }
  $("status").textContent = !jemput ? "Klik satu titik jemput."
    : `Jemput: ${nama(jemput)}. Titik antar: ${antar.length}/5.`;
  for (const b of ["urut", "greedy", "banding"]) $(b).disabled = antar.length < 2;
}

function gambar(h, warna) {
  for (const r of h.ruas)
    L.polyline(r.jalur.map(posisi), { color: warna, weight: 6, opacity: 0.75 }).addTo(lapisRute);
}

function teks(judul, h, warna) {
  const baris = h.ruas.map((r) =>
    `<li><b>${nama(r.dari)} → ${nama(r.ke)}</b>: ${r.km.toFixed(2)} km<br>
     <small>lewat ${r.jalur.map(nama).join(", ")}</small></li>`).join("");
  return `<h2 style="color:${warna}">${judul}</h2>
    <p>Urutan: ${h.urutan.map(nama).join(" → ")}</p><ol>${baris}</ol>
    <p><b>Total: ${h.total.toFixed(2)} km</b></p>`;
}

function jalankan(mode) {
  bersihkan();
  const a = sesuaiUrutan(jemput, antar), g = greedy(jemput, antar);
  if (mode !== "greedy") { gambar(a, "#1565c0"); $("hasil").innerHTML += teks("Sesuai Urutan", a, "#1565c0"); }
  if (mode !== "urut") { gambar(g, "#d84315"); $("hasil").innerHTML += teks("Otomatis (Greedy)", g, "#d84315"); }
  if (mode === "banding") {
    const s = a.total - g.total;
    $("hasil").innerHTML += `<p><b>${Math.abs(s) < 0.005 ? "Kedua rute sama panjang."
      : (s > 0 ? "Greedy" : "Sesuai Urutan") + " lebih pendek " + Math.abs(s).toFixed(2) + " km."}</b></p>`;
  }
}

$("urut").onclick = () => jalankan("urut");
$("greedy").onclick = () => jalankan("greedy");
$("banding").onclick = () => jalankan("banding");
$("ulang").onclick = () => { jemput = null; antar = []; bersihkan(); perbarui(); };
perbarui();
