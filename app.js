/*!
 * Victor Adeshile portfolio (https://davik4life.github.io)
 * Copyright (c) 2026 Victor Adeshile. All rights reserved.
 * Not open source. No license is granted to copy, modify or reuse this code. See LICENSE.
 */
/* Renders the portfolio from window.PORTFOLIO (data.js).
   You should not need to edit this file to change content. */
(() => {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const NOW = new Date().getFullYear();
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const statusText = { live: "Live", archived: "Archived", "in-progress": "In progress" };
  const hueOf = (p) => (typeof p.hue === "number" ? p.hue : [...p.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7));

  const projects = [...D.projects].sort((a, b) => b.year - a.year);
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  D.links = D.links.filter((l) => l.url && l.url !== "#");
  const resume = D.links.find((l) => /resume|cv/i.test(l.label));
  const socials = D.links.filter((l) => l !== resume);

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  $("#themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
  });

  /* ---------- Toast ---------- */
  const toast = $("#toast");
  let toastTimer;
  const notify = (msg) => {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  };
  const copy = async (text, msg) => {
    try { await navigator.clipboard.writeText(text); notify(msg); }
    catch (_) { prompt("Copy this:", text); }
  };

  /* ---------- Header & hero ---------- */
  $("#brandName").textContent = D.name;
  $("#heroName").textContent = D.name;
  $("#heroRole").textContent = D.role;
  $("#heroIntro").textContent = D.intro;
  if (D.photo) {
    const img = $("#portraitImg");
    img.src = D.photo;
    img.alt = `Portrait of ${D.name}`;
  } else {
    $("#portrait").remove();
    $(".hero-visual").classList.add("no-photo");
  }
  if (resume) $("#navResume").href = resume.url; else $("#navResume").remove();
  $("#heroLinks").innerHTML = socials.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("");

  const pill = $("#statusPill");
  const city = (D.location || "").split(",")[0];
  const renderPill = () => {
    let time = "";
    try { time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: D.timezone }).format(new Date()); } catch (_) {}
    pill.innerHTML = `<span class="dot${D.available ? "" : " busy"}"></span>${D.available ? "Available for work" : "Not taking new work"}<span class="sep"></span>${esc(city)}${time ? ` · ${time}` : ""}`;
  };
  renderPill(); setInterval(renderPill, 30000);

  /* ---------- Code editor card ---------- */
  const firstName = D.name.split(/\s+/)[0].toLowerCase();
  $("#editorFile").textContent = `${firstName}.ts`;
  const categories = [...new Set(projects.map((p) => p.category))];
  const topStack = [...new Set((D.skills || []).flatMap((g) => g.items.map((i) => i.replace(/\s*\(.*\)/, ""))))].slice(0, 3);
  const current = projects.find((p) => p.status === "in-progress");
  const shipped = projects.filter((p) => p.status !== "in-progress").length;
  const S = (v) => `<span class="tk-s">"${esc(v)}"</span>`;
  const K = (k) => `<span class="tk-k">${k}</span><span class="tk-p">:</span> `;
  const arr = (a) => `<span class="tk-p">[</span>${a.map(S).join('<span class="tk-p">, </span>')}<span class="tk-p">]</span>`;
  const lines = [
    `<span class="tk-c">// ${esc(D.role.toLowerCase())}, ${esc(D.location)}</span>`,
    `<span class="tk-w">const</span> ${firstName} <span class="tk-p">=</span> <span class="tk-p">{</span>`,
    `  ${K("name")}${S(D.name)}<span class="tk-p">,</span>`,
    `  ${K("role")}${S(D.role)}<span class="tk-p">,</span>`,
    `  ${K("focus")}${arr(categories.slice(0, 3))}<span class="tk-p">,</span>`,
    `  ${K("stack")}${arr(topStack)}<span class="tk-p">,</span>`,
    `  ${K("shipped")}<span class="tk-n">${shipped}</span><span class="tk-p">,</span>`,
    (D.education || [])[0] ? `  ${K("studying")}${S(D.education[0].title.replace(/^B\.S\. in /, "BSc ") + ", " + D.education[0].org.replace(/Brigham Young University-Idaho/, "BYU-Idaho"))}<span class="tk-p">,</span>` : null,
    current ? `  ${K("currently")}${S(`Building ${current.title}`)}<span class="tk-p">,</span>` : null,
    `  ${K("available")}<span class="tk-w">${D.available ? "true" : "false"}</span><span class="tk-p">,</span>`,
    `<span class="tk-p">};</span>`,
    ``,
    `<span class="tk-w">export default</span> ${firstName}<span class="tk-p">;</span><span class="cursor"></span>`,
  ].filter((l) => l !== null);
  $("#editorCode").innerHTML = lines.map((l) => `<span class="ln">${l}</span>`).join("");

  /* ---------- Stats ---------- */
  const expYears = (D.experience || []).flatMap((x) => (x.when.match(/\d{4}/g) || []).map(Number));
  const since = Math.min(...expYears, ...projects.map((p) => p.year));
  const stats = [
    ["Years building", NOW - since, "+"],
    ["Projects shipped", shipped, ""],
    projects.some((p) => /open/i.test(p.category))
      ? ["Open-source projects", projects.filter((p) => /open/i.test(p.category)).length, ""]
      : ["Companies worked with", (D.experience || []).length, ""],
    ["Technologies used", new Set([...projects.flatMap((p) => p.stack || []), ...(D.skills || []).flatMap((g) => g.items)]).size, "+"],
  ];
  $("#stats").innerHTML = stats.map(([label, n, suf]) => `<div><dt>${label}</dt><dd data-n="${n}" data-suf="${suf}">${n}${suf}</dd></div>`).join("");

  /* ---------- Projects ---------- */
  const previewHTML = (p) => `<div class="preview"><div class="gen" style="--h:${hueOf(p)}">
        <div class="mock"><span class="mock-label">${esc(p.id)}</span>
          <div class="mock-line hl"></div><div class="mock-line" style="width:72%"></div><div class="mock-line" style="width:55%"></div>
          <div class="mock-row"><span></span><span></span><span></span></div>
        </div></div>${p.image ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" decoding="async" onerror="this.remove()" />` : ""}</div>`;

  $("#projects").innerHTML = projects.map((p) => `
    <button class="card reveal${p.featured ? " featured" : ""}" type="button" data-id="${esc(p.id)}" data-cat="${esc(p.category)}">
      ${previewHTML(p)}
      <div class="card-body">
        <div class="card-meta"><span>${esc(p.category)} · ${esc(p.period || p.year)}</span><span class="status ${esc(p.status)}">${esc(statusText[p.status] || p.status)}</span></div>
        <h3>${esc(p.title)}<span class="arrow" aria-hidden="true">↗</span></h3>
        <p>${esc(p.summary)}</p>
        <ul class="chips">${(p.stack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
    </button>`).join("");

  const grid = $("#projects");
  grid.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openDetail(c.dataset.id); });
  grid.addEventListener("pointermove", (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  // Filters
  const filters = $("#filters");
  const tabs = [["All", projects.length], ...categories.map((c) => [c, projects.filter((p) => p.category === c).length])];
  filters.innerHTML = tabs.map(([c, n], i) => `<button class="tab" type="button" role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}<span class="count">${n}</span></button>`).join("");
  filters.addEventListener("click", (e) => {
    const t = e.target.closest(".tab"); if (!t) return;
    $$(".tab", filters).forEach((x) => x.setAttribute("aria-selected", String(x === t)));
    const cat = t.dataset.cat;
    $("#workTitle").textContent = cat === "All" ? "Projects" : `${cat} projects`;
    $$(".card", grid).forEach((c) => {
      c.hidden = cat !== "All" && c.dataset.cat !== cat;
      if (cat !== "All") c.classList.remove("featured");
      else if (byId[c.dataset.id].featured) c.classList.add("featured");
    });
  });

  /* ---------- Experience & education ---------- */
  const timelineHTML = (list) => (list || []).map((x) => `
    <li class="reveal">
      <span class="t-when">${esc(x.when)}</span>
      <div>
        <h3 class="t-title">${esc(x.title)} <span class="muted">at</span> <span class="t-org">${esc(x.org)}</span></h3>
        ${x.place ? `<div class="t-place">${esc(x.place)}</div>` : ""}
        ${x.note ? `<p class="t-note">${esc(x.note)}</p>` : ""}
        ${(x.points || []).length ? `<ul class="t-points">${x.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
      </div>
      ${/now|present/i.test(x.when) ? `<span class="t-now">Current</span>` : /expected/i.test(x.when) ? `<span class="t-now">In progress</span>` : "<span></span>"}
    </li>`).join("");
  $("#timeline").innerHTML = timelineHTML(D.experience);
  if ((D.education || []).length) $("#eduList").innerHTML = timelineHTML(D.education);
  else { $("#education").remove(); $('.nav-links a[href="#education"]').remove(); }

  /* ---------- Certificates & badges ---------- */
  const creds = D.credentials || [];
  if (creds.length) {
    const nCert = creds.filter((c) => c.type === "certificate").length, nBadge = creds.length - nCert;
    const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
    $("#credCount").textContent = [nCert && plural(nCert, "certificate"), nBadge && plural(nBadge, "badge")].filter(Boolean).join(" · ");
    $("#credGrid").innerHTML = creds.map((c) => {
      const isCert = c.type === "certificate";
      const dates = [c.issued && `Issued ${c.issued}`, c.expires && `Valid to ${c.expires}`].filter(Boolean).join(" · ");
      const media = `<img src="${esc(c.image)}" alt="${esc(c.title)} ${isCert ? "certificate" : "badge"} from ${esc(c.issuer)}" loading="lazy" decoding="async" />`;
      return `
      <article class="cred reveal ${isCert ? "cred-cert" : "cred-badge"}">
        ${c.file ? `<a class="cred-media" href="${esc(c.file)}" target="_blank" rel="noopener" aria-label="Open ${esc(c.title)} in a new tab">${media}</a>` : `<div class="cred-media">${media}</div>`}
        <div class="cred-body">
          <span class="cred-type">${isCert ? "Certificate" : "Badge"}</span>
          <h3>${esc(c.title)}</h3>
          <p class="cred-issuer">${esc(c.issuer)}</p>
          ${dates ? `<p class="cred-dates">${esc(dates)}</p>` : ""}
          ${c.id ? `<p class="cred-id" title="Credential ID">ID ${esc(c.id)}</p>` : ""}
          ${c.verify || c.file ? `<div class="cred-actions">
            ${c.verify ? `<a class="btn btn-sm" href="${esc(c.verify)}" target="_blank" rel="noopener">Verify ↗</a>` : ""}
            ${c.file ? `<a class="btn btn-sm" href="${esc(c.file)}" target="_blank" rel="noopener">${isCert ? "View PDF" : "Full size"} ↗</a>` : ""}
          </div>` : ""}
        </div>
      </article>`;
    }).join("");
  } else { $("#credentials").remove(); $('.nav-links a[href="#credentials"]').remove(); }

  /* ---------- Skills ---------- */
  $("#skillsGrid").innerHTML = (D.skills || []).map((g) => `
    <div class="skill-group reveal">
      <h3>${esc(g.group)}</h3>
      <ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>`).join("");

  /* ---------- Contact ---------- */
  $("#email").textContent = D.email;
  $("#email").href = `mailto:${D.email}`;
  $("#copyEmail").addEventListener("click", () => copy(D.email, "Email copied"));
  $("#contactLinks").innerHTML = D.links.map((l) => `<li><a class="btn btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`).join("");
  $("#footCopy").textContent = `© ${NOW} ${D.name}. All rights reserved.`;
  $(".contact-card").classList.add("reveal");
  $("#stats").classList.add("reveal");

  /* ---------- Reveal + count-up ---------- */
  const countUp = (el) => {
    const n = +el.dataset.n, suf = el.dataset.suf || "";
    if (REDUCED || !n) return;
    const t0 = performance.now(), dur = 900;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(n * e) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.id === "stats") $$("dd", e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 60}ms`; io.observe(el); });

  /* ---------- Nav state ---------- */
  const nav = $(".nav");
  const navLinks = $$(".nav-links a");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 8);
    let cur = null;
    for (const a of navLinks) {
      const sec = $(a.getAttribute("href"));
      if (sec && sec.getBoundingClientRect().top < innerHeight * 0.4) cur = a;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a === cur));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Project detail ---------- */
  const dlg = $("#detail");
  function openDetail(id) {
    const p = byId[id]; if (!p) return;
    const links = p.links || {};
    dlg.innerHTML = `
      <button class="icon-btn detail-close" type="button" aria-label="Close">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      ${previewHTML(p)}
      <div class="detail-body">
        <div class="detail-meta"><span>${esc(p.category)}</span><span>${esc(p.period || p.year)}</span><span class="status ${esc(p.status)}">${esc(statusText[p.status] || p.status)}</span></div>
        <h2 id="detailTitle">${esc(p.title)}</h2>
        <p class="lead">${esc(p.summary)}</p>
        <p class="desc">${esc(p.description)}</p>
        <dl class="facts">
          ${p.role ? `<div><dt>Role</dt><dd>${esc(p.role)}</dd></div>` : ""}
          <div><dt>Year</dt><dd>${esc(p.period || p.year)}</dd></div>
          <div><dt>Status</dt><dd>${esc(statusText[p.status] || p.status)}</dd></div>
        </dl>
        ${(p.highlights || []).length ? `<h3>Highlights</h3><ul class="hl">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
        ${(p.stack || []).length ? `<h3>Built with</h3><ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
        <div class="detail-actions">
          ${links.live ? `<a class="btn btn-primary" href="${esc(links.live)}" target="_blank" rel="noopener">View live ↗</a>` : ""}
          ${links.code ? `<a class="btn" href="${esc(links.code)}" target="_blank" rel="noopener">Source code ↗</a>` : ""}
          <span class="spacer"></span>
          <button class="btn btn-sm share" type="button">Copy link</button>
        </div>
      </div>`;
    $(".detail-close", dlg).addEventListener("click", () => dlg.close());
    $(".share", dlg).addEventListener("click", () => copy(`${location.origin}${location.pathname}#project/${p.id}`, "Link copied"));
    history.replaceState(null, "", `#project/${p.id}`);
    if (!dlg.open) { dlg.showModal(); dlg.focus(); }
    dlg.scrollTop = 0;
  }
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));
  const fromHash = () => { const m = location.hash.match(/^#project\/(.+)$/); if (m) openDetail(decodeURIComponent(m[1])); };
  addEventListener("hashchange", fromHash);
  fromHash();
  /* ---------- Show the page once content and fonts are ready ---------- */
  const show = () => root.classList.remove("loading");
  if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(show);
  else show();
})();
