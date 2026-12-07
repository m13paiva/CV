/* ==========================================================================
   Interactive Logic for Manuel Paiva de Almeida's Web CV & Portfolio
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || "Copied to clipboard");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label || "Copied to clipboard");
    }
  }

  // --- 1. Theme Toggle (Light / Dark) ---------------------------------------
  const themeToggle = document.getElementById("themeToggle");
  const iconMoon = document.getElementById("iconMoon");
  const iconSun = document.getElementById("iconSun");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (iconMoon && iconSun) {
      iconMoon.style.display = theme === "dark" ? "none" : "block";
      iconSun.style.display = theme === "dark" ? "block" : "none";
    }
    try {
      localStorage.setItem("cv-theme", theme);
    } catch (_) {}
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("cv-theme");
    } catch (_) {
      return null;
    }
  })();
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // --- 2. Subtle Parallax for Corner Network Decals -------------------------
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          root.style.setProperty("--scroll-y", `${window.scrollY}px`);
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  // --- 3. Experience Figure Tab Switchers & Lightbox ------------------------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Research figure";
    if (lightboxCaption) lightboxCaption.textContent = caption || "Research Figure";
    lightbox.classList.add("open");
  }

  function closeLightbox() {
    lightbox?.classList.remove("open");
  }

  document.querySelectorAll("[data-gallery]").forEach((panel) => {
    const tabs = panel.querySelectorAll(".fig-tab");
    const img = panel.querySelector(".figure-stage img");
    const cap = panel.querySelector(".caption-text");
    const zoomBtn = panel.querySelector(".zoom-hint");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.toggle("active", t === tab));
        const newSrc = tab.getAttribute("data-img");
        const newCap = tab.getAttribute("data-caption");
        if (img && newSrc) {
          img.src = newSrc;
          img.alt = newCap || "";
        }
        if (cap && newCap) {
          cap.textContent = newCap;
        }
      });
    });

    img?.addEventListener("click", () => openLightbox(img.src, cap?.textContent));
    zoomBtn?.addEventListener("click", () => openLightbox(img?.src, cap?.textContent));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // --- 4. Copy Email, CLI Snippets & Publication Citations ------------------
  document.getElementById("copyEmailBtn")?.addEventListener("click", () => {
    copyText("manuel.p.almeida13@gmail.com", "Email copied: manuel.p.almeida13@gmail.com");
  });

  document.querySelectorAll(".copy-mini").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-copy") || "";
      copyText(cmd, "Command copied to clipboard");
    });
  });

  const apaCitation =
    "Frazão, M. L., Almeida, M., Valadas, B., Miranda, M., Alves, I., Pingarilho, M., Martins, R. O., Seabra, S., Lobo, M. L., Xavier, J., Brant-Ribeiro, T., Giovanetti, M., Guang, A., Kantor, R., Abecasis, A. B., Sebastião, C. S., & Pimentel, V. (2026). Beyond known resistance mutations: machine learning identified potential codons linked to HIV-1B integrase resistance. Scientific Reports. https://doi.org/10.1038/s41598-026-80210-z";

  const bibtexCitation = `@article{FrazaoAlmeida2026HIV1B,
  title   = {Beyond known resistance mutations: machine learning identified potential codons linked to HIV-1B integrase resistance},
  author  = {Fraz{\\~a}o, Maria Leonor and Almeida, Manuel and Valadas, Beatriz and Miranda, Mafalda and Alves, In{\\^e}s and Pingarilho, Marta and Martins, Ros{\\'a}rio O. and Seabra, Sofia and Lobo, Maria Luisa and Xavier, Joicymara and Brant-Ribeiro, Taffarel and Giovanetti, Marta and Guang, August and Kantor, Rami and Abecasis, Ana B. and Sebasti{\\~a}o, Cruz S. and Pimentel, Victor},
  journal = {Scientific Reports},
  year    = {2026},
  month   = nov,
  doi     = {10.1038/s41598-026-80210-z},
  url     = {https://doi.org/10.1038/s41598-026-80210-z}
}`;

  document.getElementById("copyCitationBtn")?.addEventListener("click", () => {
    copyText(apaCitation, "APA citation copied");
  });

  document.getElementById("copyBibtexBtn")?.addEventListener("click", () => {
    copyText(bibtexCitation, "BibTeX entry copied");
  });

  // --- 5. Interactive Technical Skills Search & Category Filter -------------
  const skillSearch = document.getElementById("skillSearch");
  const skillCatPills = document.querySelectorAll("#skillCatPills .lens-pill");
  const skillGroups = document.querySelectorAll(".skill-group");
  let activeCat = "all";

  function filterSkills() {
    const q = (skillSearch?.value || "").trim().toLowerCase();

    skillGroups.forEach((group) => {
      const grpKey = group.getAttribute("data-group");
      const catMatch = activeCat === "all" || grpKey === activeCat;
      group.style.display = catMatch ? "" : "none";

      group.querySelectorAll(".skill-chip").forEach((chip) => {
        const txt = chip.textContent.toLowerCase();
        if (!q) {
          chip.classList.remove("match", "hidden-chip");
        } else if (txt.includes(q)) {
          chip.classList.add("match");
          chip.classList.remove("hidden-chip");
        } else {
          chip.classList.remove("match");
          chip.classList.add("hidden-chip");
        }
      });
    });
  }

  skillSearch?.addEventListener("input", filterSkills);
  skillCatPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCat = pill.getAttribute("data-cat") || "all";
      skillCatPills.forEach((p) => p.classList.toggle("active", p === pill));
      filterSkills();
    });
  });

  // --- 6. Active Section Scroll-Spy -----------------------------------------
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = ["overview", "education", "experience", "publications", "skills"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
