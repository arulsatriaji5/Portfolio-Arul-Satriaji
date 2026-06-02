document.addEventListener("DOMContentLoaded", function () {
  
  // 1. --- ANIMASI SCROLL ---
  const animateOnScrollElements = document.querySelectorAll(".animate-fade-in-up, .animate-fade-in-left, .animate-fade-in-right");
  const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  animateOnScrollElements.forEach((element) => observer.observe(element));

  // Menutup offcanvas setelah link diklik di mobile
  const offcanvasLinks = document.querySelectorAll(".offcanvas .nav-link");
  offcanvasLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const offcanvasElement = document.getElementById("offcanvasNavbar");
      const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasElement);
      if (offcanvasInstance) offcanvasInstance.hide();
    });
  });

  // 2. --- FITUR DARK MODE ---
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const htmlElement = document.documentElement;

  // Cek memori browser untuk tema
  if (localStorage.getItem('theme') === 'dark') {
      htmlElement.setAttribute('data-bs-theme', 'dark');
      themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
      themeToggle.classList.replace('btn-outline-secondary', 'btn-outline-warning');
  }

  themeToggle.addEventListener('click', () => {
      if (htmlElement.getAttribute('data-bs-theme') === 'dark') {
          htmlElement.setAttribute('data-bs-theme', 'light');
          themeIcon.classList.replace('bi-sun-fill', 'bi-moon-fill');
          themeToggle.classList.replace('btn-outline-warning', 'btn-outline-secondary');
          localStorage.setItem('theme', 'light');
      } else {
          htmlElement.setAttribute('data-bs-theme', 'dark');
          themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
          themeToggle.classList.replace('btn-outline-secondary', 'btn-outline-warning');
          localStorage.setItem('theme', 'dark');
      }
  });


  // 3. --- FITUR DWIBAHASA (INDONESIA / ENGLISH) ---
  const translations = {
      id: {
          nav_home: "Beranda", 
          nav_about: "Tentang", 
          nav_skills: "Keahlian", 
          nav_projects: "Proyek", 
          nav_gallery: "Galeri", 
          nav_contact: "Kontak",
          hero_badge: "Website Portofolio", 
          hero_hello: "Halo, Saya", 
          hero_role: "Mahasiswa Informatika & Front-End Developer",
          hero_desc: "Mahasiswa semester 4 yang berfokus membangun website yang modern dan fungsional. Saat ini saya sedang mendalami spesialisasi di bidang Front-End Development, desain UI/UX, dan mengeksplorasi integrasi Artificial Intelligence.",
          btn_work: "Lihat Karya Saya", 
          btn_contact: "Hubungi Saya",
          profile_role: "Pengembang Web",
          about_p1: "Saya adalah mahasiswa Teknik Informatika di Universitas Hamzanwadi. Saat ini, fokus utama saya adalah mendalami secara intensif bidang Front-End Development dan mempelajari potensi pemanfaatan Artificial Intelligence (AI) dalam pengembangan perangkat lunak.",
          about_p2: "Saya memiliki minat yang kuat pada penciptaan antarmuka pengguna (UI/UX) yang mulus dan intuitif. Melalui eksplorasi AI dan web programming, tujuan saya adalah membangun produk digital yang tidak hanya estetis, tetapi juga cerdas dan bernilai guna tinggi bagi penggunanya.",
          edu_title: "Pendidikan", 
          edu_desc: "S1 Teknik Informatika, Universitas Hamzanwadi",
          focus_title: "Fokus", 
          focus_desc: "Pengembangan Front-End & AI",
          tools_title: "Alat Kerja", 
          tools_desc: "VS Code, Figma, Bootstrap, Platform AI",
          goal_title: "Tujuan", 
          goal_desc: "Membangun website modern yang responsif dan cerdas",
          skills_sub: "Teknologi dan perangkat lunak yang saya gunakan dalam pengembangan produk.",
          projects_title: "Proyek Unggulan", 
          projects_sub: "Proyek utama yang sedang dan telah saya kembangkan.",
          badge_wip: "Tugas UAS (Work in Progress)",
          badge_vibe: "Event Vibe Coding",
          proj_cuantrack_desc: "CuanTrack adalah aplikasi web manajemen keuangan dan penganggaran. Karena portofolio ini merupakan tugas Ujian Tengah Semester (UTS), aplikasi CuanTrack saat ini masih dalam tahap pengembangan intensif dan akan menjadi target proyek untuk Ujian Akhir Semester (UAS) saya mendatang.",
          proj_mooduit_desc: "MOODUIT adalah proyek aplikasi pelacakan suasana hati (mood tracking) yang dikembangkan khusus untuk mengikuti event Vibe Coding. Proyek ini dibangun sepenuhnya menggunakan AI Studio, menunjukkan bagaimana kecerdasan buatan dapat mempercepat siklus pengembangan Front-End.",
          btn_view: "Lihat Proyek",
          gallery_title: "Sertifikat & Galeri", 
          gallery_sub: "Kumpulan sertifikat dan penghargaan yang pernah saya raih.",
          contact_sub: "Mari terhubung! Jangan ragu untuk menghubungi saya melalui platform berikut."
      },
      en: {
          nav_home: "Home", 
          nav_about: "About", 
          nav_skills: "Skills", 
          nav_projects: "Projects", 
          nav_gallery: "Gallery", 
          nav_contact: "Contact",
          hero_badge: "Portfolio Website", 
          hero_hello: "Hello, I'm", 
          hero_role: "Informatics Student & Front-End Developer",
          hero_desc: "A 4th-semester student focused on building modern and functional websites. Currently specializing in Front-End Development, UI/UX design, and exploring Artificial Intelligence integration.",
          btn_work: "View My Works", 
          btn_contact: "Contact Me",
          profile_role: "Web Developer",
          about_p1: "I am an Informatics Engineering student at Universitas Hamzanwadi. Currently, my main focus is intensively studying Front-End Development and exploring the potential of utilizing Artificial Intelligence (AI) in software development.",
          about_p2: "I have a strong interest in creating seamless and intuitive user interfaces (UI/UX). Through the exploration of AI and web programming, my goal is to build digital products that are not only aesthetically pleasing but also smart and highly useful for users.",
          edu_title: "Education", 
          edu_desc: "Bachelor of Informatics Engineering, Universitas Hamzanwadi",
          focus_title: "Focus", 
          focus_desc: "Front-End Development & AI",
          tools_title: "Tools", 
          tools_desc: "VS Code, Figma, Bootstrap, AI Platforms",
          goal_title: "Goal", 
          goal_desc: "Building modern, responsive, and smart websites",
          skills_sub: "Technologies and tools I use in product development.",
          projects_title: "Featured Projects", 
          projects_sub: "Main projects I am currently developing or have completed.",
          badge_wip: "UAS Project (Work in Progress)",
          badge_vibe: "Vibe Coding Event",
          proj_cuantrack_desc: "CuanTrack is a financial management and budgeting web application. As this portfolio serves as my Midterm Exam (UTS) project, CuanTrack is currently under active development and will be my target project for the upcoming Final Semester Exam (UAS).",
          proj_mooduit_desc: "MOODUIT is a mood tracking application project developed specifically for the Vibe Coding event. This project was built entirely using AI Studio, showcasing how artificial intelligence can accelerate the Front-End development cycle.",
          btn_view: "View Project",
          gallery_title: "Certificates & Gallery", 
          gallery_sub: "A collection of certificates and awards I have achieved.",
          contact_sub: "Let's connect! Feel free to reach out to me via the following platforms."
      }
  };

  const langToggle = document.getElementById('langToggle');
  let currentLang = localStorage.getItem('language') || 'id';

  function applyLanguage(lang) {
      document.querySelectorAll('[data-i18n]').forEach(element => {
          const key = element.getAttribute('data-i18n');
          if (translations[lang][key]) {
              element.innerText = translations[lang][key];
          }
      });
      // Jika bahasa saat ini 'id', tombol menampilkan 'EN' (tawaran untuk ganti ke English)
      langToggle.innerText = lang === 'id' ? 'EN' : 'ID';
  }

  // Terapkan bahasa saat web pertama kali dimuat
  applyLanguage(currentLang);

  langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'id' ? 'en' : 'id';
      localStorage.setItem('language', currentLang);
      applyLanguage(currentLang);
  });

});

