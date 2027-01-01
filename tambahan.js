/* ===== TAMBAHAN: Projects, detail projek, jam real-time, foto Contact =====
   Taruh file ini satu folder dengan portofolio.html */
(() => {
  /* --- DATA PROJEK: tambah atau ubah di sini --- */
  const projek = [
    {
      nama: "Portfolio Website",
      jenis: "HTML · CSS · JavaScript",
      isi: "My personal portfolio: a single file with several screens, transitions, and click effects.",
      fitur: ["Screen-by-screen navigation", "Animated background and wipe transition", "Layout that adapts to phones"],
    },
    {
      nama: "Student Grade System",
      jenis: "C · Final practicum project",
      isi: "Sistem Nilai Mahasiswa, the final project for Basic Programming practicum.",
      fitur: ["Records and score matrices per course", "Search by name and student ID", "Bubble Sort and Selection Sort ranking", "Pointers and recursion"],
    },
    {
      nama: "Kalkulator Mengkudungding",
      jenis: "C · Terminal",
      isi: "A menu-based calculator that runs in the terminal.",
      fitur: ["Add, subtract, multiply, divide", "Powers", "Circle area"],
    },
    {
      nama: "Poverty Data Analysis",
      jenis: "RStudio · Group project",
      isi: "How poverty indicators relate to the number of poor residents in DKI Jakarta, 2006–2012.",
      fitur: ["Statistics project", "Regression analysis"],
    },
  ];

  const css = document.createElement("style");
  css.textContent = `
    section { padding-top: 120px; }

    /* Daftar projek */
    .daftar { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; width: min(100%, 820px); }
    .daftar a { text-align: left; min-width: 0; padding: 22px 26px; }
    .daftar b { display: block; font: 500 1rem/1.4 Unbounded, sans-serif; margin-bottom: 8px; }
    .daftar small { opacity: .75; }
    .fitur { list-style: none; display: grid; gap: 10px; width: min(100%, 520px); text-align: left; }
    .fitur li { border-left: 2px solid var(--cyan); background: #9b6bff14; padding: 8px 18px; }

    /* Jam futuristik */
    #jam { position: fixed; top: 14px; left: 50%; translate: -50% 0; z-index: 5; pointer-events: none;
      white-space: nowrap; text-align: center; padding: 8px 26px 12px; background: #070a18cc;
      border: 1px solid #5cf2ff55; backdrop-filter: blur(8px);
      clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0 50%); }
    #jam .waktu { font: 800 1.35rem/1.3 Unbounded, sans-serif; color: var(--cyan);
      font-variant-numeric: tabular-nums; letter-spacing: .12em; text-shadow: 0 0 12px #5cf2ffaa; }
    #jam .tanggal { font-size: .72rem; letter-spacing: .22em; text-transform: uppercase; }
    #jam i { display: block; height: 2px; margin-top: 4px; transform-origin: left;
      background: linear-gradient(90deg, var(--cyan), var(--ungu)); }

    /* Foto di Contact: di HP berada di bawah tombol */
    .potret { width: min(60vw, 240px); order: 1; padding: 1px; background: linear-gradient(160deg, #5cf2ff, #9b6bff22 45%, #9b6bff);
      clip-path: polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px); }
    .potret img { display: block; width: 100%; aspect-ratio: 3 / 4; object-fit: cover; clip-path: inherit; }

    /* Di layar lebar: foto di kiri, isi di kanan, tidak saling menutupi */
    @media (min-width: 900px) {
      #contact { padding-left: calc(min(30vw, 380px) + 8vw); padding-right: 4vw; }
      #contact .potret { position: absolute; left: 6vw; top: 120px; bottom: 100px; margin: auto 0;
        height: fit-content; width: min(30vw, 380px, calc((100vh - 220px) * .75)); }
    }
  `;
  document.head.append(css);

  /* Membuat satu layar baru */
  const layar = (id, isi) => {
    const s = document.createElement("section");
    s.id = id;
    s.innerHTML = isi;
    document.body.insertBefore(s, document.getElementById("contact"));
  };

  /* Menu baru di About */
  document.querySelector("#about .menu").insertAdjacentHTML("beforeend", '<a href="#projects">Projects</a>');

  /* Halaman Projects */
  layar("projects", `
    <h2>Projects</h2>
    <p>Things I’ve worked on. Pick one to see more.</p>
    <div class="daftar">${projek.map((p, i) =>
      `<a class="btn" href="#project-${i}"><b>${p.nama}</b><small>${p.jenis}</small></a>`).join("")}</div>
    <a class="btn back" href="#about">Back</a>`);

  /* Halaman detail tiap projek */
  projek.forEach((p, i) => layar(`project-${i}`, `
    <h2>${p.nama}</h2>
    <p>${p.isi}</p>
    <ul class="fitur">${p.fitur.map((f) => `<li>${f}</li>`).join("")}</ul>
    <a class="btn back" href="#projects">Back</a>`));

  /* Foto di Contact */
  document.getElementById("contact").insertAdjacentHTML("beforeend",
    '<figure class="potret"><img src="foto-kontak.jpg" alt="Me standing beside a glass block window" /></figure>');

  /* Jam real-time, tampil di semua halaman */
  document.body.insertAdjacentHTML("beforeend",
    '<div id="jam"><div class="waktu"></div><div class="tanggal"></div><i></i></div>');
  const jam = document.getElementById("jam");
  const detak = () => {
    const n = new Date();
    jam.querySelector(".waktu").textContent = n.toLocaleTimeString("en-GB");
    jam.querySelector(".tanggal").textContent = n.toLocaleDateString("en-GB",
      { weekday: "short", day: "2-digit", month: "long", year: "numeric" });
    jam.querySelector("i").style.transform = `scaleX(${n.getSeconds() / 59})`;
  };
  detak();
  setInterval(detak, 1000);

  /* Kalau halaman dibuka langsung di #projects atau detailnya */
  const awal = document.getElementById(location.hash.slice(1));
  if (awal && awal.matches("section"))
    document.querySelectorAll("section").forEach((s) => s.classList.toggle("aktif", s === awal));
})();
