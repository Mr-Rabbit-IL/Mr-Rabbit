/* Mr Rabbit – site script. No external code, no eval, no innerHTML. */
(() => {
  "use strict";

  const STRINGS = Object.freeze({
    he: {
      share: "שיתוף",
      eyebrow: "יוצר תוכן · גיימר · ישראל",
      subtitle: "מיסטר רביט",
      tagline: "ברוכים הבאים לבית של הארנב! סרטונים, רובלוקס, קהילה וכיף – הכל במקום אחד.",
      avatarAlt: "האווטאר של מיסטר רביט",
      community: "הקהילה",
      discord: "שרת הדיסקורד",
      discordDesc: "הצטרפו לשרת – צ׳אט, אירועים ומשחקים ביחד",
      whatsapp: "ערוץ הוואטסאפ",
      whatsappDesc: "עדכונים ראשונים על סרטונים ולייבים",
      content: "תוכן",
      youtubeDesc: "סרטונים חדשים – תעשו מנוי ותלחצו על הפעמון",
      tiktokDesc: "קליפים קצרים, רגעים מצחיקים וטרנדים",
      roblox: "רובלוקס",
      robloxProfile: "הפרופיל שלי",
      robloxProfileDesc: "תוסיפו אותי לחברים ובואו נשחק",
      robloxGroupDesc: "הקהילה הרשמית ברובלוקס – הצטרפו לקבוצה",
      join: "הצטרפות",
      follow: "מעקב",
      subscribe: "מנוי",
      addFriend: "הוספה",
      footer: "נבנה עם ❤️ ו-🥕",
      copied: "הקישור הועתק ✔",
      copyFail: "לא הצלחתי להעתיק את הקישור",
      title: "Mr Rabbit | מיסטר רביט"
    },
    en: {
      share: "Share",
      eyebrow: "Creator · Gamer · Israel",
      subtitle: "Mr Rabbit Israel",
      tagline: "Welcome to the rabbit hole! Videos, Roblox, community and fun – all in one place.",
      avatarAlt: "Mr Rabbit's avatar",
      community: "Community",
      discord: "Discord Server",
      discordDesc: "Join the server – chat, events and gaming together",
      whatsapp: "WhatsApp Channel",
      whatsappDesc: "Be the first to know about new videos and lives",
      content: "Content",
      youtubeDesc: "New videos – subscribe and hit the bell",
      tiktokDesc: "Short clips, funny moments and trends",
      roblox: "Roblox",
      robloxProfile: "My Profile",
      robloxProfileDesc: "Add me as a friend and let's play",
      robloxGroupDesc: "The official Roblox community – join the group",
      join: "Join",
      follow: "Follow",
      subscribe: "Subscribe",
      addFriend: "Add",
      footer: "Made with ❤️ and 🥕",
      copied: "Link copied ✔",
      copyFail: "Couldn't copy the link",
      title: "Mr Rabbit | Official Links"
    }
  });

  const root = document.documentElement;
  const langBox = document.querySelector(".lang");
  const langBtns = document.querySelectorAll(".lang__btn");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = "he";

  /* ---------- Language ---------- */
  const safeGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } };

  function applyLang(lang) {
    if (!Object.prototype.hasOwnProperty.call(STRINGS, lang)) lang = "he";
    const dict = STRINGS[lang];
    current = lang;
    root.lang = lang;
    root.dir = lang === "he" ? "rtl" : "ltr";
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.setAttribute("alt", dict[key]);
    });

    langBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    langBox.dataset.active = lang;
    safeSet("mr-rabbit-lang", lang);
  }

  function switchLang(lang) {
    if (lang === current) return;
    if (reduceMotion) { applyLang(lang); return; }
    document.body.classList.add("is-switching");
    setTimeout(() => {
      applyLang(lang);
      document.body.classList.remove("is-switching");
    }, 200);
  }

  langBtns.forEach((b) => b.addEventListener("click", () => switchLang(b.dataset.lang)));

  const saved = safeGet("mr-rabbit-lang");
  const browserLang = (navigator.language || "he").toLowerCase().startsWith("he") ? "he" : "en";
  applyLang(saved === "he" || saved === "en" ? saved : browserLang);

  /* ---------- Share ---------- */
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2200);
  }

  document.getElementById("shareBtn").addEventListener("click", async () => {
    const url = location.href.split("#")[0];
    const dict = STRINGS[current];
    if (navigator.share) {
      try { await navigator.share({ title: dict.title, url }); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast(dict.copied);
    } catch {
      showToast(dict.copyFail);
    }
  });

  /* ---------- Year ---------- */
  document.getElementById("year").textContent = String(new Date().getFullYear());

  /* ---------- Reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((el, i) => {
    setTimeout(() => el.classList.add("is-in"), reduceMotion ? 0 : 120 + i * 130);
  });

  /* ---------- Card spotlight + tilt ---------- */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
        card.style.setProperty("--ry", ((x / r.width - .5) * 6).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((.5 - y / r.height) * 6).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- Video: keep playing, pause when tab hidden ---------- */
  const video = document.querySelector(".bg__video");
  if (video) {
    video.muted = true;
    const tryPlay = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
    tryPlay();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) video.pause(); else tryPlay();
    });
  }

  /* ---------- Embers ---------- */
  const canvas = document.querySelector(".bg__embers");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, embers = [], running = true;

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.round(Math.min(70, (W * H) / 22000));
    while (embers.length < target) embers.push(spawn(true));
    embers.length = target;
  }

  function spawn(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      r: Math.random() * 1.8 + .6,
      vy: Math.random() * .6 + .25,
      vx: (Math.random() - .5) * .3,
      sway: Math.random() * Math.PI * 2,
      life: Math.random() * .5 + .5,
      hue: 18 + Math.random() * 28
    };
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < embers.length; i++) {
      const p = embers[i];
      p.sway += .02;
      p.x += p.vx + Math.sin(p.sway) * .35;
      p.y -= p.vy;
      const fade = Math.max(0, Math.min(1, p.y / H)) * p.life;
      if (p.y < -10 || fade <= .02) { embers[i] = spawn(false); continue; }
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${fade})`);
      g.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });
  resize();
  requestAnimationFrame(frame);
})();
