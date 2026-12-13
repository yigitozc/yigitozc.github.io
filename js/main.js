(() => {
  "use strict";

  // ---------- content ----------
  // Every visible piece of content lives here. Text fields are { en, tr }.
  const data = {
    heroWords: {
      en: ["Robotics and automation", "Autonomous ground vehicles", "Simulation and route planning", "Swarm UAVs", "Polar research", "Real-time CARLA simulation"],
      tr: ["Robotik ve otomasyon", "Otonom kara araçları", "Simülasyon ve rota planlama", "Sürü İHA", "Kutup araştırmaları", "CARLA'da gerçek zamanlı simülasyon"],
    },
    about: [
      {
        en: "I am a second-year Computer Engineering student at Ankara University, working on autonomous ground vehicles and the software that lets perception, localization and planning run together on a real platform.",
        tr: "Ankara Üniversitesi Bilgisayar Mühendisliği ikinci sınıf öğrencisiyim. Otonom kara araçları ve algı, konumlama ve planlama katmanlarının gerçek bir araç üzerinde birlikte çalışmasını sağlayan yazılımlar üzerine çalışıyorum.",
      },
      {
        en: "Through TEKNOFEST I have worked on a full autonomy stack for a passenger vehicle. What interests me most in these systems is the engineering that makes them dependable: clear interfaces between modules, repeatable tests and simulations that reflect the field.",
        tr: "TEKNOFEST kapsamında bir binek araç için uçtan uca otonom sürüş yazılımı üzerinde çalıştım. Bu sistemlerde beni en çok, onları güvenilir kılan mühendislik ilgilendiriyor: modüller arasında net arayüzler, tekrarlanabilir testler ve sahayı doğru yansıtan simülasyonlar.",
      },
      {
        en: "I also build web applications and take an active part in student communities at my university.",
        tr: "Bunun yanında web uygulamaları geliştiriyor, üniversitemdeki öğrenci topluluklarında aktif olarak yer alıyorum.",
      },
    ],
    tech: [
      ["Python", {
        en: "ROS 2 nodes and simulation tooling: Gazebo model generators from STEP and Blender sources, an infinite-seed Gazebo test field with batch scoring, Lanelet2 to OpenDRIVE map generation and a CARLA bridge with a 1:1 vehicle physics profile.",
        tr: "ROS 2 düğümleri ve simülasyon araçları: STEP ve Blender kaynaklarından Gazebo model üreticileri, toplu puanlamalı sonsuz tohumlu Gazebo test sahası, Lanelet2'den OpenDRIVE harita üretimi ve 1:1 araç fizik profiline sahip CARLA köprüsü.",
      }],
      ["C++", {
        en: "Gazebo plugins for track-to-ground contact and sliding obstacles in the unmanned ground vehicle simulation.",
        tr: "İnsansız kara aracı simülasyonunda palet-zemin teması ve kayar engeller için Gazebo eklentileri.",
      }],
      ["ROS 2", {
        en: "Autonomous bus-stop manoeuvre and the architecture of the Robotaxi stack; ROS 2 packages with launch files, RViz setups and mission chains for the UGV simulations.",
        tr: "Robotaksi yazılımında otonom durak manevrası ve sistem mimarisi; İKA simülasyonları için launch dosyaları, RViz düzenleri ve görev zincirleri içeren ROS 2 paketleri.",
      }],
      ["TypeScript · React", {
        en: "Frontend of the MTA tracking platform across 17 merged pull requests: Keycloak PKCE sign-in, TanStack Router and Query, React Hook Form with Zod, Vitest and Playwright tests.",
        tr: "17 birleştirilmiş pull request ile MTA takip platformunun frontend'i: Keycloak PKCE girişi, TanStack Router ve Query, Zod ile React Hook Form, Vitest ve Playwright testleri.",
      }],
      ["JavaScript · Canvas", {
        en: "The simulation on this page: lidar ray casting, an occupancy grid, frontier selection, A* replanning and path tracking, with no libraries.",
        tr: "Bu sayfadaki simülasyon: kütüphane kullanmadan LiDAR ışın izleme, doluluk ızgarası, sınır seçimi, A* ile yeniden planlama ve yol takibi.",
      }],
      ["Blender", {
        en: "Vehicle models for the UGV and Advanced Autonomous Systems simulations, kept in sync with Gazebo, and textured track surfaces for CARLA.",
        tr: "İKA ve İleri Otonom Sistemler simülasyonları için Gazebo ile eşitlenen araç modelleri ve CARLA için dokulu pist yüzeyleri.",
      }],
    ],
    facts: [
      ["facts.location", { en: "Ankara, Türkiye", tr: "Ankara, Türkiye" }],
      ["facts.university", { en: "Ankara University", tr: "Ankara Üniversitesi" }],
      ["facts.focus", { en: "Robotics, automation", tr: "Robotik, otomasyon" }],
    ],
    education: [
      {
        tile: "AÜ",
        title: { en: "Ankara University", tr: "Ankara Üniversitesi" },
        meta: { en: "B.Sc. Computer Engineering · 2025 – present", tr: "Bilgisayar Mühendisliği, lisans · 2025 – devam ediyor" },
        stat: { value: "3.23", label: { en: "GPA", tr: "Ortalama" } },
      },
    ],
    experience: [
      {
        tile: "MTA",
        title: { en: "National Technology Workshop (MTA)", tr: "Milli Teknoloji Atölyesi (MTA)" },
        meta: { en: "Workshop tracking platform · Frontend developer · Sep 2026 – present", tr: "Atölye takip platformu · Frontend geliştirici · Eylül 2026 – devam ediyor" },
        text: {
          en: "I build the frontend of the workshop's tracking platform, a React and TypeScript progressive web app, across 17 merged pull requests: the Keycloak (OIDC, PKCE) sign-in shell and Gateway API client, the student catalog with tag search, request, loan and return flows, and the staff area for product management, approval and hand-over. I also added coordinator account approval and role assignment, an in-app notification inbox, status and error mapping for requests, an Excel import preview with row-level validation and a damaged-return maintenance flow, all covered by Vitest and Playwright tests in GitHub Actions CI against OpenAPI contracts.",
          tr: "Atölyenin takip platformunun React ve TypeScript tabanlı progresif web uygulaması frontend'ini 17 birleştirilmiş pull request ile geliştiriyorum: Keycloak (OIDC, PKCE) giriş kabuğu ve Gateway API istemcisi, etiket aramalı öğrenci kataloğu, talep, ödünç ve iade akışları, ürün yönetimi, onay ve teslim içeren personel alanı. Bunlara ek olarak koordinatör hesap onayı ve rol ataması, uygulama içi bildirim kutusu, talepler için durum ve hata eşlemesi, satır bazında doğrulamalı Excel içe aktarma önizlemesi ve hasarlı iade sonrası bakım akışını ekledim; hepsi OpenAPI sözleşmelerine göre, GitHub Actions CI'da Vitest ve Playwright testleriyle doğrulanıyor.",
        },
        tags: ["React", "TypeScript", "TanStack", "React Hook Form", "Zod", "Tailwind CSS", "Keycloak", "Vitest", "Playwright"],
      },
    ],
    competitions: [
      {
        title: { en: "TEKNOFEST 2026 Robotaxi Passenger Autonomous Vehicle Competition", tr: "TEKNOFEST 2026 Robotaksi Binek Otonom Araç Yarışması" },
        meta: { en: "Ready-made vehicle category · Team AUtomotion-R", tr: "Hazır araç kategorisi · AUtomotion-R takımı" },
        badge: { en: "Finalist", tr: "Finalist" },
        text: {
          en: "An end-to-end autonomy stack for the BEE1 passenger vehicle, built for static and dynamic traffic scenarios on a closed track: passenger pick-ups in a set order, obstacle avoidance and parking.",
          tr: "BEE1 binek aracı için, kapalı pistte statik ve dinamik trafik senaryolarına yönelik uçtan uca otonom sürüş yazılımı: belirli sırayla yolcu alma, engelden kaçınma ve park etme.",
        },
        role: {
          en: "Started on the autonomous bus-stop manoeuvre: detecting the stop sign, entering the bay on a wide arc so the rear wheels clear the kerb, confirming a full stop with IMU data and rejoining the lane. Later grew to cover the architecture of the whole system.",
          tr: "İşe otonom durak manevrasıyla başladım: durak tabelasını algılama, arka tekerlekler kaldırıma çarpmadan geniş bir yayla cebe girme, tam duruşu IMU verisiyle doğrulama ve şeride geri dönme. Sonrasında sistemin tüm mimarisine hâkim oldum.",
        },
        pipeline: [
          ["perception", { en: "Perception", tr: "Algı" }, {
            en: "Lane detection with a CLRerNet model fine-tuned on track data, traffic sign and light detection with YOLO, and Velodyne lidar processing that reports the nearest obstacle in each zone around the vehicle.",
            tr: "Pist verisiyle ince ayar yapılmış CLRerNet modeliyle şerit algılama, YOLO ile trafik işareti ve ışık tespiti, Velodyne LiDAR verisinden aracın çevresindeki her bölge için en yakın engelin çıkarılması.",
          }],
          ["localization", { en: "Localization", tr: "Konumlama" }, {
            en: "Map-frame pose from an Xsens MTi GNSS/INS unit, supported by wheel odometry.",
            tr: "Xsens MTi GNSS/INS biriminden harita çerçevesinde poz kestirimi, teker odometrisiyle destekleniyor.",
          }],
          ["planning", { en: "Planning", tr: "Planlama" }, {
            en: "A* routing between map zones, Lanelet2 centre-line following and a behaviour tree for decisions such as overtaking and parking. Without RTK, GNSS error (1.5 m) is half of a 3.1 m lane, so the map defines the path shape while the camera measures lateral offset.",
            tr: "Harita bölgeleri arasında A* ile rota, Lanelet2 merkez hattı takibi, sollama ve park gibi kararlar için davranış ağacı. RTK olmadan GNSS hatası (1,5 m) 3,1 m'lik şeridin yarısına denk geldiği için yolun şeklini harita, yanal kaymayı kamera belirliyor.",
          }],
          ["control", { en: "Control", tr: "Kontrol" }, {
            en: "Lane following and overtaking controller, the only node that writes steering and throttle commands to the vehicle's CAN bus.",
            tr: "Şerit takibi ve sollama kontrolcüsü; aracın CAN hattına direksiyon ve gaz komutu yazan tek düğüm.",
          }],
          ["deployment", { en: "Deployment", tr: "Dağıtım" }, {
            en: "ROS 2 Foxy packaged as a single GPU Docker image on the vehicle, with a simulation bridge and scenario tests for each competition day.",
            tr: "Araçta tek bir GPU'lu Docker imajı olarak çalışan ROS 2 Foxy; simülasyon köprüsü ve her yarışma günü için senaryo testleri.",
          }],
        ],
        tags: ["ROS 2", "Python", "C++", "PyTorch", "Lanelet2", "Docker", "CAN"],
      },
    ],
    // Code for these stays private; they are described here only.
    activeProjects: [
      {
        title: { en: "Unmanned Ground Vehicle (İKA)", tr: "İnsansız Kara Aracı (İKA)" },
        role: { en: "Team captain · Simulation", tr: "Takım kaptanı · Simülasyon" },
        text: {
          en: "TEKNOFEST unmanned ground vehicle project. I lead the team and own the simulation: a ROS 2 Gazebo package for the ATV and tracked variants, with Python generators that turn STEP and Blender models into Gazebo models, C++ plugins for track contact and sliding obstacles, 3D LiDAR and camera placement checked by ray-occlusion analysis and a scripted mission chain on the competition course.",
          tr: "TEKNOFEST İnsansız Kara Aracı projesi. Takımı yönetiyor, simülasyonu üstleniyorum: ATV ve paletli varyantlar için ROS 2 Gazebo paketi; STEP ve Blender modellerini Gazebo modeline çeviren Python üreticiler, palet teması ve kayar engeller için C++ eklentiler, ışın kapanma analiziyle doğrulanan 3D LiDAR ve kamera yerleşimi ve yarışma parkurunda betikli görev zinciri.",
        },
        tags: ["ROS 2", "Gazebo", "C++", "Python", "Blender", "3D LiDAR"],
      },
      {
        title: { en: "Advanced Autonomous Systems", tr: "İleri Otonom Sistemler" },
        role: { en: "Simulation · Route planning", tr: "Simülasyon · Rota planlama" },
        text: {
          en: "TEKNOFEST Advanced Autonomous Systems project. I adapted our ATV design to the specification as a Gazebo model (5.48 kg against a 10 kg limit, 15° ramps climbed in simulation) and built an infinite-seed test field: every seed generates a new 50×50 m rubble course with its own corridors, and a batch runner scores the driver across as many seeds as needed.",
          tr: "TEKNOFEST İleri Otonom Sistemler projesi. ATV tasarımımızı şartnameye göre Gazebo modeline uyarladım (10 kg sınırına karşı 5,48 kg, simülasyonda 15° rampa) ve sonsuz tohumlu bir test sahası kurdum: her tohum kendi koridorlarıyla yeni bir 50×50 m moloz parkuru üretiyor, toplu koşucu da sürücüyü istenen sayıda tohumda puanlıyor.",
        },
        tags: ["ROS 2", "Gazebo", "RViz", "Blender", "Python", "Hybrid A*"],
      },
      {
        title: { en: "Swarm UAV", tr: "Sürü İHA" },
        text: { en: "Active 2026 project on unmanned aerial vehicles flying as a swarm.", tr: "Sürü halinde uçan insansız hava araçları üzerine aktif 2026 projesi." },
        tags: [],
      },
      {
        title: { en: "Polar Research", tr: "Kutup Araştırmaları" },
        role: { en: "Team captain", tr: "Takım kaptanı" },
        text: { en: "Active 2026 project within TÜBİTAK polar research.", tr: "TÜBİTAK kutup araştırmaları kapsamında aktif 2026 projesi." },
        tags: [],
      },
      {
        title: { en: "Robotaxi: Ready-made Vehicle", tr: "Robotaksi Hazır Araç" },
        role: { en: "Simulation · Vehicle kinematics", tr: "Simülasyon · Araç kinematiği" },
        text: {
          en: "Competing in the ready-made vehicle category. I built a CARLA–ROS 2 bridge with a 1:1 BEE1 physics profile (1.86 m wheelbase, steering limits, mass, motor torque, gear ratio, acceleration limits) and sensor poses converted to the ROS frame, and generated the CARLA map from the Lanelet2 track: 243 roads and 21 junctions at 1.3 cm RMS error, with track surfaces textured in Blender.",
          tr: "Hazır araç kategorisinde yarışıyoruz. BEE1'in 1:1 fizik profiline (1,86 m dingil, direksiyon sınırları, kütle, motor torku, dişli oranı, ivme sınırları) ve ROS çerçevesine çevrilmiş sensör pozlarına sahip bir CARLA–ROS 2 köprüsü geliştirdim; CARLA haritasını Lanelet2 pistinden ürettim: 1,3 cm RMS hatayla 243 yol ve 21 kavşak, yüzeyleri Blender'da dokulandı.",
        },
        tags: ["CARLA", "ROS 2", "Python", "Lanelet2", "OpenDRIVE", "Blender", "Vehicle kinematics"],
      },
    ],
    projects: [
      {
        title: { en: "Personal portfolio website", tr: "Kişisel portfolyo sitesi" },
        text: {
          en: "This site, written in plain HTML, CSS and JavaScript. Its canvas simulation implements frontier exploration with lidar ray casting, an occupancy grid, A* replanning and path tracking. The site is bilingual with light and dark themes, a GitHub Actions job renders my profile's activity radar from the GraphQL API, and the CV is generated from Python with headless Chrome.",
          tr: "Saf HTML, CSS ve JavaScript ile yazılmış bu site. Canvas simülasyonu; LiDAR ışın izleme, doluluk ızgarası, A* ile yeniden planlama ve yol takibiyle sınır tabanlı keşfi uyguluyor. Site iki dilli ve açık/koyu temalı; bir GitHub Actions işi profilimdeki aktivite radarını GraphQL API'sinden çiziyor, CV de Python ve headless Chrome ile üretiliyor.",
        },
        tags: ["JavaScript", "Canvas", "HTML", "CSS", "Python", "GitHub Actions"],
        link: "https://github.com/yigitozc/yigitozc.github.io",
      },
      {
        title: { en: "MTA Workshop Inventory", tr: "MTA Atölye Malzeme Takip Sistemi" },
        text: {
          en: "Simplified inventory and request app for the workshop: students request parts, coordinators approve and hand them out. Built with HTML, CSS and JavaScript, with data kept in browser storage.",
          tr: "Atölye için sadeleştirilmiş malzeme ve talep uygulaması: öğrenciler talep oluşturur, koordinatörler onaylayıp teslim eder. HTML, CSS ve JavaScript ile yazıldı, veriler tarayıcı depolamasında tutuluyor.",
        },
        tags: ["HTML", "CSS", "JavaScript", "localStorage"],
        link: "https://github.com/yigitozc/mta-atolye-takip",
      },
      {
        title: { en: "Edge AI Perception Pod", tr: "Edge AI Otonom Algı Podu" },
        text: {
          en: "HackAntarktika project: an edge AI perception module for polar field conditions. Details of the concept are kept private.",
          tr: "HackAntarktika projesi: kutup saha koşulları için uç yapay zekâ (edge AI) tabanlı bir algı modülü. Fikrin ayrıntıları paylaşılmıyor.",
        },
        tags: ["Edge AI"],
      },
    ],
    skills: [
      [{ en: "Programming", tr: "Programlama" }, ["Python", "C++", "Java", "JavaScript", "TypeScript"]],
      [{ en: "Robotics", tr: "Robotik" }, ["ROS 2", "Gazebo", "CARLA", "RViz", "YOLO", "OpenCV", "Blender"]],
      [{ en: "Web", tr: "Web" }, ["React", "HTML", "CSS", "Tailwind CSS", "Vite"]],
      [{ en: "Tools", tr: "Araçlar" }, ["Linux", "Docker", "Git", "Maven", "Playwright"]],
    ],
    languages: [
      { code: "TR", greet: "Merhaba", name: { en: "Turkish", tr: "Türkçe" }, level: { en: "Native", tr: "Ana dil" }, w: 100 },
      { code: "EN", greet: "Hello", name: { en: "English", tr: "İngilizce" }, level: { en: "Limited working proficiency", tr: "Sınırlı mesleki yeterlilik" }, w: 55 },
      { code: "JP", greet: "こんにちは", name: { en: "Japanese", tr: "Japonca" }, level: { en: "Elementary proficiency", tr: "Başlangıç seviyesi" }, w: 22 },
    ],
    certs: [
      {
        tile: "MTA",
        title: { en: "November Break Training", tr: "Kasım Ara Tatili Eğitimi" },
        meta: { en: "TÜBİTAK National Technology Workshops, Ankara University · 16–22 Nov 2026", tr: "TÜBİTAK Milli Teknoloji Atölyeleri, Ankara Üniversitesi · 16–22 Kasım 2026" },
        text: { en: "Certificate of appreciation for taking part as an instructor.", tr: "Eğitmen olarak katılım için teşekkür belgesi." },
      },
      {
        tile: "PY",
        title: { en: "Programming with Python", tr: "Python ile Programlama Eğitimi" },
        meta: { en: "MATHCOM, Ankara University · November 2025", tr: "MATHCOM, Ankara Üniversitesi · Kasım 2025" },
      },
    ],
    communities: [
      {
        tile: "CORE",
        title: { en: "CORE Student Community", tr: "CORE Öğrenci Topluluğu" },
        meta: { en: "Board Member · Ankara University · 2025 – present", tr: "Yönetim Kurulu Üyesi · Ankara Üniversitesi · 2025 – devam ediyor" },
      },
    ],
  };

  const ICONS = {
    perception: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    localization: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    planning: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>',
    control: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    deployment: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  };

  // ---------- storage (may be unavailable) ----------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  // ---------- i18n + rendering ----------
  let lang = store.get("lang") === "tr" ? "tr" : "en";
  const $ = (s) => document.querySelector(s);
  const t = (key) => window.I18N[lang][key] ?? key;
  const L = (obj) => obj[lang];
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const delay = (i) => `style="--d:${Math.min(i, 5) * 70}ms"`;
  const tags = (list) => `<div class="tags">${list.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>`;

  const rowCard = (e, i = 0) => `
    <article class="card row-card lift reveal" ${delay(i)}>
      <span class="tile" aria-hidden="true">${esc(e.tile)}</span>
      <div>
        <h3>${esc(L(e.title))}</h3>
        <p class="meta">${esc(L(e.meta))}</p>
        ${e.text ? `<p class="text">${esc(L(e.text))}</p>` : ""}
        ${e.tags ? tags(e.tags) : ""}
      </div>
      ${e.stat ? `<div class="stat"><strong>${esc(e.stat.value)}</strong><span>${esc(L(e.stat.label))}</span></div>` : ""}
    </article>`;

  const projectCard = (p, i) => {
    const badge = p.role ? L(p.role) : "";
    return `
    <article class="card project lift reveal" ${delay(i)}>
      <div class="project-top">
        <h4>${esc(L(p.title))}</h4>
        ${badge ? `<span class="badge accent">${esc(badge)}</span>` : ""}
      </div>
      <p>${esc(L(p.text))}</p>
      ${p.tags.length ? tags(p.tags) : ""}
      ${p.link ? `<a class="more" href="${p.link}" target="_blank" rel="noopener">${esc(t("project.view"))}</a>` : ""}
    </article>`;
  };

  function render() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    const lt = $("#lang-toggle");
    lt.textContent = t("lang.toggle");
    lt.setAttribute("aria-label", t("lang.label"));
    $("#theme-toggle").setAttribute("aria-label", t("theme.label"));
    $("#menu-toggle").setAttribute("aria-label", t("menu.label"));

    $("#about-text").innerHTML = data.about.map((p) => `<p>${esc(L(p))}</p>`).join("");
    $("#tech-list").innerHTML = data.tech.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(L(v))}</dd></div>`).join("");
    $("#facts").innerHTML = data.facts.map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${esc(L(v))}</dd></div>`).join("");
    $("#education").innerHTML = data.education.map(rowCard).join("");
    $("#experience-list").innerHTML = data.experience.map(rowCard).join("");
    $("#competition-list").innerHTML = data.competitions.map((c) => `
      <article class="card feature reveal">
        <div class="feature-head">
          <div>
            <h3>${esc(L(c.title))}</h3>
            <p class="meta">${esc(L(c.meta))}</p>
          </div>
          <span class="badge accent">${esc(L(c.badge))}</span>
        </div>
        <p class="text">${esc(L(c.text))}</p>
        <div class="role"><strong>${esc(t("competition.role"))}</strong><p>${esc(L(c.role))}</p></div>
        <ul class="pipeline">${c.pipeline.map(([icon, name, text]) => `
          <li>
            <div class="head"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg>${esc(L(name))}</div>
            <p>${esc(L(text))}</p>
          </li>`).join("")}
        </ul>
        ${tags(c.tags)}
      </article>`).join("");
    $("#project-list").innerHTML = `
      <h3 class="label reveal">${esc(t("projects.active"))}</h3>
      <div class="project-grid thirds">${data.activeProjects.map(projectCard).join("")}</div>
      <h3 class="label reveal">${esc(t("projects.other"))}</h3>
      <div class="project-grid trio">${data.projects.map(projectCard).join("")}</div>`;
    $("#skill-list").innerHTML = data.skills.map(([title, items], i) => `
      <div class="card skill-group lift reveal" ${delay(i)}>
        <h3>${esc(L(title))}</h3>
        <div class="chips">${items.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
      </div>`).join("");
    $("#language-list").innerHTML = data.languages.map((l, i) => `
      <article class="card lang-card lift reveal" ${delay(i)}>
        <div class="ring" style="--w:${l.w}">
          <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27"/><circle class="value" cx="32" cy="32" r="27" pathLength="100"/></svg>
          <span>${l.code}</span>
        </div>
        <div>
          <p class="greet" lang="${l.code === "JP" ? "ja" : l.code.toLowerCase()}">${esc(l.greet)}</p>
          <h4>${esc(L(l.name))}</h4>
          <p class="lvl">${esc(L(l.level))}</p>
        </div>
      </article>`).join("");
    $("#cert-list").innerHTML = data.certs.map(rowCard).join("");
    $("#community-list").innerHTML = data.communities.map(rowCard).join("");
    paintHud();
    startRotator();
  }

  // ---------- hero rotating line ----------
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rotatorTimer = 0, nameDone = false;

  function startRotator() {
    if (!nameDone) return;
    clearTimeout(rotatorTimer);
    const el = $("#rotator-text"), words = L(data.heroWords);
    if (calm) { el.textContent = words[0]; return; }
    let w = 0, n = 0, erasing = false;
    const tick = () => {
      n += erasing ? -1 : 1;
      el.textContent = words[w].slice(0, n);
      let wait = erasing ? 26 : 55;
      if (!erasing && n === words[w].length) { erasing = true; wait = 1900; }
      else if (erasing && n === 0) { erasing = false; w = (w + 1) % words.length; wait = 280; }
      rotatorTimer = setTimeout(tick, wait);
    };
    tick();
  }

  // Types the name once, then leaves it in place with a brief glitch every few seconds.
  function setupName() {
    const h1 = $("#name"), name = h1.textContent;
    const finish = () => { nameDone = true; startRotator(); };
    if (calm) { finish(); return; }

    h1.innerHTML = '<span class="typed" aria-hidden="true"></span><span class="type-caret" aria-hidden="true"></span><span class="rest" aria-hidden="true"></span>';
    const [typed, caret, rest] = h1.children;
    rest.textContent = name;

    const GLYPHS = "#%/<>_01*";
    const scheduleGlitch = () => setTimeout(() => {
      if (document.hidden || h1.getBoundingClientRect().bottom < 0) scheduleGlitch();
      else glitch();
    }, 5000 + Math.random() * 6000);

    function glitch() {
      let frame = 0;
      h1.classList.add("glitching");
      const scramble = () => {
        if (frame++ === 4) {
          typed.textContent = name;
          h1.classList.remove("glitching");
          scheduleGlitch();
          return;
        }
        const chars = [...name];
        for (let k = 0; k < 2; k++) {
          const i = Math.floor(Math.random() * chars.length);
          if (chars[i] !== " ") chars[i] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        typed.textContent = chars.join("");
        setTimeout(scramble, 70);
      };
      scramble();
    }

    let n = 0;
    const type = () => {
      n++;
      typed.textContent = name.slice(0, n);
      rest.textContent = name.slice(n);
      if (n < name.length) {
        setTimeout(type, name[n - 1] === " " ? 260 : 85 + Math.random() * 70);
        return;
      }
      setTimeout(() => { caret.remove(); finish(); scheduleGlitch(); }, 450);
    };
    setTimeout(type, 350);
  }

  // ---------- reveal on scroll ----------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
  const observeReveals = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => revealObserver.observe(el));

  $("#lang-toggle").addEventListener("click", () => {
    lang = lang === "en" ? "tr" : "en";
    store.set("lang", lang);
    render();
    // Freshly rendered cards shouldn't replay their entrance on a language switch.
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
  });

  // ---------- theme ----------
  $("#theme-toggle").addEventListener("click", () => {
    const root = document.documentElement;
    const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    root.dataset.theme = current === "light" ? "dark" : "light";
    store.set("theme", root.dataset.theme);
    sim.refreshColors();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => sim.refreshColors());

  // ---------- nav ----------
  const links = $("#nav-links");
  const menu = $("#menu-toggle");
  const closeMenu = () => { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); };
  menu.addEventListener("click", () => menu.setAttribute("aria-expanded", links.classList.toggle("open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

  $("#year").textContent = new Date().getFullYear();

  // ---------- simulation readout ----------
  let hud = null;
  function paintHud() {
    if (!hud) return;
    $("#hud-status").textContent = t("sim." + hud.status);
    $("#hud-explored").textContent = hud.explored + "%";
    $("#hud-speed").textContent = hud.speed.toFixed(1) + " m/s";
    $("#hud-planner").textContent = hud.planMs.toFixed(1) + " ms";
  }

  const sim = window.createSim($("#sim"), (state) => { hud = state; paintHud(); });

  setupName();
  render();
  observeReveals();
})();
