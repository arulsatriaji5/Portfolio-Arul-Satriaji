/* ============================================================
   SCRIPT.JS — Arul Satriaji Portfolio
   Struktur:
     1. Animasi Scroll (IntersectionObserver)
     2. Tutup Offcanvas saat Link Diklik (Mobile)
     3. Dark Mode Toggle
     4. Bilingual (Indonesia / English)
============================================================ */
 
document.addEventListener('DOMContentLoaded', function () {
 
 
  /* ============================================================
     1. ANIMASI SCROLL
        Menggunakan IntersectionObserver untuk menambahkan kelas
        .animated saat elemen masuk ke dalam viewport.
        Kelas animasi yang dipantau:
          .animate-fade-in-up
          .animate-fade-in-left
          .animate-fade-in-right
  ============================================================ */
 
  const animatedElements = document.querySelectorAll(
    '.animate-fade-in-up, .animate-fade-in-left, .animate-fade-in-right'
  );
 
  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
        }
      });
    },
    {
      threshold  : 0.1,           // Picu saat 10% elemen terlihat
      rootMargin : '0px 0px -50px 0px' // Sedikit offset dari bawah viewport
    }
  );
 
  animatedElements.forEach((el) => scrollObserver.observe(el));
 
 
  /* ============================================================
     2. TUTUP OFFCANVAS SETELAH LINK DIKLIK (Mobile)
        Agar menu tertutup otomatis saat pengguna memilih section
  ============================================================ */
 
  const offcanvasLinks = document.querySelectorAll('.offcanvas .nav-link');
 
  offcanvasLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const offcanvasEl       = document.getElementById('offcanvasNavbar');
      const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);
      if (offcanvasInstance) offcanvasInstance.hide();
    });
  });
 
 
  /* ============================================================
     3. DARK MODE TOGGLE
        - Membaca preferensi yang tersimpan di localStorage
        - Toggle antara light / dark saat tombol diklik
        - Menyimpan pilihan ke localStorage agar persisten
  ============================================================ */
 
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon   = document.getElementById('themeIcon');
  const htmlEl      = document.documentElement;
 
  /* Terapkan tema yang tersimpan saat halaman pertama kali dimuat */
  if (localStorage.getItem('theme') === 'dark') {
    htmlEl.setAttribute('data-bs-theme', 'dark');
    themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
    themeToggle.classList.replace('btn-outline-secondary', 'btn-outline-warning');
  }
 
  themeToggle.addEventListener('click', () => {
    const isDark = htmlEl.getAttribute('data-bs-theme') === 'dark';
 
    if (isDark) {
      /* Ganti ke Light Mode */
      htmlEl.setAttribute('data-bs-theme', 'light');
      themeIcon.classList.replace('bi-sun-fill', 'bi-moon-fill');
      themeToggle.classList.replace('btn-outline-warning', 'btn-outline-secondary');
      localStorage.setItem('theme', 'light');
    } else {
      /* Ganti ke Dark Mode */
      htmlEl.setAttribute('data-bs-theme', 'dark');
      themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
      themeToggle.classList.replace('btn-outline-secondary', 'btn-outline-warning');
      localStorage.setItem('theme', 'dark');
    }
  });
 
 
  /* ============================================================
     4. BILINGUAL — INDONESIA / ENGLISH
        - Teks disimpan dalam objek `translations`
        - Elemen HTML dengan atribut [data-i18n] akan diganti
          teksnya sesuai bahasa yang aktif
        - Pilihan bahasa disimpan ke localStorage agar persisten
  ============================================================ */
 
  /* --- Kamus Terjemahan --- */
  const translations = {
 
    id: {
      /* Navigasi */
      nav_home     : 'Beranda',
      nav_about    : 'Tentang',
      nav_skills   : 'Keahlian',
      nav_projects : 'Proyek',
      nav_gallery  : 'Galeri',
      nav_contact  : 'Kontak',
 
      /* Hero */
      hero_badge : 'Website Portofolio',
      hero_hello : 'Halo, Saya',
      hero_role  : 'Mahasiswa Informatika & Front-End Developer',
      hero_desc  : 'Mahasiswa semester 4 yang berfokus membangun website yang modern dan fungsional. Saat ini saya sedang mendalami spesialisasi di bidang Front-End Development, desain UI/UX, dan mengeksplorasi integrasi Artificial Intelligence.',
      btn_work   : 'Lihat Karya Saya',
      btn_contact: 'Hubungi Saya',
 
      /* Profil */
      profile_role: 'Pengembang Web',
 
      /* About */
      about_p1   : 'Saya adalah mahasiswa Teknik Informatika di Universitas Hamzanwadi. Saat ini, fokus utama saya adalah mendalami secara intensif bidang Front-End Development dan mempelajari potensi pemanfaatan Artificial Intelligence (AI) dalam pengembangan perangkat lunak.',
      about_p2   : 'Saya memiliki minat yang kuat pada penciptaan antarmuka pengguna (UI/UX) yang mulus dan intuitif. Melalui eksplorasi AI dan web programming, tujuan saya adalah membangun produk digital yang tidak hanya estetis, tetapi juga cerdas dan bernilai guna tinggi bagi penggunanya.',
      edu_title  : 'Pendidikan',
      edu_desc   : 'S1 Teknik Informatika, Universitas Hamzanwadi',
      focus_title: 'Fokus',
      focus_desc : 'Pengembangan Front-End & AI',
      tools_title: 'Alat Kerja',
      tools_desc : 'VS Code, Figma, Bootstrap, Platform AI',
      goal_title : 'Tujuan',
      goal_desc  : 'Membangun website modern yang responsif dan cerdas',
 
      /* Skills */
      skills_sub: 'Teknologi dan perangkat lunak yang saya gunakan dalam pengembangan produk.',
 
      /* Projects */
      projects_title      : 'Proyek Unggulan',
      projects_sub        : 'Proyek utama yang sedang dan telah saya kembangkan.',
      badge_wip           : 'Tugas UAS (Work in Progress)',
      badge_vibe          : 'Event Vibe Coding',
      proj_cuantrack_desc : 'CuanTrack adalah aplikasi web manajemen keuangan dan penganggaran. Karena portofolio ini merupakan tugas Ujian Tengah Semester (UTS), aplikasi CuanTrack saat ini masih dalam tahap pengembangan intensif dan akan menjadi target proyek untuk Ujian Akhir Semester (UAS) saya mendatang.',
      proj_mooduit_desc   : 'MOODUIT adalah proyek aplikasi pelacakan suasana hati (mood tracking) yang dikembangkan khusus untuk mengikuti event Vibe Coding. Proyek ini dibangun sepenuhnya menggunakan AI Studio, menunjukkan bagaimana kecerdasan buatan dapat mempercepat siklus pengembangan Front-End.',
      btn_view            : 'Lihat Proyek',
 
      /* Gallery */
      gallery_title: 'Sertifikat & Galeri',
      gallery_sub  : 'Kumpulan sertifikat dan penghargaan yang pernah saya raih.',
 
      /* Contact */
      contact_sub: 'Mari terhubung! Jangan ragu untuk menghubungi saya melalui platform berikut.'
    },
 
    en: {
      /* Navigation */
      nav_home     : 'Home',
      nav_about    : 'About',
      nav_skills   : 'Skills',
      nav_projects : 'Projects',
      nav_gallery  : 'Gallery',
      nav_contact  : 'Contact',
 
      /* Hero */
      hero_badge : 'Portfolio Website',
      hero_hello : "Hello, I'm",
      hero_role  : 'Informatics Student & Front-End Developer',
      hero_desc  : 'A 4th-semester student focused on building modern and functional websites. Currently specializing in Front-End Development, UI/UX design, and exploring Artificial Intelligence integration.',
      btn_work   : 'View My Works',
      btn_contact: 'Contact Me',
 
      /* Profile */
      profile_role: 'Web Developer',
 
      /* About */
      about_p1   : 'I am an Informatics Engineering student at Universitas Hamzanwadi. Currently, my main focus is intensively studying Front-End Development and exploring the potential of utilizing Artificial Intelligence (AI) in software development.',
      about_p2   : 'I have a strong interest in creating seamless and intuitive user interfaces (UI/UX). Through the exploration of AI and web programming, my goal is to build digital products that are not only aesthetically pleasing but also smart and highly useful for users.',
      edu_title  : 'Education',
      edu_desc   : 'Bachelor of Informatics Engineering, Universitas Hamzanwadi',
      focus_title: 'Focus',
      focus_desc : 'Front-End Development & AI',
      tools_title: 'Tools',
      tools_desc : 'VS Code, Figma, Bootstrap, AI Platforms',
      goal_title : 'Goal',
      goal_desc  : 'Building modern, responsive, and smart websites',
 
      /* Skills */
      skills_sub: 'Technologies and tools I use in product development.',
 
      /* Projects */
      projects_title      : 'Featured Projects',
      projects_sub        : 'Main projects I am currently developing or have completed.',
      badge_wip           : 'UAS Project (Work in Progress)',
      badge_vibe          : 'Vibe Coding Event',
      proj_cuantrack_desc : 'CuanTrack is a financial management and budgeting web application. As this portfolio serves as my Midterm Exam (UTS) project, CuanTrack is currently under active development and will be my target project for the upcoming Final Semester Exam (UAS).',
      proj_mooduit_desc   : 'MOODUIT is a mood tracking application project developed specifically for the Vibe Coding event. This project was built entirely using AI Studio, showcasing how artificial intelligence can accelerate the Front-End development cycle.',
      btn_view            : 'View Project',
 
      /* Gallery */
      gallery_title: 'Certificates & Gallery',
      gallery_sub  : 'A collection of certificates and awards I have achieved.',
 
      /* Contact */
      contact_sub: "Let's connect! Feel free to reach out to me via the following platforms."
    }
  };
 
  /* --- Fungsi & Event Listener --- */
  const langToggle = document.getElementById('langToggle');
  let currentLang  = localStorage.getItem('language') || 'id';
 
  /**
   * Terapkan bahasa ke semua elemen yang memiliki atribut [data-i18n].
   * @param {string} lang - Kode bahasa: 'id' atau 'en'
   */
  function applyLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key]) {
        el.innerText = translations[lang][key];
      }
    });
 
    /*
     * Tombol menampilkan bahasa TUJUAN (bukan bahasa aktif).
     * Contoh: jika aktif 'id', tombol tampilkan 'EN' (ajakan ganti ke English).
     */
    langToggle.innerText = lang === 'id' ? 'EN' : 'ID';
  }
 
  /* Terapkan bahasa tersimpan saat pertama kali dimuat */
  applyLanguage(currentLang);
 
  /* Toggle bahasa saat tombol diklik */
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'id' ? 'en' : 'id';
    localStorage.setItem('language', currentLang);
    applyLanguage(currentLang);
  });
 
 
}); // Akhir DOMContentLoaded

