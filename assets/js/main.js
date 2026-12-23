/* ==========================================================================
   શુભ વિવાહ — ગુજરાતી ડિજિટલ કંકોત્રી (Interactivity & Motion)
   ========================================================================== */

(() => {
  const cfg = window.KANKOTRI_CONFIG;
  if (!cfg) return;

  const GU_DIGITS = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];
  const toNumeral = (value, pad = 0) => {
    const str = String(value).padStart(pad, "0");
    if (!cfg.useGujaratiNumerals) return str;
    return str.replace(/\d/g, (d) => GU_DIGITS[Number(d)]);
  };

  /* ------------------------------------------------------------------------
     1. Bind basic text fields from config
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (cfg[key] != null) el.textContent = cfg[key];
  });

  /* ------------------------------------------------------------------------
     2. Populate Media Slots (ready for photos in next chat!)
     ------------------------------------------------------------------------ */
  if (cfg.media.heroPhoto) {
    const img = document.getElementById("hero-photo");
    const placeholder = document.getElementById("hero-placeholder");
    if (img && placeholder) {
      img.src = cfg.media.heroPhoto;
      img.hidden = false;
      placeholder.hidden = true;
    }
  }

  if (cfg.media.venuePhoto) {
    const vImg = document.getElementById("venue-photo");
    const vPlaceholder = document.getElementById("venue-placeholder");
    if (vImg && vPlaceholder) {
      vImg.src = cfg.media.venuePhoto;
      vImg.hidden = false;
      vPlaceholder.hidden = true;
    }
  }

  /* ------------------------------------------------------------------------
     3. Optional Background Music Toggle
     ------------------------------------------------------------------------ */
  const musicBtn = document.getElementById("music-toggle");
  let audioEl = null;
  if (cfg.media.bgMusic && musicBtn) {
    audioEl = new Audio(cfg.media.bgMusic);
    audioEl.loop = true;
    audioEl.preload = "auto";
    musicBtn.hidden = false;

    const updateMusicUI = (playing) => {
      musicBtn.classList.toggle("is-muted", !playing);
      musicBtn.setAttribute("aria-pressed", String(playing));
    };

    musicBtn.addEventListener("click", () => {
      if (!audioEl) return;
      if (audioEl.paused) {
        audioEl.play().then(() => updateMusicUI(true)).catch(() => {});
      } else {
        audioEl.pause();
        updateMusicUI(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Celebratory Falling Rose & Gold Petals
     ------------------------------------------------------------------------ */
  const petalsLayer = document.getElementById("petals-layer");
  const launchPetals = (count = 24) => {
    if (!petalsLayer) return;
    const palette = ["#e8a6b3", "#c96a7b", "#f2dc9b", "#d8b25c", "#f6d7de"];
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const size = 8 + Math.random() * 10;
      p.style.width = `${size}px`;
      p.style.height = `${size * 1.25}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = palette[Math.floor(Math.random() * palette.length)];
      p.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
      p.style.setProperty("--spin", `${240 + Math.random() * 480}deg`);
      const duration = 3.2 + Math.random() * 2.4;
      p.style.animationDuration = `${duration}s`;
      p.style.animationDelay = `${Math.random() * 0.9}s`;
      petalsLayer.appendChild(p);
      window.setTimeout(() => p.remove(), (duration + 1.2) * 1000);
    }
  };

  /* ------------------------------------------------------------------------
     5. Royal 3D Book-Open Gate Choreography (00:08 -> 00:10)
     ------------------------------------------------------------------------ */
  const bookGate = document.getElementById("book-gate");
  const book = document.getElementById("book");
  const openBtn = document.getElementById("open-book-btn");
  let opened = false;

  const revealVisibleSections = () => {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  };

  const openBook = () => {
    if (opened || !book || !bookGate) return;
    opened = true;

    // Step 1: Tactile press feedback
    book.classList.add("is-pressing");

    // Trigger optional background audio on user gesture
    if (audioEl) {
      audioEl.play()
        .then(() => {
          musicBtn.classList.remove("is-muted");
          musicBtn.setAttribute("aria-pressed", "true");
        })
        .catch(() => {});
    }

    // Step 2: 3D hardcover flip revealing ivory inner page
    window.setTimeout(() => {
      book.classList.remove("is-pressing");
      book.classList.add("is-opening");
      bookGate.classList.add("is-opening");
    }, 180);

    // Step 3: Gentle fade into Mughal Arch hero + unlock scroll
    window.setTimeout(() => {
      document.documentElement.classList.remove("is-sealed");
      document.documentElement.classList.add("is-open");
      bookGate.classList.add("is-leaving");
      launchPetals(22);
      revealVisibleSections();
      initScratchCard();
    }, 1350);

    window.setTimeout(() => {
      bookGate.classList.add("is-hidden");
    }, 2250);
  };

  if (book) {
    book.addEventListener("click", openBook);
    book.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openBook();
      }
    });
  }
  if (openBtn) openBtn.addEventListener("click", openBook);

  /* ------------------------------------------------------------------------
     6. Live Countdown Timer (Gujarati Numerals ૦-૯, IST +05:30)
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const targetMs = new Date(cfg.weddingIso).getTime();
  let lastSec = "";

  const tickCountdown = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (cdDays) cdDays.textContent = toNumeral(days, 2);
    if (cdHours) cdHours.textContent = toNumeral(hours, 2);
    if (cdMins) cdMins.textContent = toNumeral(mins, 2);

    const secText = toNumeral(secs, 2);
    if (cdSecs && secText !== lastSec) {
      cdSecs.textContent = secText;
      cdSecs.classList.remove("is-tick");
      void cdSecs.offsetWidth;
      cdSecs.classList.add("is-tick");
      lastSec = secText;
    }
  };

  tickCountdown();
  window.setInterval(tickCountdown, 1000);

  /* ------------------------------------------------------------------------
     7. Render Events Timeline (Draped Curtain Section) + Dress Codes
     ------------------------------------------------------------------------ */
  const EVENT_ICONS = {
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    mandap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-5 9 5"/><path d="M5 10v10M19 10v10M9 10v10M15 10v10M3 20h18"/></svg>`,
    pithi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/></svg>`,
    dining: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
    dance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8-4.9-3.6h6.1z"/></svg>`,
    jaan: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    rings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="13" r="5"/><circle cx="15" cy="13" r="5"/><path d="M12 6l1.5-2.5L12 1l-1.5 2.5L12 6z"/></svg>`,
  };

  const timelineEl = document.getElementById("events-timeline");
  if (timelineEl) {
    timelineEl.innerHTML = cfg.events
      .map((ev, idx) => {
        const dressHtml = ev.dressCode
          ? `<div class="dress-pill" style="background:${ev.dressCode.bg};border-color:${ev.dressCode.border};color:${ev.dressCode.text}">
               <span class="dress-pill__swatch" style="background:${ev.dressCode.swatch}" aria-hidden="true"></span>
               <span>${ev.dressCode.label}</span>
             </div>`
          : "";
        return `
          <article class="event-card ${ev.highlight ? "event-card--highlight" : ""} reveal" style="transition-delay:${Math.min(idx * 70, 420)}ms">
            <div class="event-card__icon" aria-hidden="true">${EVENT_ICONS[ev.icon] || EVENT_ICONS.rings}</div>
            <div class="event-card__body">
              <div class="event-card__top">
                <h3 class="event-card__name">${ev.name}</h3>
                <span class="event-card__time">${ev.time}</span>
              </div>
              <p class="event-card__date">${ev.date}, ${ev.day}</p>
              <p class="event-card__venue">${ev.venue}</p>
              ${dressHtml}
            </div>
          </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     8. Render Divya Ashish Family List
     ------------------------------------------------------------------------ */
  const renderRows = (targetId, pairs) => {
    const el = document.getElementById(targetId);
    if (!el || !pairs) return;
    el.innerHTML = pairs
      .map(([left, right]) => `<div class="ashish-row"><span>${left}</span><span>${right}</span></div>`)
      .join("");
  };
  renderRows("ashish-elders", cfg.divyaAshish.elders);
  renderRows("ashish-couples", cfg.divyaAshish.couples);

  /* ------------------------------------------------------------------------
     9. Render Memories Photo Slots
     ------------------------------------------------------------------------ */
  const memoriesEl = document.getElementById("memories-carousel");
  if (memoriesEl) {
    memoriesEl.innerHTML = cfg.media.memories
      .map((item) => {
        const posStyle = item.position ? ` style="object-position:${item.position}"` : "";
        const inner = item.src
          ? `<img src="${item.src}" alt="${item.caption}" loading="lazy"${posStyle}>`
          : `<div class="memory-card__placeholder">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                 <rect x="3" y="3" width="18" height="18" rx="3"/>
                 <circle cx="8.5" cy="8.5" r="1.5"/>
                 <path d="M21 15l-5-5L5 21"/>
               </svg>
               <span>ફોટો અહીં આવશે</span>
             </div>`;
        return `
          <figure class="memory-card">
            <div class="memory-card__frame">${inner}</div>
            <figcaption class="memory-card__caption">${item.caption}</figcaption>
          </figure>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     10. Interactive Golden Foil Scratch Card
     ------------------------------------------------------------------------ */
  let scratchInitialized = false;
  const initScratchCard = () => {
    const card = document.getElementById("scratch-card");
    const canvas = document.getElementById("scratch-canvas");
    const hint = document.getElementById("scratch-hint");
    const resetBtn = document.getElementById("scratch-reset");
    if (!card || !canvas) return;

    const ctx = canvas.getContext("2d");
    const paintFoil = () => {
      const rect = card.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;

      // Brushed metallic gold foil gradient
      ctx.globalCompositeOperation = "source-over";
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#b98e35");
      grad.addColorStop(0.28, "#f0da96");
      grad.addColorStop(0.55, "#c99f44");
      grad.addColorStop(0.82, "#f5e3a8");
      grad.addColorStop(1, "#a77c28");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle diagonal shimmer lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
      ctx.lineWidth = 1;
      for (let i = -h; i < w + h; i += 14) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - h * 0.6, h);
        ctx.stroke();
      }

      // Inner ornamental frame
      ctx.strokeStyle = "rgba(96, 62, 16, 0.4)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(10, 10, w - 20, h - 20);

      // Gujarati prompt label
      ctx.fillStyle = "#512e0d";
      ctx.font = '700 18px "Noto Serif Gujarati", Georgia, serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("અહીં સ્ક્રેચ કરો", w / 2, h / 2 - 12);
      ctx.font = '600 12px "Noto Sans Gujarati", system-ui, sans-serif';
      ctx.fillText("શુભ લગ્ન તારીખ જોવા માટે", w / 2, h / 2 + 16);

      card.classList.remove("is-started", "is-revealed");
      if (resetBtn) resetBtn.hidden = true;
      if (hint) hint.textContent = "સોનેરી કાર્ડ પર આંગળી ફેરવીને શુભ તારીખ જુઓ";
    };

    paintFoil();

    if (scratchInitialized) return;
    scratchInitialized = true;

    let scratching = false;
    let lastPoint = null;
    let checkCounter = 0;

    const getPoint = (e) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const eraseAt = (p) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 38;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      if (lastPoint) {
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else {
        ctx.arc(p.x, p.y, 19, 0, Math.PI * 2);
        ctx.fill();
      }
      lastPoint = p;
    };

    const checkProgress = () => {
      if (card.classList.contains("is-revealed")) return;
      const { width, height } = canvas;
      const data = ctx.getImageData(0, 0, width, height).data;
      let clear = 0;
      let total = 0;
      const step = 16 * 4;
      for (let i = 3; i < data.length; i += step) {
        total++;
        if (data[i] < 128) clear++;
      }
      if (total > 0 && clear / total > 0.42) {
        card.classList.add("is-revealed");
        if (hint) hint.textContent = "આપનું હાર્દિક સ્વાગત છે — ૨૬ જાન્યુઆરી ૨૦૨૭!";
        if (resetBtn) resetBtn.hidden = false;
        launchPetals(30);
      }
    };

    canvas.addEventListener("pointerdown", (e) => {
      if (card.classList.contains("is-revealed")) return;
      scratching = true;
      card.classList.add("is-started");
      canvas.setPointerCapture(e.pointerId);
      lastPoint = null;
      eraseAt(getPoint(e));
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!scratching) return;
      eraseAt(getPoint(e));
      checkCounter++;
      if (checkCounter % 8 === 0) checkProgress();
    });

    const endScratch = () => {
      if (!scratching) return;
      scratching = false;
      lastPoint = null;
      checkProgress();
    };
    canvas.addEventListener("pointerup", endScratch);
    canvas.addEventListener("pointercancel", endScratch);

    if (resetBtn) {
      resetBtn.addEventListener("click", () => paintFoil());
    }
  };
})();
