const PILLARS = [
  {
    id: 1,
    num: "01",
    cat: "A",
    catName: "Infrastruktur & Air",
    title: "Akuaduk & Sistem Penyediaan Air Bersih",
    sdg: "SDG 6",
    img: "assets/cat_a_infra.jpg",
    concept: "Pemanfaatan prinsip gravitasi, mekanika fluida, serta filtrasi bertahap (fisika, kimia, dan biologis) untuk mendistribusikan air baku secara merata dan mengolah limbah cair sebelum kembali ke ekosistem sungai maupun laut.",
    examples: "Akuaduk Romawi kuno, bendungan serbaguna modern, jaringan pipa air minum bertekanan (PDAM), instalasi pengolahan air minum (IPAM), serta instalasi pengolahan air limbah (IPAL) terpadu.",
    impact: "Menekan penyebaran penyakit bawaan air, memperkuat ketahanan pangan melalui sistem irigasi stabil, serta memungkinkan berkembangnya kota padat yang sehat dan produktif.",
    ethics: "Menjamin keadilan distribusi air bagi wilayah pelosok, memitigasi perubahan ekosistem sungai akibat pembendungan, serta menekan kebocoran jaringan distribusi.",
    history: "Sistem irigasi subak di Bali, saluran air Mesopotamia, dan akuaduk Romawi menjadi bukti awal bagaimana manajemen air menopang peradaban hingga berkembang menjadi sistem sensor digital masa kini."
  },
  {
    id: 2,
    num: "02",
    cat: "A",
    catName: "Infrastruktur & Air",
    title: "Jembatan & Transportasi Massal Terintegrasi",
    sdg: "SDG 9, 11",
    img: "assets/cat_a_infra.jpg",
    concept: "Analisis statika, dinamika struktur, geoteknik pondasi, dan rekayasa material (baja serta beton prategang) untuk membangun struktur bentang panjang maupun transportasi publik berkapasitas besar.",
    examples: "Jembatan kabel pancang (cable-stayed), jembatan gantung, kereta rel listrik komuter, MRT dan LRT perkotaan, serta sistem koridor khusus bus rapid transit (BRT).",
    impact: "Memangkas waktu tempuh antarwilayah, membuka akses ekonomi bagi daerah terisolasi, serta menurunkan kemacetan lalu lintas dan polusi udara di kota besar.",
    ethics: "Penerapan standar struktur tahan gempa, konsistensi perawatan aset publik jangka panjang, serta aksesibilitas ramah lansia dan penyandang disabilitas.",
    history: "Sebagai negara kepulauan, Indonesia memanfaatkan jembatan penghubung dan jaringan transportasi rel listrik di kawasan metropolitan untuk menyatukan mobilitas masyarakat."
  },
  {
    id: 3,
    num: "03",
    cat: "B",
    catName: "Energi & Lingkungan",
    title: "Pembangkit Energi Terbarukan (Surya & Angin)",
    sdg: "SDG 7, 13",
    img: "assets/cat_b_energy.jpg",
    concept: "Konversi radiasi cahaya matahari melalui sel semikonduktor fotovoltaik serta energi kinetik angin menggunakan turbin aerodinamis menjadi listrik stabil yang terintegrasi ke jaringan cerdas (smart grid).",
    examples: "PLTS atap rumah tangga dan kampus, PLTS terapung di permukaan waduk, ladang angin lepas pantai (offshore), serta penyimpanan baterai lithium skala utilitas.",
    impact: "Menurunkan ketergantungan pada bahan bakar fosil, mempercepat pemerataan listrik di pulau terpencil, serta menekan emisi gas rumah kaca pemicu perubahan iklim.",
    ethics: "Pengelolaan limbah panel surya dan baterai bekas, jejak lingkungan penambangan mineral, serta menjaga keterjangkauan tarif listrik energi bersih.",
    history: "Tantangan intermitensi cuaca diatasi melalui integrasi baterai penyimpanan, diversifikasi pembangkit (panas bumi & hidro), serta peramalan beban berbasis data."
  },
  {
    id: 4,
    num: "04",
    cat: "B",
    catName: "Energi & Lingkungan",
    title: "Pengelolaan Limbah & Ekonomi Sirkular",
    sdg: "SDG 12",
    img: "assets/cat_b_energy.jpg",
    concept: "Perancangan siklus material tertutup yang meminimalkan timbulan sampah sejak desain produk, didukung pemilahan otomatis, daur ulang mekanis-kimiawi, serta konversi limbah organik menjadi biogas atau kompos.",
    examples: "Tempat Pengolahan Sampah Terpadu (TPST), digester biogas limbah organik, kemasan ramah lingkungan, serta pemulihan logam berharga dari limbah elektronik.",
    impact: "Mencegah pencemaran tanah, sungai, dan laut, memperpanjang usia tempat pemrosesan akhir, serta membuka lapangan kerja hijau dari industri daur ulang.",
    ethics: "Tanggung jawab produsen merancang produk awet dan mudah diperbaiki (right to repair), serta perlindungan keselamatan kerja bagi petugas pengelola sampah.",
    history: "Pendekatan analisis siklus hidup (life-cycle assessment) membantu insinyur menghitung jejak lingkungan mulai dari bahan mentah hingga akhir masa pakai."
  },
  {
    id: 5,
    num: "05",
    cat: "C",
    catName: "Teknologi Informasi",
    title: "Jaringan Internet & Telekomunikasi Global",
    sdg: "SDG 9",
    img: "assets/cat_c_it.jpg",
    concept: "Transmisi paket data berkecepatan tinggi melalui kabel serat optik bawah laut, jaringan nirkabel seluler, protokol komunikasi terbuka TCP/IP, serta konstelasi satelit orbit bumi rendah.",
    examples: "Kabel laut antarkontinen, jaringan pita lebar 4G/5G, layanan komputasi awan (cloud computing), platform pendidikan daring, serta sistem pemerintahan elektronik.",
    impact: "Mendemokratisasi akses informasi dan ilmu pengetahuan, mempercepat kolaborasi riset lintas negara, serta menggerakkan ekonomi digital bagi masyarakat luas.",
    ethics: "Menutup kesenjangan digital antara kota dan desa, memperkuat keamanan siber, mencegah misinformasi, serta melindungi privasi data pribadi pengguna.",
    history: "Akses internet global menuntut kesadaran kewarganegaraan digital agar ruang digital tetap sehat, aman, menghormati hak cipta, dan produktif."
  },
  {
    id: 6,
    num: "06",
    cat: "C",
    catName: "Teknologi Informasi",
    title: "Kecerdasan Buatan (AI) & Otomasi Perangkat Lunak",
    sdg: "SDG 8, 9",
    img: "assets/cat_c_it.jpg",
    concept: "Pemodelan algoritmik, pembelajaran mesin (machine learning), pemrosesan bahasa alami, serta rekayasa perangkat lunak berbasis data yang mengenali pola kompleks dan mengotomasi tugas terstruktur.",
    examples: "Asisten pemrograman generatif, peringatan dini cuaca ekstrem, deteksi anomali transaksi keuangan, penerjemah bahasa instan, dan pendukung riset data.",
    impact: "Meningkatkan efisiensi kerja lintas industri, mempercepat penemuan ilmiah serta pengembangan perangkat lunak, dan mendukung keputusan berbasis bukti.",
    ethics: "Mitigasi bias algoritmik, transparansi model (black box), efisiensi energi pusat data, serta adaptasi keterampilan tenaga kerja manusia.",
    history: "Bagi mahasiswa informatika, AI perlu dimanfaatkan sebagai alat bantu belajar yang memperkuat pemahaman algoritma, bukan menggantikan logika dasar."
  },
  {
    id: 7,
    num: "07",
    cat: "D",
    catName: "Kesehatan & Logistik",
    title: "Teknologi Biomedis & Layanan Telemedisin",
    sdg: "SDG 3",
    img: "assets/cat_d_health.jpg",
    concept: "Integrasi elektronika presisi, teknologi pencitraan medis, sensor biologis, material biokompatibel, serta sistem informasi kesehatan untuk diagnosis dini, pemantauan pasien, dan terapi terarah.",
    examples: "Perangkat pencitraan MRI dan CT scan, rekam medis elektronik terpadu, alat bantu prostetik modern, pemantau tanda vital portabel, dan telekonsultasi dokter.",
    impact: "Meningkatkan angka harapan hidup, mempercepat penanganan kasus gawat darurat, serta memperluas jangkauan layanan kesehatan hingga daerah minim spesialis.",
    ethics: "Kerahasiaan data rekam medis pasien, sertifikasi keandalan perangkat yang menyangkut keselamatan nyawa, serta pemerataan biaya layanan kesehatan.",
    history: "Lahir dari kolaborasi erat dokter, peneliti biologi, dan insinyur dengan keselamatan pasien (patient safety) sebagai syarat mutlak."
  },
  {
    id: 8,
    num: "08",
    cat: "D",
    catName: "Kesehatan & Logistik",
    title: "Logistik Cerdas & Rantai Pasok Digital",
    sdg: "SDG 8, 12",
    img: "assets/cat_d_health.jpg",
    concept: "Penerapan sistem manajemen gudang digital (WMS), identifikasi kode batang dan RFID, algoritma optimasi rute, serta pemantauan suhu otomatis agar distribusi barang berlangsung cepat dan akurat.",
    examples: "Pemilahan paket otomatis di pusat sortir (hub), pelacakan waktu nyata (real-time), integrasi e-commerce, serta rantai dingin (cold chain) untuk vaksin dan pangan.",
    impact: "Menjamin pasokan obat dan kebutuhan pokok lancar, memberdayakan UMKM menjangkau pasar nasional, serta menekan kerusakan barang di perjalanan.",
    ethics: "Pengurangan emisi karbon armada pengiriman, perhatian pada ergonomi serta keselamatan kerja karyawan gudang, dan keadilan beban kerja operasional.",
    history: "Sinergi teknologi medis dan logistik rantai dingin menjaga agar vaksin serta obat tiba dalam kondisi aman hingga penerima akhir."
  }
];

const CYCLE_STEPS = [
  { step: 1, title: "Identifikasi Masalah Nyata", desc: "Merumuskan persoalan yang dihadapi pengguna atau masyarakat secara spesifik beserta dampak positif yang ingin dicapai sebelum mulai merancang solusi teknis." },
  { step: 2, title: "Riset & Batasan Teknis", desc: "Mengumpulkan data lapangan, mempelajari standar keselamatan, serta menentukan batasan anggaran, waktu pengerjaan, ketersediaan material, dan regulasi hukum." },
  { step: 3, title: "Perancangan Konsep Solusi", desc: "Mengembangkan beberapa alternatif rancangan, membandingkan kelebihan dan risikonya, lalu memilih konsep yang paling layak, efisien, dan berkelanjutan." },
  { step: 4, title: "Prototipe & Pemodelan", desc: "Membangun versi awal berupa model fisik, simulasi komputer, atau purwarupa perangkat lunak untuk menguji kelayakan teknis secara terukur." },
  { step: 5, title: "Pengujian & Evaluasi Etis", desc: "Memeriksa kinerja prototipe terhadap standar keamanan, keandalan, potensi dampak lingkungan, privasi data, serta keadilan akses bagi seluruh pengguna." },
  { step: 6, title: "Implementasi Berkelanjutan", desc: "Menerapkan solusi ke skala nyata sekaligus menyiapkan jadwal pemeliharaan berkala, pembaruan sistem, dan pengelolaan akhir masa pakai material." }
];

const GLOSSARY = [
  { term: "Akuaduk", def: "Saluran atau jembatan air buatan untuk mengalirkan air bersih dari sumbernya menuju permukiman atau lahan pertanian." },
  { term: "Cold Chain", def: "Sistem pengelolaan suhu terkendali selama penyimpanan dan distribusi produk sensitif seperti vaksin, obat, serta pangan segar." },
  { term: "Ekonomi Sirkular", def: "Model ekonomi yang meminimalkan limbah melalui desain awet, penggunaan ulang, perbaikan, serta daur ulang material." },
  { term: "Fotovoltaik", def: "Teknologi konversi cahaya matahari menjadi energi listrik secara langsung menggunakan sel semikonduktor panel surya." },
  { term: "Intermitensi Energi", def: "Sifat pasokan energi terbarukan (surya dan angin) yang berubah-ubah bergantung pada cuaca dan waktu." },
  { term: "Machine Learning", def: "Cabang kecerdasan buatan yang memungkinkan komputer mempelajari pola data untuk membuat prediksi atau keputusan." },
  { term: "Mekanika Fluida", def: "Cabang ilmu fisika dan keteknikan yang mempelajari perilaku zat cair dan gas saat diam maupun mengalir." },
  { term: "Prototipe", def: "Model atau versi awal suatu rancangan untuk menguji fungsi, keamanan, serta kelayakan sebelum produksi massal." },
  { term: "SDGs", def: "Sustainable Development Goals; 17 tujuan global pembangunan berkelanjutan mencakup aspek sosial, ekonomi, dan lingkungan." },
  { term: "WMS", def: "Warehouse Management System; perangkat lunak pengelolaan operasional gudang dari penerimaan barang hingga pengiriman." }
];

let activeCat = "ALL";
let searchQuery = "";
let savedIds = new Set();
let studentMeta = {
  nama: "Kelompok 1",
  nim: "260703035, 260703030, 260703028, 260703024, [NIM Safrudin]",
  prodi: "Teknik Informatika",
  kampus: "Dosen: DUTA ARIEF CHRISTANTO, S.Kom., M.Kom."
};

function loadState() {
  try {
    const b = localStorage.getItem("kkp_bookmarks");
    if (b) savedIds = new Set(JSON.parse(b));
    const m = localStorage.getItem("kkp_student");
    if (m) studentMeta = { ...studentMeta, ...JSON.parse(m) };
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem("kkp_bookmarks", JSON.stringify([...savedIds]));
    localStorage.setItem("kkp_student", JSON.stringify(studentMeta));
  } catch (e) {}
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

function renderStudentMeta() {
  const elNama = document.getElementById("metaNama");
  const elProdi = document.getElementById("metaProdi");
  const elDosen = document.getElementById("metaDosen");
  const elFoot = document.getElementById("footerStudent");
  if (elNama) elNama.textContent = studentMeta.nama;
  if (elProdi) elProdi.textContent = studentMeta.prodi;
  if (elDosen) elDosen.textContent = studentMeta.kampus.replace(/^Dosen:\s*/i, "");
  if (elFoot) elFoot.textContent = `${studentMeta.nama} — ${studentMeta.prodi} | ${studentMeta.kampus}`;
}

function updateBookmarkCount() {
  const badge = document.getElementById("bookmarkCount");
  if (badge) badge.textContent = savedIds.size;
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;
  const q = searchQuery.trim().toLowerCase();
  const filtered = PILLARS.filter(p => {
    const matchCat = activeCat === "ALL" || (activeCat === "SAVED" ? savedIds.has(p.id) : p.cat === activeCat);
    const matchText = !q || [p.title, p.concept, p.examples, p.impact, p.ethics, p.catName, p.sdg].join(" ").toLowerCase().includes(q);
    return matchCat && matchText;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:34px;background:var(--surface);border:1px dashed var(--border);border-radius:12px;color:var(--muted);">Tidak ada pilar yang cocok dengan filter atau kata kunci pencarian saat ini.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const isSaved = savedIds.has(p.id);
    return `
      <article class="card">
        <div class="card-img-wrap">
          <img src="${p.img}" alt="${p.title}">
          <span class="card-cat-tag">Kategori ${p.cat} &bull; ${p.catName}</span>
          <button class="bookmark-btn ${isSaved ? "saved" : ""}" data-bookmark="${p.id}" type="button">
            ${isSaved ? "Tersimpan" : "Simpan"}
          </button>
        </div>
        <div class="card-body">
          <div class="card-head">
            <h3 class="card-title">${p.title}</h3>
            <span class="sdg-badge">${p.sdg}</span>
          </div>
          <p class="card-desc justify">${p.concept}</p>
          <div class="card-footer">
            <span class="card-num">Pilar #${p.num}</span>
            <button class="detail-btn" data-detail="${p.id}" type="button">Lihat Detail</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderMatrix() {
  const tbody = document.getElementById("matrixBody");
  if (!tbody) return;
  tbody.innerHTML = PILLARS.map(p => `
    <tr>
      <td><strong>${p.num}</strong></td>
      <td><strong>${p.title}</strong></td>
      <td>${p.catName}</td>
      <td>${p.impact}</td>
      <td>${p.ethics}</td>
      <td><span class="sdg-badge">${p.sdg}</span></td>
    </tr>
  `).join("");
}

function renderCycle(stepNum) {
  const tabs = document.getElementById("cycleTabs");
  const panel = document.getElementById("cyclePanel");
  if (!tabs || !panel) return;
  const active = CYCLE_STEPS.find(s => s.step === stepNum) || CYCLE_STEPS[0];
  tabs.innerHTML = CYCLE_STEPS.map(s => `
    <button type="button" class="cycle-step-btn ${s.step === active.step ? "active" : ""}" data-step="${s.step}">
      <span class="sn">0${s.step}</span>
      <span class="sl">${s.title.split(" ")[0]}</span>
    </button>
  `).join("");
  panel.innerHTML = `
    <h3>Tahap ${active.step}: ${active.title}</h3>
    <p class="justify">${active.desc}</p>
  `;
}

function renderGlossary(q = "") {
  const grid = document.getElementById("glossaryGrid");
  if (!grid) return;
  const term = q.trim().toLowerCase();
  const list = GLOSSARY.filter(g => !term || g.term.toLowerCase().includes(term) || g.def.toLowerCase().includes(term));
  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--muted);padding:18px;">Istilah tidak ditemukan.</div>`;
    return;
  }
  grid.innerHTML = list.map(g => `
    <div class="gloss-item">
      <div class="gloss-term">${g.term}</div>
      <p class="gloss-def justify">${g.def}</p>
    </div>
  `).join("");
}

function openDetailModal(id) {
  const p = PILLARS.find(x => x.id === Number(id));
  if (!p) return;
  document.getElementById("detailTitle").textContent = `Pilar ${p.num} — ${p.title}`;
  document.getElementById("detailBody").innerHTML = `
    <img class="modal-img" src="${p.img}" alt="${p.title}">
    <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
      <span class="sdg-badge">Kategori ${p.cat}: ${p.catName}</span>
      <span class="sdg-badge">${p.sdg}</span>
    </div>
    <div class="modal-section-lbl">Konsep Keteknikan</div>
    <p class="justify">${p.concept}</p>
    <div class="modal-section-lbl">Contoh Inovasi Nyata</div>
    <p class="justify">${p.examples}</p>
    <div class="modal-section-lbl">Dampak bagi Peradaban</div>
    <p class="justify">${p.impact}</p>
    <div class="modal-section-lbl">Tantangan Etika &amp; Keberlanjutan</div>
    <p class="justify">${p.ethics}</p>
    <div class="modal-section-lbl">Konteks &amp; Perkembangan</div>
    <p class="justify">${p.history}</p>
  `;
  document.getElementById("detailModal").classList.add("open");
}

function closeModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  renderStudentMeta();
  updateBookmarkCount();
  renderCatalog();
  renderMatrix();
  renderCycle(1);
  renderGlossary("");

  // Category filter pills
  document.getElementById("filterPills").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    document.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    renderCatalog();
  });

  // Search catalog
  document.getElementById("searchCatalog").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  // Search glossary
  document.getElementById("searchGlossary").addEventListener("input", (e) => {
    renderGlossary(e.target.value);
  });

  // Catalog grid click delegation (detail & bookmark)
  document.getElementById("catalogGrid").addEventListener("click", (e) => {
    const bm = e.target.closest("[data-bookmark]");
    if (bm) {
      const id = Number(bm.dataset.bookmark);
      if (savedIds.has(id)) {
        savedIds.delete(id);
        showToast("Pilar dihapus dari daftar tersimpan.");
      } else {
        savedIds.add(id);
        showToast("Pilar disimpan ke bookmark!");
      }
      saveState();
      updateBookmarkCount();
      renderCatalog();
      return;
    }
    const dt = e.target.closest("[data-detail]");
    if (dt) openDetailModal(dt.dataset.detail);
  });

  // Design cycle interactive steps
  document.getElementById("cycleTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-step]");
    if (!btn) return;
    renderCycle(Number(btn.dataset.step));
  });

  // Header bookmark shortcut
  document.getElementById("openSavedBtn").addEventListener("click", () => {
    activeCat = "SAVED";
    document.querySelectorAll(".pill-btn").forEach(b => b.classList.toggle("active", b.dataset.cat === "SAVED"));
    renderCatalog();
    document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  });

  // Dark / light theme toggle
  const themeBtn = document.getElementById("themeToggle");
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeBtn.textContent = document.body.classList.contains("dark") ? "Terang" : "Gelap";
  });

  // Mobile menu toggle
  document.getElementById("mobileToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  // Close mobile nav on link click
  document.getElementById("navLinks").addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      document.getElementById("navLinks").classList.remove("open");
    }
  });

  // Edit identity modal
  document.getElementById("editMetaBtn").addEventListener("click", () => {
    document.getElementById("inNama").value = studentMeta.nama;
    document.getElementById("inNim").value = studentMeta.nim;
    document.getElementById("inProdi").value = studentMeta.prodi;
    document.getElementById("inKampus").value = studentMeta.kampus;
    document.getElementById("metaModal").classList.add("open");
  });

  document.getElementById("metaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    studentMeta = {
      nama: document.getElementById("inNama").value.trim() || "[Nama Mahasiswa]",
      nim: document.getElementById("inNim").value.trim() || "[NIM]",
      prodi: document.getElementById("inProdi").value.trim() || "Teknik Informatika",
      kampus: document.getElementById("inKampus").value.trim() || "[Nama Universitas]"
    };
    saveState();
    renderStudentMeta();
    closeModals();
    showToast("Identitas mahasiswa berhasil diperbarui!");
  });

  // Print catalog
  document.getElementById("printBtn").addEventListener("click", () => {
    window.print();
  });

  // Close modal handlers
  document.querySelectorAll(".modal-close").forEach(btn => btn.addEventListener("click", closeModals));
  document.querySelectorAll(".modal-backdrop").forEach(bg => {
    bg.addEventListener("click", (e) => { if (e.target === bg) closeModals(); });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModals(); });
});
