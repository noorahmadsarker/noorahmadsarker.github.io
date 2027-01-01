/* Site behaviour. Content lives in data.js — you normally don't need to edit this file. */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toolClass = (tool) => "tool-" + String(tool).toLowerCase().replace(/\s+/g, "-");
  const page = document.body.dataset.page;
  const NEW_TAB = 'target="_blank" rel="noopener"';

  /* ---------- Icons ---------- */
  const s = (d, extra = "") =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const ICONS = {
    sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 'class="sun"'),
    moon: s('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', 'class="moon"'),
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 8.8H3.6V20h2.9V8.8zM5 4a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 5 4zm15.4 9.6c0-3-1.6-4.9-4.3-4.9-1.4 0-2.4.8-2.8 1.5V8.8H10.5V20h2.9v-5.6c0-1.5.3-2.9 2.1-2.9s1.9 1.7 1.9 3V20h3V13.6z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>',
    excel: s('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16"/>'),
    web: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    dashboard: s('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    mail: s('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    phone: s('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    scholar: s('<path d="m12 4-10 6 10 6 10-6-10-6z"/><path d="M6 12.5V17c2 2 10 2 12 0v-4.5"/>'),
    researchgate: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="16.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="11" fill="currentColor">RG</text></svg>',
    webofscience: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="9" fill="currentColor">WoS</text></svg>',
    file: s('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
    read: s('<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>'),
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z"/></svg>',
    external: s('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    left: s('<path d="m15 18-6-6 6-6"/>'),
    right: s('<path d="m9 18 6-6-6-6"/>'),
    grad: s('<path d="m12 4-10 5 10 5 10-5-10-5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>'),
    award: s('<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>'),
    tool_power_bi: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="12" width="4.5" height="9" rx="1.2"/><rect x="9.75" y="7" width="4.5" height="14" rx="1.2"/><rect x="16.5" y="3" width="4.5" height="18" rx="1.2"/></svg>',
    tool_sql: s('<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>'),
    tool_python: s('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'),
    tool_excel: s('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16"/>'),
  };
  const toolIcon = (tool) => ICONS["tool_" + String(tool).toLowerCase().replace(/\s+/g, "_")] || ICONS.dashboard;

  /* ---------- Theme (remembered across pages until changed) ---------- */
  function saveTheme(t) {
    try { localStorage.setItem("theme", t); } catch (e) {}
    try { sessionStorage.setItem("theme", t); } catch (e) {}
    try { window.name = "theme:" + t; } catch (e) {}
  }
  function setTheme(t, save) {
    document.documentElement.dataset.theme = t;
    if (save) saveTheme(t);
    const btn = $(".theme-btn");
    if (btn) {
      const label = t === "dark" ? "Click to switch to light mode" : "Click to switch to dark mode";
      btn.setAttribute("aria-label", label);
      $(".tip", btn).textContent = label;
    }
  }

  /* ---------- Header & footer ---------- */
  function hasResearch() {
    return PUBLICATIONS.length > 0 || !!(THESIS && THESIS.title) || !!SITE.links.scholar || !!SITE.links.researchgate || !!SITE.links.webofscience;
  }
  function navItems() {
    const items = [
      { id: "home", href: "index.html", label: "Home" },
      { id: "about", href: "about.html", label: "About" },
      { id: "education", href: "education.html", label: "Education" },
      { id: "experience", href: "experience.html", label: "Experience" },
      { id: "certifications", href: "certifications.html", label: "Certifications" },
      { id: "projects", href: "projects.html", label: "Projects" },
    ];
    if (hasResearch()) items.push({ id: "research", href: "research.html", label: "Research" });
    if (SITE.showNotes) items.push({ id: "notes", href: "notes.html", label: "Notes" });
    items.push({ id: "contact", href: "contact.html", label: "Contact" });
    return items;
  }

  function renderHeader() {
    const host = $("#site-header");
    if (!host) return;
    const current = { project: "projects", certificate: "certifications" }[page] || page;
    const list = `<ul class="nav-buttons">${navItems()
      .map((i) => `<li><a href="${i.href}"${i.id === current ? ' aria-current="page"' : ""}>${i.label}</a></li>`)
      .join("")}</ul>`;
    host.outerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="wrap header-row">
          <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">${esc(SITE.initials)}</span>${esc(SITE.name)}</a>
          <nav aria-label="Main">${list}</nav>
          <button class="theme-btn" type="button">${ICONS.sun}${ICONS.moon}<span class="tip" aria-hidden="true"></span></button>
        </div>
        <nav class="nav-row" aria-label="Main (compact)">${list}</nav>
      </header>`;
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
    $(".theme-btn").addEventListener("click", () =>
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true));
    const active = $(".nav-row [aria-current]");
    if (active) active.scrollIntoView({ block: "nearest", inline: "center" });
  }

  function renderFooter() {
    const host = $("#site-footer");
    if (!host) return;
    const l = SITE.links;
    const links = [
      SITE.email && ["Email", "mailto:" + SITE.email],
      l.linkedin && ["LinkedIn", l.linkedin],
      l.github && ["GitHub", l.github],
      l.scholar && ["Google Scholar", l.scholar],
    ].filter(Boolean).map(([t, u]) => `<li><a href="${esc(u)}" ${NEW_TAB}>${t}</a></li>`).join("");
    host.outerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <span>© ${new Date().getFullYear()} ${esc(SITE.name)}, ${esc(SITE.location)}</span>
          <ul>${links}</ul>
        </div>
      </footer>`;
  }

  /* ---------- Images with graceful fallback ---------- */
  function coverHTML(p) {
    const body = p.figure
      ? `<div><div class="cover-figure">${esc(p.figure)}</div><div class="cover-label">${esc(p.figureLabel)}</div></div>`
      : `<div class="cover-label">${esc(p.domain)}</div>`;
    return `<div class="cover ${toolClass(p.tool)}" aria-hidden="true"><div class="cover-tool">${esc(p.tool)}</div>${body}</div>`;
  }
  function certCoverHTML(c) {
    return `<div class="cover tool-power-bi" aria-hidden="true"><div class="cover-tool">${esc(c.issuer)}</div><div><div class="cover-label" style="font:650 1.15rem/1.25 var(--font-display)">${esc(c.title)}</div></div></div>`;
  }
  // Any <img data-fb="..."> that fails to load is swapped for a placeholder.
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.fb) return;
    const [kind, key] = img.dataset.fb.split(":");
    if (kind === "project") {
      const p = PROJECTS.find((x) => x.slug === key);
      img.outerHTML = p ? coverHTML(p) : "";
    } else if (kind === "cert") {
      const c = CERTIFICATES.find((x) => x.slug === key);
      img.outerHTML = c ? certCoverHTML(c) : "";
    } else if (kind === "slide") {
      const slide = img.closest(".slide");
      if (slide) {
        const slider = slide.closest(".slider");
        slide.remove();
        if (slider && slider._refresh) slider._refresh();
      }
    } else if (kind === "ytthumb") {
      img.outerHTML = `<span class="big-ico">${ICONS.youtube}</span>`;
    } else if (kind === "video") {
      img.outerHTML = `<span class="video-fallback">${esc(img.alt || "Watch the project video")}</span>`;
    } else {
      img.remove();
    }
  }, true);

  /* ---------- Lightbox for screenshots and certificates ---------- */
  function setupLightbox() {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image preview");
    box.innerHTML = `<button type="button" aria-label="Close preview">×</button><img alt="">`;
    document.body.appendChild(box);
    let lastFocus = null;
    const close = () => { box.classList.remove("open"); if (lastFocus) lastFocus.focus(); };
    box.addEventListener("click", (e) => { if (e.target !== $("img", box)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("open")) close(); });
    document.addEventListener("click", (e) => {
      const img = e.target.closest("img[data-zoom]");
      if (!img) return;
      lastFocus = img;
      $("img", box).src = img.src;
      $("img", box).alt = img.alt;
      box.classList.add("open");
      $("button", box).focus();
    });
  }

  /* ---------- Shared pieces ---------- */
  function toolCounts() {
    const counts = {};
    PROJECTS.forEach((p) => (counts[p.tool] = (counts[p.tool] || 0) + 1));
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }

  function projectCard(p) {
    const media = p.thumb
      ? `<img src="${esc(p.thumb)}" alt="" loading="lazy" data-fb="project:${esc(p.slug)}">`
      : coverHTML(p);
    return `
      <article class="card">
        <div class="card-media">${media}</div>
        <div class="card-body">
          <h3><a href="project.html?p=${encodeURIComponent(p.slug)}" data-project="${esc(p.slug)}">${esc(p.title)}</a></h3>
          <div class="card-domain">Domain / Function: <b>${esc(p.domain)}</b></div>
          <div class="card-foot">
            <span class="card-cta">See my work</span>
            <span class="tool-tag ${toolClass(p.tool)}">${toolIcon(p.tool)}${esc(p.tool)}</span>
          </div>
        </div>
      </article>`;
  }

  function certCard(c) {
    const media = c.image
      ? `<img src="${esc(c.image)}" alt="" loading="lazy" data-fb="cert:${esc(c.slug)}">`
      : certCoverHTML(c);
    return `
      <article class="card cert-card">
        <div class="card-media">${media}</div>
        <div class="card-body">
          <h3><a href="certificate.html?c=${encodeURIComponent(c.slug)}" data-cert="${esc(c.slug)}">${esc(c.title)}</a></h3>
          <div class="card-domain"><b>${esc(c.issuer)}</b>${c.date ? `, ${esc(c.date)}` : ""}</div>
          <div class="card-foot"><span class="card-cta">View ${esc(c.kind || "certificate")}</span></div>
        </div>
      </article>`;
  }

  function linkPill(l) {
    const type = ICONS[l.type] ? l.type : "web";
    const [first, ...rest] = String(l.label).split(" ");
    const label = rest.length >= 2 ? `${esc(first + " " + rest[0])}<br>${esc(rest.slice(1).join(" "))}` : esc(l.label);
    return `<a class="link-pill" href="${esc(l.url)}" ${NEW_TAB}><span class="ico ico-${type}">${ICONS[type]}</span><span>${label}</span></a>`;
  }

  function contactBand() {
    const primary = SITE.email
      ? `<a class="btn btn-primary" href="mailto:${esc(SITE.email)}">Email me</a>`
      : `<a class="btn btn-primary" href="${esc(SITE.links.linkedin)}" ${NEW_TAB}>Message me on LinkedIn</a>`;
    return `
      <section class="contact-band">
        <div class="wrap">
          <h2>Have data that needs a clearer story?</h2>
          <p>I'm happy to talk about analytics roles, freelance dashboards or a project you're stuck on.</p>
          <div class="btn-row">${primary}<a class="btn btn-secondary" href="contact.html">All contact details</a></div>
        </div>
      </section>`;
  }

  /* ---------- Slider (project screenshots) ---------- */
  function setupSlider(root) {
    const track = $(".slides", root);
    const dots = $(".dots", root);
    const current = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    const go = (i) => {
      const slides = $$(".slide", track);
      if (!slides.length) return;
      const n = (i + slides.length) % slides.length;
      track.scrollTo({ left: n * track.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    const mark = () => $$(".dot", dots).forEach((d, i) => d.setAttribute("aria-current", String(i === current())));
    root._refresh = () => {
      const slides = $$(".slide", track);
      if (!slides.length) {
        root.outerHTML = root.dataset.fallback || "";
        return;
      }
      $(".slide-nav", root).hidden = slides.length < 2;
      dots.innerHTML = slides.map((_, i) => `<button class="dot" type="button" aria-label="Show image ${i + 1} of ${slides.length}"></button>`).join("");
      mark();
    };
    dots.addEventListener("click", (e) => { const d = e.target.closest(".dot"); if (d) go($$(".dot", dots).indexOf(d)); });
    $(".prev", root).addEventListener("click", () => go(current() - 1));
    $(".next", root).addEventListener("click", () => go(current() + 1));
    track.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
    });
    root._refresh();
  }

  /* ---------- Project detail (used in the preview window and on project.html) ---------- */
  function projectDetailHTML(p, inModal) {
    const thumbFallback = p.thumb
      ? `<div class="slide-img"><img src="${esc(p.thumb)}" alt="${esc(p.title)} cover image" data-zoom data-fb="project:${esc(p.slug)}"></div>`
      : `<div class="slide-img">${coverHTML(p)}</div>`;
    const shots = (p.screenshots || []).filter((x) => x.src);
    const media = shots.length
      ? `<div class="slider" data-fallback="${esc(thumbFallback)}">
          <div class="slides" tabindex="0" aria-label="Project screenshots, use arrow keys to move">
            ${shots.map((x, n) => `
              <figure class="slide">
                <div class="slide-img"><img src="${esc(x.src)}" alt="${esc(p.title)}, screenshot ${n + 1}" data-zoom data-fb="slide"></div>
                ${x.caption ? `<figcaption>${esc(x.caption)}</figcaption>` : ""}
              </figure>`).join("")}
          </div>
          <div class="slide-nav">
            <div class="dots"></div>
            <div class="arrows">
              <button class="arrow prev" type="button" aria-label="Previous screenshot">${ICONS.left}</button>
              <button class="arrow next" type="button" aria-label="Next screenshot">${ICONS.right}</button>
            </div>
          </div>
        </div>`
      : thumbFallback;

    const details = p.details && p.details.length ? p.details : [p.summary];
    const views = p.views && p.views.length
      ? `<h3 class="views-title">${esc(p.viewsTitle || "Dashboard views")}</h3>
         <ul class="views${p.views.some((v) => v.icon) ? " has-icons" : ""}">${p.views.map((v) => `<li>${v.icon ? `<span class="v-ico" aria-hidden="true">${esc(v.icon)}</span>` : ""}<b>${esc(v.name)}:</b> ${esc(v.text)}</li>`).join("")}</ul>`
      : "";
    const closing = (p.closing || [])
      .map((c) => `<p class="pd-closing">${c.label ? `<b>${esc(c.label)}:</b> ` : ""}${esc(c.text)}</p>`).join("");
    const tech = p.tech && p.tech.length
      ? `<h3 class="views-title">Tech stack</h3><ul class="mini-tags">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`
      : "";
    const video = p.videoId
      ? `<div>
          <h2 class="block-title">Project video</h2>
          <button class="video-card" type="button" data-video="${esc(p.videoId)}" data-title="${esc(p.title)}" aria-label="Play the project video for ${esc(p.title)}">
            <img src="https://i.ytimg.com/vi/${encodeURIComponent(p.videoId)}/hqdefault.jpg" alt="${esc(p.title)}" data-fb="video" loading="lazy">
            <span class="play">${ICONS.youtube}</span>
          </button>
          <a class="video-link" href="https://youtu.be/${encodeURIComponent(p.videoId)}" ${NEW_TAB}>Watch on YouTube ${ICONS.external}</a>
        </div>`
      : "";
    const H = inModal ? "h2" : "h1";

    return `
      <section class="pd-top">
        <div class="project-top">
          <div>
            <div class="badge-row">
              <span class="badge">${esc(p.tool)} project</span>
              <span class="badge-ico ${toolClass(p.tool)}" style="color:var(--tint-ink)">${toolIcon(p.tool)}</span>
            </div>
            <${H} class="pd-title">${esc(p.title)}</${H}>
            <p class="domain-line">Domain / Function: <b>${esc(p.domain)}</b></p>
            <p class="lead">${esc(p.summary)}</p>
            ${p.links && p.links.length ? `<div class="link-pills">${p.links.map(linkPill).join("")}</div>` : ""}
          </div>
          ${media}
        </div>
      </section>

      <section class="pd-block">
        <div class="${video ? "split" : "measure"}">
          <div>
            <h2 class="block-title">Project details</h2>
            ${details.map((t) => `<p>${esc(t)}</p>`).join("")}
            ${views}
            ${closing}
            ${tech}
          </div>
          ${video}
        </div>
      </section>

      ${p.embedUrl ? (() => {
        const xl = p.embedKind === "excel";
        const open = xl ? `workbook.html?p=${encodeURIComponent(p.slug)}` : p.embedUrl;
        return `
      <section class="pd-block">
        <div class="embed-head">
          <h2 class="block-title" style="margin:0">${xl ? "Live interactive workbook" : "Live interactive dashboard"}</h2>
          <a href="${esc(open)}" ${NEW_TAB}>Open full screen in a new tab ${ICONS.external}</a>
        </div>
        <div class="embed${xl ? " embed-excel" : ""}"${xl ? ` style="--ew:${p.embedWidth || 1920};--eh:${p.embedHeight || 1080}"` : ""}><iframe src="${esc(p.embedUrl)}" title="${esc(p.title)}, interactive ${xl ? "Excel workbook" : "Power BI report"}" loading="lazy" allowfullscreen${xl ? ' sandbox="allow-scripts allow-same-origin allow-forms"' : ""}></iframe></div>
        <p class="embed-note">${xl ? "Use the slicers and the sheet tabs inside the workbook to explore it. It can take a few seconds to load." : "Use the buttons and filters inside the report to explore it. It can take a few seconds to load."}</p>
      </section>`;
      })() : ""}`;
  }

  function fitExcelEmbeds(root) {
    $$(".embed-excel", root).forEach((box) => {
      const w = parseFloat(getComputedStyle(box).getPropertyValue("--ew")) || 1920;
      const fit = () => box.style.setProperty("--es", (box.clientWidth / w).toFixed(4));
      fit();
      if (window.ResizeObserver) new ResizeObserver(fit).observe(box);
      else addEventListener("resize", fit);
    });
  }

  function wireProjectDetail(root) {
    fitExcelEmbeds(root);
    const slider = $(".slider", root);
    if (slider) setupSlider(slider);
    $$("[data-video]", root).forEach((btn) =>
      btn.addEventListener("click", () => {
        const origin = /^https?:/.test(location.protocol) ? `&origin=${encodeURIComponent(location.origin)}` : "";
        btn.outerHTML = `<div class="video-card"><iframe src="https://www.youtube.com/embed/${encodeURIComponent(btn.dataset.video)}?autoplay=1&rel=0&playsinline=1${origin}" title="${esc(btn.dataset.title)} video" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe></div>`;
      })
    );
  }

  /* ---------- Project preview window ---------- */
  let modal = null;
  let modalReturn = null;
  function openProject(slug, opener) { return openItem("project", slug, opener); }
  function openCert(slug, opener) { return openItem("cert", slug, opener); }
  function openItem(kind, slug, opener) {
    const list = kind === "cert" ? CERTIFICATES : PROJECTS;
    const i = list.findIndex((p) => p.slug === slug);
    if (i < 0) return false;
    const p = list[i];
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "pmodal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "pmodal-title");
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target.closest(".pmodal-close")) closeProject();
        const nav = e.target.closest("[data-open]");
        if (nav) { e.preventDefault(); openItem(nav.dataset.kind || "project", nav.dataset.open); }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open") && !$(".lightbox.open") && !$(".reader.open")) closeProject();
      });
    }
    if (opener) modalReturn = opener;
    const isCert = kind === "cert";
    const noun = isCert ? "certificate" : "project";
    const href = (x) => isCert ? `certificate.html?c=${encodeURIComponent(x.slug)}` : `project.html?p=${encodeURIComponent(x.slug)}`;
    modal.innerHTML = `
      <div class="pmodal-panel${isCert ? " pmodal-cert" : ""}">
        <div class="pmodal-bar">
          <strong id="pmodal-title">${esc(p.title)}</strong>
          <button class="pmodal-close" type="button" aria-label="Close ${noun} preview">${s('<path d="M6 6l12 12M18 6 6 18"/>')}</button>
        </div>
        <div class="pmodal-body">
          ${isCert ? certDetailHTML(p, true) : projectDetailHTML(p, true)}
          <nav class="pager pd-block" aria-label="More ${noun}s">
            <a href="${href(prev)}" data-open="${esc(prev.slug)}" data-kind="${kind}"><small>Previous ${noun}</small><strong>${esc(prev.title)}</strong></a>
            <a class="next" href="${href(next)}" data-open="${esc(next.slug)}" data-kind="${kind}"><small>Next ${noun}</small><strong>${esc(next.title)}</strong></a>
          </nav>
        </div>
      </div>`;
    modal.classList.add("open");
    $(".pmodal-panel", modal).scrollTop = 0;
    document.documentElement.classList.add("modal-open");
    if (!isCert) wireProjectDetail(modal);
    $(".pmodal-close", modal).focus({ preventScroll: true });
    try { history.replaceState(null, "", "#" + p.slug); } catch (err) {}
    return true;
  }
  function closeProject() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.innerHTML = "";
    document.documentElement.classList.remove("modal-open");
    try { history.replaceState(null, "", location.pathname + location.search); } catch (err) {}
    if (modalReturn) { modalReturn.focus({ preventScroll: true }); modalReturn = null; }
  }
  // "See my work" cards open the preview window instead of a new page
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-project], a[data-cert]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    if (a.dataset.cert) openCert(a.dataset.cert, a);
    else openProject(a.dataset.project, a);
  });

  /* ---------- Pages ---------- */
  const pages = {};

  pages.home = function () {
    const photo = SITE.photo ? "" : `<span class="hero-photo" aria-hidden="true">${esc(SITE.initials)}</span>`;
    const portrait = SITE.photo
      ? `<figure class="hero-portrait"><img src="${esc(SITE.photo)}" alt="Portrait of ${esc(SITE.name)}" data-fb="remove"></figure>`
      : "";
    const facts = SITE.facts.map((f) => `<li><strong>${esc(f.value)}</strong><span>${esc(f.label)}</span></li>`).join("");
    const counts = toolCounts();
    const max = counts.length ? counts[0][1] : 1;
    const bars = counts.map(([tool, n]) => `
      <li><a class="bar" href="projects.html?tool=${encodeURIComponent(tool)}" aria-label="${n} ${esc(tool)} project${n > 1 ? "s" : ""}">
        <span>${esc(tool)}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${(n / max) * 100}%"></span></span>
        <span class="bar-value">${n}</span>
      </a></li>`).join("");
    const chart = `
          <div class="tool-chart">
            <h2>Projects by tool</h2>
            <p class="chart-note">Select a bar to see those projects.</p>
            <ul class="bars">${bars}</ul>
          </div>`;
    const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
    const now = EXPERIENCE[0];

    $("#main").innerHTML = `
      <section class="hero">
        <div class="wrap">
          <div>
            <div class="hero-name">${photo}
              <span class="hero-name-text">${esc(SITE.name)}</span>
              <span class="hero-roles">${(SITE.titles || [SITE.role]).map((t, i) => `<span class="role-pill${i ? " role-alt" : ""}">${i ? ICONS.award : ""}${esc(t)}</span>`).join("")}</span>
            </div>
            <h1 class="hero-title">${SITE.headline.split("|").map((t) => `<span>${esc(t.trim())}</span>`).join(" ")}</h1>
            <p class="hero-intro">${esc(SITE.intro)}</p>
            <div class="btn-row">
              <a class="btn btn-primary" href="projects.html">See my projects</a>
              <a class="btn btn-secondary" href="about.html">More about me</a>
            </div>
          </div>
          ${portrait ? `<div class="hero-visual">${portrait}</div>` : chart}
        </div>
      </section>
      ${portrait
        ? `<section class="glance-strip"><div class="wrap glance-grid"><ul class="facts facts-grid">${facts}</ul>${chart}</div></section>`
        : `<div class="wrap"><ul class="facts">${facts}</ul></div>`}

      <section class="section">
        <div class="wrap">
          <div class="section-head"><h2>Selected work</h2><a href="projects.html">All ${PROJECTS.length} projects</a></div>
          <div class="card-grid">${featured.map(projectCard).join("")}</div>
        </div>
      </section>

      <section class="section">
        <div class="wrap two-col">
          <h2>Right now</h2>
          <div class="measure">
            <p style="font-size:1.15rem">${esc(now.role)} at <strong>${esc(now.org)}</strong>, ${esc(now.place)}, since ${esc(now.start)}.</p>
            <p class="muted">Before that: ${EXPERIENCE.slice(1, 4).map((e) => esc(e.role) + " at " + esc(e.org)).join(", ")}.</p>
            <ul class="tag-list" aria-label="Tools">${SKILLS.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            <p style="margin-top:1.5rem"><a href="experience.html">Full experience</a> · <a href="certifications.html">Certifications</a></p>
          </div>
        </div>
      </section>
      ${contactBand()}`;
  };

  function ytId(url) {
    const m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(url || "");
    return m ? m[1] : "";
  }

  pages.about = function () {
    $("#story").innerHTML = ABOUT.story.map((t) => `<p>${esc(t)}</p>`).join("");
    const aboutPhoto = SITE.aboutPhoto || SITE.photo;
    if (aboutPhoto) $("#portrait").innerHTML = `<img src="${esc(aboutPhoto)}" alt="Portrait of ${esc(SITE.name)}">`;
    else $("#portrait").remove();
    $("#glance").innerHTML = ABOUT.glance.map((g) => `<li>${esc(g)}</li>`).join("");

    const cv = SITE.cv
      ? `<a class="media-card" href="${esc(SITE.cv)}" ${NEW_TAB}>`
      : `<div class="media-card is-empty">`;
    const cvEnd = SITE.cv ? "</a>" : "</div>";
    const vid = SITE.introVideo
      ? `<a class="media-card video" href="${esc(SITE.introVideo)}" ${NEW_TAB}>`
      : `<div class="media-card video is-empty">`;
    const vidEnd = SITE.introVideo ? "</a>" : "</div>";
    $("#media-links").innerHTML = `
      ${cv}
        <span class="big-ico">${ICONS.file}</span>
        <div><h3>My CV</h3><p>My experience, skills, certifications and education in one document.</p></div>
        <span class="go">${SITE.cv ? `Open CV in a new tab ${ICONS.external}` : "CV link coming soon"}</span>
      ${cvEnd}
      ${vid}
        ${ytId(SITE.introVideo) ? `<img class="media-thumb" src="https://i.ytimg.com/vi/${ytId(SITE.introVideo)}/hqdefault.jpg" alt="" data-fb="ytthumb">` : `<span class="big-ico">${ICONS.youtube}</span>`}
        <div><h3>Meet me in 5 minutes</h3><p>A short video where I talk about who I am, how I work with data and where I'm heading.</p></div>
        <span class="go">${SITE.introVideo ? `Watch on YouTube ${ICONS.external}` : "Video link coming soon"}</span>
      ${vidEnd}`;

    const extra = [];
    if (ABOUT.books.length) extra.push(`<div><h2 style="margin-bottom:1rem">Books I return to</h2><ul class="plain-list">${ABOUT.books.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`);
    if (ABOUT.movies.length) extra.push(`<div><h2 style="margin-bottom:1rem">Films I love</h2><ul class="plain-list">${ABOUT.movies.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`);
    const host = $("#beyond");
    if (extra.length) host.innerHTML = `<div class="wrap" style="display:grid;gap:3rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))">${extra.join("")}</div>`;
    else host.remove();
  };

  function eduLogo(e, big) {
    if (!e.logo) return `<span class="edu-icon">${ICONS.grad}</span>`;
    const logo = `<span class="edu-logo${big ? " big" : ""}"><img src="${esc(e.logo)}" alt="${esc(e.school)} logo"></span>`;
    return big ? `<div class="edu-side"><span class="edu-hat" aria-hidden="true">${ICONS.grad}</span>${logo}</div>` : logo;
  }

  pages.education = function () {
    const [lead, ...rest] = EDUCATION;
    $("#edu").innerHTML = `
      <article class="edu-lead">
        ${eduLogo(lead, true)}
        <div>
          <h2>${esc(lead.degree)}</h2>
          <p class="edu-school">${esc(lead.school)}</p>
          <div class="edu-meta">
            ${lead.years ? `<span class="pill">${esc(lead.years)}</span>` : ""}
            ${lead.result ? `<span class="pill pill-mark">${esc(lead.result)}</span>` : ""}
          </div>
          ${lead.note ? `<p style="margin:0">${esc(lead.note)}</p>${hasResearch() ? `<p style="margin:.6rem 0 0"><a href="research.html">Read about my research</a></p>` : ""}` : ""}
        </div>
      </article>
      ${rest.length ? `<div class="edu-grid">${rest.map((e) => `
        <article class="edu-card">
          ${eduLogo(e, false)}
          <div>
            <h3>${esc(e.degree)}</h3>
            <p>${esc(e.school)}</p>
            <div class="edu-meta" style="margin:0">
              ${e.years ? `<span class="pill">${esc(e.years)}</span>` : ""}
              ${e.result ? `<span class="pill pill-mark">${esc(e.result)}</span>` : ""}
            </div>
          </div>
        </article>`).join("")}</div>` : ""}`;
  };

  function companyLogo(e) {
    if (!e.logo || !e.logo.light) {
      const initials = String(e.org).split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
      return `<span class="co-logo co-initials" aria-hidden="true">${esc(initials)}</span>`;
    }
    const dark = e.logo.dark;
    return `<span class="co-logo">
      <img class="logo-light${dark ? " has-dark" : ""}" src="${esc(e.logo.light)}" alt="${esc(e.org)} logo">
      ${dark ? `<img class="logo-dark" src="${esc(dark)}" alt="">` : ""}
    </span>`;
  }

  function miniChart(c) {
    const max = Math.max(...c.bars.map((b) => b.value));
    const summary = c.bars.map((b) => `${b.label}: ${b.display}`).join(", ");
    return `
      <figure class="mini-chart">
        <figcaption>${esc(c.title)}</figcaption>
        <div class="mc-bars" role="img" aria-label="${esc(c.title)}. ${esc(summary)}">
          ${c.bars.map((b, i) => `
            <div class="mc-col${i === c.bars.length - 1 ? " last" : ""}">
              <span class="mc-track"><span class="mc-bar" style="height:${Math.max(6, (b.value / max) * 100)}%"><span class="mc-val">${esc(b.display)}</span></span></span>
              <span class="mc-label">${esc(b.label)}</span>
            </div>`).join("")}
        </div>
      </figure>`;
  }
  function jobPoint(x) {
    if (typeof x === "string") return `<li>${esc(x)}</li>`;
    const text = `${x.title ? `<b>${esc(x.title)}.</b> ` : ""}${esc(x.text)}`;
    if (!x.chart) return `<li>${text}</li>`;
    return `<li><div class="pt-with-chart"><div>${text}</div>${miniChart(x.chart)}</div></li>`;
  }

  pages.experience = function () {
    $("#timeline").innerHTML = EXPERIENCE.map((e) => `
      <li class="job${e.end === "Present" ? " current" : ""}">
        <div class="job-date">${esc(e.start)} – ${esc(e.end)}${e.type ? `<span class="job-type">${esc(e.type)}</span>` : ""}</div>
        <div>
          <div class="job-head">
            ${companyLogo(e)}
            <div>
              <h3>${esc(e.role)}${e.end === "Present" ? '<span class="now-tag">Current</span>' : ""}</h3>
              <p class="job-org">${esc(e.org)}, ${esc(e.place)}</p>${e.orgNote ? `<p class="job-parent">${esc(e.orgNote)}</p>` : ""}
            </div>
          </div>
          ${e.intro ? `<p class="job-intro">${esc(e.intro)}</p>` : ""}
          ${e.points && e.points.length ? `<ul class="job-points">${e.points.map(jobPoint).join("")}</ul>` : ""}
          ${e.skills && e.skills.length ? `<ul class="mini-tags" aria-label="Skills used">${e.skills.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        </div>
      </li>`).join("");
    $("#skills").innerHTML = `
      <ul class="tag-list" aria-label="Main tools">${SKILLS.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="skill-groups">${(SKILLS.groups || []).map((g) => `
        <div class="skill-group">
          <h3>${esc(g.name)}</h3>
          <ul class="plain-list">${g.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </div>`).join("")}</div>`;
  };

  pages.certifications = function () {
    $("#cert-grid").innerHTML = CERTIFICATES.map(certCard).join("");
  };

  function certDetailHTML(c, inModal) {
    const H = inModal ? "h2" : "h1";
    const rows = [
      ["Issued by", c.issuer],
      ["Offered through", c.offeredThrough],
      ["Instructor", c.instructor],
      ["Programme", c.period],
      ["Length", c.length],
      ["Issued", c.date],
      ["Expires", c.expires],
      ["Role", c.role],
      ["Duration", c.duration],
      ["Practice hours", c.practiceHours],
      ["Projects", c.projects],
      ["Credential ID", c.credentialId],
      ["Certification number", c.certNumber],
      ["Registration number", c.regNumber],
    ].filter((r) => r[1]);
    const about = [].concat(c.description || []);
    const image = c.image
      ? `<img src="${esc(c.image)}" alt="${esc(c.title)} ${esc(c.kind || "certificate")} issued to ${esc(SITE.name)}" data-zoom data-fb="cert:${esc(c.slug)}">`
      : certCoverHTML(c);
    return `
      <div class="cert-top">
        <div>
          <span class="badge">${ICONS.award}${esc(c.issuer)} ${esc(c.kind || "certificate")}</span>
          <${H} class="cert-title">${esc(c.title)}</${H}>
          ${about.map((t, k) => `<p${k ? "" : ' class="cert-lead"'}>${esc(t)}</p>`).join("")}
          ${c.skills && c.skills.length ? `<h3 class="cert-sub">What it covers</h3><ul class="tag-list">${c.skills.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${c.verifyUrl ? `<p class="cert-verify"><a class="btn btn-primary" href="${esc(c.verifyUrl)}" ${NEW_TAB}>${esc(c.verifyLabel || "Verify this certificate")} ${ICONS.external}</a></p>` : ""}
        </div>
        <div class="cert-aside">
          <div class="cert-image">${image}</div>
          ${c.image ? `<p class="embed-note">Select the image to see it larger.</p>` : ""}
          <dl class="facts-list">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
        </div>
      </div>`;
  }

  pages.certificate = function () {
    const slug = new URLSearchParams(location.search).get("c");
    const i = CERTIFICATES.findIndex((c) => c.slug === slug);
    const main = $("#main");
    if (i < 0) {
      main.innerHTML = `<section class="section"><div class="wrap measure"><h1>Certificate not found</h1><p style="margin-top:1rem">This link doesn't match any certificate. <a href="certifications.html">See all certifications</a>.</p></div></section>`;
      return;
    }
    const c = CERTIFICATES[i];
    document.title = `${c.title} – ${SITE.name}`;
    const prev = CERTIFICATES[(i - 1 + CERTIFICATES.length) % CERTIFICATES.length];
    const next = CERTIFICATES[(i + 1) % CERTIFICATES.length];
    main.innerHTML = `
      <section class="section">
        <div class="wrap">
          <p class="crumbs"><a href="certifications.html">All certifications</a></p>
          ${certDetailHTML(c, false)}
        </div>
      </section>
      <section class="section">
        <div class="wrap pager">
          <a href="certificate.html?c=${encodeURIComponent(prev.slug)}"><small>Previous certificate</small><strong>${esc(prev.title)}</strong></a>
          <a class="next" href="certificate.html?c=${encodeURIComponent(next.slug)}"><small>Next certificate</small><strong>${esc(next.title)}</strong></a>
        </div>
      </section>`;
  };

  pages.projects = function () {
    const params = new URLSearchParams(location.search);
    const tools = toolCounts();
    let active = params.get("tool");
    if (!tools.some(([t]) => t === active)) active = "All";
    const filterHost = $("#filters");
    const grid = $("#project-grid");
    const status = $("#filter-status");
    filterHost.innerHTML = [["All", PROJECTS.length], ...tools]
      .map(([t, n]) => `<button class="chip" type="button" data-tool="${esc(t)}" aria-pressed="${t === active}">${esc(t)}<span class="count">${n}</span></button>`)
      .join("");
    function draw() {
      const list = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.tool === active);
      grid.innerHTML = list.map(projectCard).join("");
      status.textContent = `Showing ${list.length} ${active === "All" ? "" : active + " "}project${list.length === 1 ? "" : "s"}`;
    }
    filterHost.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      active = b.dataset.tool;
      $$(".chip", filterHost).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      try {
        const url = new URL(location.href);
        if (active === "All") url.searchParams.delete("tool"); else url.searchParams.set("tool", active);
        history.replaceState(null, "", url);
      } catch (err) {}
      draw();
    });
    draw();
  };

  pages.project = function () {
    const slug = new URLSearchParams(location.search).get("p");
    const i = PROJECTS.findIndex((p) => p.slug === slug);
    const main = $("#main");
    if (i < 0) {
      main.innerHTML = `<section class="section"><div class="wrap measure"><h1>Project not found</h1><p style="margin-top:1rem">This link doesn't match any project. <a href="projects.html">See all projects</a>.</p></div></section>`;
      return;
    }
    const p = PROJECTS[i];
    document.title = `${p.title} – ${SITE.name}`;
    const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    main.innerHTML = `
      <div class="wrap project-page">
        <p class="crumbs"><a href="projects.html">All projects</a></p>
        ${projectDetailHTML(p, false)}
        <nav class="pager pd-block" aria-label="More projects">
          <a href="project.html?p=${encodeURIComponent(prev.slug)}"><small>Previous project</small><strong>${esc(prev.title)}</strong></a>
          <a class="next" href="project.html?p=${encodeURIComponent(next.slug)}"><small>Next project</small><strong>${esc(next.title)}</strong></a>
        </nav>
      </div>`;
    wireProjectDetail(main);
  };

  function driveId(url) {
    const m = /\/d\/([\w-]{10,})/.exec(url || "") || /[?&]id=([\w-]{10,})/.exec(url || "");
    return m ? m[1] : "";
  }
  function requestMail(title) {
    const subject = `Full-text request: ${title}`;
    const body = `Hello Noor,\n\nI would like to request the full text of your paper "${title}".\n\nName:\nAffiliation:\nPurpose:\n\nThank you.`;
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  function paperActions(x) {
    const btns = [];
    if (x.publisherUrl) btns.push(`<a class="btn btn-secondary btn-sm" href="${esc(x.publisherUrl)}" ${NEW_TAB}>${ICONS.external}View on publisher</a>`);
    if (x.readUrl) btns.push(`<button class="btn btn-primary btn-sm" type="button" data-read="${esc(x.readUrl)}" data-title="${esc(x.title)}">${ICONS.read}Read online</button>`);
    if (SITE.email) btns.push(`<a class="btn btn-secondary btn-sm" href="${esc(requestMail(x.title))}">${ICONS.mail}Request full text</a>`);
    return btns.length ? `<div class="pub-actions">${btns.join("")}</div>` : "";
  }
  function citeHTML(c) {
    return esc(c).replace(/N\. A\. Sarker/g, "<strong>N. A. Sarker</strong>");
  }

  function setupReader() {
    const box = document.createElement("div");
    box.className = "reader";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML = `<div class="reader-box">
        <div class="reader-bar"><strong class="reader-title"></strong>
          <a class="reader-open" ${NEW_TAB}>Open in a new tab</a>
          <button class="reader-close" type="button" aria-label="Close reader">×</button></div>
        <div class="reader-frame"></div>
        <p class="reader-note">Read-only preview. For a copy, use Request full text.</p>
      </div>`;
    document.body.appendChild(box);
    let last = null;
    const close = () => { box.classList.remove("open"); $(".reader-frame", box).innerHTML = ""; document.body.style.overflow = ""; if (last) last.focus(); };
    $(".reader-close", box).addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("open")) close(); });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-read]");
      if (!b) return;
      const id = driveId(b.dataset.read);
      if (!id) { window.open(b.dataset.read, "_blank", "noopener"); return; }
      last = b;
      $(".reader-title", box).textContent = b.dataset.title;
      box.setAttribute("aria-label", b.dataset.title);
      $(".reader-open", box).href = b.dataset.read;
      $(".reader-frame", box).innerHTML = `<iframe src="https://drive.google.com/file/d/${encodeURIComponent(id)}/preview" title="${esc(b.dataset.title)}" allow="autoplay"></iframe>`;
      box.classList.add("open");
      document.body.style.overflow = "hidden";
      $(".reader-close", box).focus();
    });
  }

  pages.research = function () {
    $("#pubs").innerHTML = PUBLICATIONS.length
      ? `<ol class="pub-list">${PUBLICATIONS.map((x) => `
          <li class="pub"><div>
            <h3 class="pub-title">${esc(x.title)}</h3>
            <div class="pub-meta">
              <span class="pill">${esc(x.venue)}</span>
              ${x.publisher ? `<span class="pill">${esc(x.publisher)}</span>` : ""}
              ${x.year ? `<span class="pill">${esc(x.year)}</span>` : ""}
              ${x.openAccess ? `<span class="pill pill-oa">Open access</span>` : ""}
            </div>
            ${x.citation ? `<div class="cite-box">
              <div class="cite-head"><span>Citation (IEEE style)</span><button class="copy-btn" type="button" data-copy="${esc(x.citation)}">Copy</button></div>
              <p class="cite">${citeHTML(x.citation)}</p>
            </div>` : ""}
            ${paperActions(x)}
          </div></li>`).join("")}</ol>`
      : `<div class="empty"><p style="margin:0">Publications will be listed here soon.</p></div>`;
    const profiles = [
      SITE.links.scholar && { type: "scholar", label: "Google Scholar profile", url: SITE.links.scholar },
      SITE.links.researchgate && { type: "researchgate", label: "ResearchGate profile", url: SITE.links.researchgate },
      SITE.links.webofscience && { type: "webofscience", label: "Web of Science profile", sub: "Publications and peer reviews", url: SITE.links.webofscience },
    ].filter(Boolean);
    $("#profiles").innerHTML = profiles.length
      ? `<div class="link-pills" style="margin-top:2rem">${profiles.map((l) => `<a class="link-pill" href="${esc(l.url)}" ${NEW_TAB}><span class="ico ico-${l.type}">${ICONS[l.type]}</span><span>${esc(l.label)}${l.sub ? `<small class="pill-sub">${esc(l.sub)}</small>` : ""}</span></a>`).join("")}</div>`
      : "";
    if (THESIS && THESIS.title) {
      $("#thesis").innerHTML = `
        <article class="thesis-card">
          <div class="pub-meta" style="margin:0 0 .9rem"><span class="badge">BSc thesis</span>${THESIS.year ? `<span class="pill">${esc(THESIS.year)}</span>` : ""}</div>
          <h3>${esc(THESIS.title)}</h3>
          <p class="meta-line">${[THESIS.supervisor && "Supervisor: " + THESIS.supervisor, THESIS.department].filter(Boolean).map(esc).join("<br>")}</p>
          ${THESIS.points && THESIS.points.length ? `<h4 class="thesis-sub">What I did</h4><ul class="thesis-points">${THESIS.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${paperActions({ title: THESIS.title, readUrl: THESIS.readUrl })}
        </article>`;
    } else $("#thesis").closest("section").remove();
    if (SITE.email) $("#request-note").innerHTML = `Want a copy of a paper? Use <b>Request full text</b>, or email me at <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.`;
    else $("#request-note").remove();
    $("main").addEventListener("click", async (e) => {
      const b = e.target.closest(".copy-btn");
      if (!b) return;
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; }
      catch (err) { b.textContent = "Select the text to copy"; }
      setTimeout(() => (b.textContent = "Copy"), 2500);
    });
  };

  pages.contact = function () {
    const l = SITE.links;
    const items = [
      SITE.email && { icon: "mail", title: "Email", detail: SITE.email, url: "mailto:" + SITE.email, copy: SITE.email },
      SITE.phone && (SITE.whatsapp
        ? { icon: "whatsapp", title: "WhatsApp", detail: SITE.phone, url: "https://wa.me/" + SITE.phone.replace(/\D/g, ""), ext: true, copy: SITE.phone,
            extra: `<a class="mini-link" href="https://wa.me/${SITE.phone.replace(/\D/g, "")}" ${NEW_TAB}>Chat on WhatsApp</a>` }
        : { icon: "phone", title: "Phone", detail: SITE.phone, url: "tel:" + SITE.phone.replace(/[^\d+]/g, ""), copy: SITE.phone }),
      l.linkedin && { icon: "linkedin", title: "LinkedIn", detail: "The fastest way to reach me", url: l.linkedin, ext: true },
      l.github && { icon: "github", title: "GitHub", detail: l.github.replace(/^https?:\/\//, ""), url: l.github, ext: true },
      l.scholar && { icon: "scholar", title: "Google Scholar", detail: "Research publications", url: l.scholar, ext: true },
    ].filter(Boolean);
    $("#channels").innerHTML = items.map((c) => `
      <div class="channel">
        <span class="ico ico-${c.icon}">${ICONS[c.icon]}</span>
        <span>
          <strong><a href="${esc(c.url)}" ${c.ext ? NEW_TAB : ""} style="color:inherit">${esc(c.title)}</a></strong>
          <span>${esc(c.detail)}</span>
          <span class="channel-actions">${c.extra || ""}${c.copy ? `<button class="copy-btn" type="button" data-copy="${esc(c.copy)}">Copy</button>` : ""}</span>
        </span>
      </div>`).join("");
    $("#channels").addEventListener("click", async (e) => {
      const b = e.target.closest(".copy-btn");
      if (!b) return;
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; }
      catch (err) { b.textContent = "Select the text above to copy"; }
      setTimeout(() => (b.textContent = "Copy"), 2500);
    });
  };

  pages.notes = function () {
    $("#notes").innerHTML = NOTES.length
      ? `<ol class="pub-list">${NOTES.map((n) => `<li class="pub"><div><div class="pub-title"><a href="${esc(n.url)}">${esc(n.title)}</a></div><div class="muted">${esc(n.date)}${n.summary ? ", " + esc(n.summary) : ""}</div></div></li>`).join("")}</ol>`
      : `<div class="empty"><p style="margin:0">No notes yet. The first ones are on the way.</p></div>`;
  };

  /* ---------- Boot ---------- */
  renderHeader();
  renderFooter();
  setupLightbox();
  setupReader();
  if (pages[page]) pages[page]();
  const hashSlug = decodeURIComponent((location.hash || "").slice(1));
  const modalKind = page === "certifications" ? "cert" : (page === "projects" || page === "home") ? "project" : "";
  if (hashSlug && modalKind) openItem(modalKind, hashSlug);
  addEventListener("hashchange", () => {
    if (!modalKind) return;
    const slug = decodeURIComponent(location.hash.slice(1));
    const list = modalKind === "cert" ? CERTIFICATES : PROJECTS;
    if (slug && list.some((p) => p.slug === slug)) openItem(modalKind, slug);
    else if (!slug && modal && modal.classList.contains("open")) closeProject();
  });
})();
