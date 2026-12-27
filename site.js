/* Renders the home page and the project pages from data.js and each project-data.js. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LABEL = { projects: "Projects", skills: "Skills", certifications: "Certifications", education: "Education", contact: "Contact" };
  const list = PROJECT_ORDER.map((id) => window.PROJECT_DATA[id]).filter(Boolean);
  const mail = CONTACTS.find((c) => c.url.startsWith("mailto:")), phone = CONTACTS.find((c) => c.url.startsWith("tel:")), others = CONTACTS.filter((c) => c !== mail && c !== phone);
  const cv = window.RESUME && RESUME.show ? RESUME : null;
  const ext = 'target="_blank" rel="noopener"';
  const arrow = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 9H3M8 4 3 9l5 5"/></svg>';
  const svg = (d, w = 20) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = { pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 7 8.500 6 8.500-6"/>', phone: '<path d="M6 3.500h3l1.800 4.500-2.200 1.600a12 12 0 0 0 5.800 5.800l1.600-2.200 4.500 1.800v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4 5.700a2 2 0 0 1 2-2.200z"/>', file: '<path d="M6 3h8l4.500 4.500V21H6z"/><path d="M14 3v5h4.500M9 13h6M9 17h6"/>', link: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700L12 7"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700L12 17"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>', moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>' };
  const nav = (base) => SECTIONS.map((k) => `<a href="${base}#${k}">${LABEL[k]}</a>`).join("");
  const bar = (base) => `<header class="bar"><a class="who" href="${base || "#top"}" aria-label="${PROFILE.name}, home">${PROFILE.initials}</a><nav id="barnav" aria-label="Sections">${nav(base)}</nav><button class="theme" aria-label="Switch between light and dark"><span class="sun">${svg(ICON.sun)}</span><span class="moon">${svg(ICON.moon)}</span></button><button class="menu" aria-expanded="false" aria-controls="barnav">Menu</button></header>`;
  const acts = `<div class="acts"><a class="btn alt" href="${mail.url}">Email me</a>${cv ? `<a class="btn alt" href="${cv.url}" data-cv aria-haspopup="dialog" ${ext}>Résumé</a>` : ""}${others.map((c) => `<a class="btn alt" href="${c.url}" ${ext}>${c.label}</a>`).join("")}</div>`;
  const tags = (t) => `<ul class="tags">${t.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const row = (p) => `<a class="card proj" href="project.html?id=${p.id}"><img src="${p.image}" alt="" width="800" height="560"><div><h3>${p.title}</h3><p class="date">${p.date || ""}</p>${tags(p.tech)}</div></a>`;
  const foot = `<footer>&copy; ${new Date().getFullYear()} ${PROFILE.name}</footer>`;
  const short = (n) => n.replace(/\([^)]*\)/, (m) => `<span class="nb">${m}</span>`);

  const SECTION = {
    projects: () => `<div class="projs">${list.map(row).join("")}</div>`,
    skills: () => `<div class="skills">${SKILLS.map((s) => `<div class="card"><h3>${s.category}</h3><ul>${s.items.map((i) => `<li>${i}</li>`).join("")}</ul></div>`).join("")}</div>`,
    certifications: () => `<div class="certs">${CERTIFICATIONS.map((c, i) => `<button class="card cert" data-cert="${i}" aria-haspopup="dialog"><img class="pv" src="${c.preview}" alt="" width="1200" height="848" loading="lazy"><span class="t">${short(c.name)}</span><span class="m"><img src="${c.logo}" alt="" width="32" height="32"><span>${c.issuer}<br><span class="date">${c.date}</span></span></span></button>`).join("")}</div>`,
    education: () => `<ol class="line-up">${EDUCATION.map((e) => `<li><div class="when"><p class="date">${e.date}</p><p class="q">${e.location}</p></div><div class="card edu"><img src="${e.logo}" alt="" width="56" height="56"><div><h3>${e.school}</h3><p>${e.degree} <b>${e.major}</b></p>${e.details.length ? `<ul>${e.details.map((d) => `<li>${d}</li>`).join("")}</ul>` : ""}</div></div></li>`).join("")}</ol>`,
    contact: () => `<div class="contact"><p>Interested in working together or want to know more? Get in touch.</p><ul><li>${svg(ICON.pin, 22)}<span>${PROFILE.location}</span></li><li>${svg(ICON.mail, 22)}<a href="${mail.url}">${mail.url.slice(7)}</a></li>${phone ? `<li>${svg(ICON.phone, 22)}<a href="${phone.url}">${phone.text || phone.url.slice(4)}</a></li>` : ""}${others.map((c) => `<li>${svg(ICON.link, 22)}<a href="${c.url}" ${ext}>${c.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</a></li>`).join("")}${cv ? `<li>${svg(ICON.file, 22)}<a href="${cv.url}" data-cv aria-haspopup="dialog" ${ext}>Résumé (PDF)</a></li>` : ""}</ul></div>`,
  };

  function home() {
    document.title = `${PROFILE.name} - Portfolio`;
    return `${bar("")}<main id="main"><div class="top" id="top"><div class="ph"><img src="${PROFILE.photo}" alt="${PROFILE.name}" width="687" height="900"></div><div class="lead"><h1>${PROFILE.name}</h1><p class="role">${PROFILE.role}</p><p class="goal">${GOAL}</p><p>${ABOUT}</p>${acts}</div></div>${SECTIONS.map((k, i) => `<section id="${k}"><h2><span class="no" aria-hidden="true">0${i + 1} / </span>${LABEL[k]}</h2>${SECTION[k]()}</section>`).join("")}${foot}</main><dialog aria-labelledby="ct"><header><h2 id="ct"></h2><div><a class="lk" ${ext}>Open PDF</a><button class="x" aria-label="Close">${svg('<path d="M5 5l14 14M19 5 5 19"/>')}</button></div></header><img alt=""></dialog>`;
  }

  function project(id) {
    const p = list.find((x) => x.id === id);
    if (!p) { document.title = `Project not found - ${PROFILE.name}`; return `${bar("index.html")}<main id="main" class="lost"><h1 class="title">Project not found</h1><p class="q">It may have been renamed or removed.</p><div class="acts"><a class="btn" href="index.html#projects">See all projects</a></div></main>`; }
    document.title = `${p.title} - ${PROFILE.name}`;
    meta(p);
    return `${bar("index.html")}<main id="main" class="pp"><nav class="toc" aria-label="On this page"></nav><article><a class="back" href="index.html#projects">${arrow}Back to projects</a><h1 class="title">${p.title}</h1><p class="date">${p.date}</p>${tags(p.tech)}${p.links.length ? `<div class="acts">${p.links.map((l) => `<a class="btn alt" href="${l.url}" ${ext}>${l.label}</a>`).join("")}</div>` : ""}<img class="hero" src="${p.image}" alt="${p.title}" width="1600" height="1000"><details class="toc"><summary>On this page</summary><nav></nav></details><div class="body">${p.body}</div>${foot}</article></main>`;
  }

  // Browser toolbar colour on phones follows the theme.
  function tint() {
    const m = $('meta[name="theme-color"]');
    if (m) m.content = document.documentElement.dataset.theme === "dark" ? "#111214" : "#eceeef";
  }

  // Title, description and address of the open project, for search engines and bookmarks.
  function meta(p) {
    const url = "https://ikramjeelani.github.io/portfolio/project.html?id=" + encodeURIComponent(p.id);
    const desc = `An in-depth look at ${p.title} by ${PROFILE.name}.`;
    const set = (k, v) => { const m = $(`meta[${k}]`); if (m) m.content = v; };
    set('name="description"', desc); set('property="og:title"', document.title); set('property="og:description"', desc); set('property="og:url"', url);
    set('name="twitter:title"', document.title); set('name="twitter:description"', desc);
    let c = $('link[rel="canonical"]');
    if (!c) { c = document.createElement("link"); c.rel = "canonical"; document.head.append(c); }
    c.href = url;
  }

  let spy;
  function toc() {
    let html = "", n = 0, open = false;
    $$(".body h2,.body h3").forEach((h) => {
      h.id = h.id || "s" + ++n;
      const a = `<a href="#${h.id}">${h.textContent}</a>`;
      if (h.tagName === "H2") { html += (open ? "</div></div>" : "") + `<div>${a}<div class="sub">`; open = true; } else html += a;
    });
    html += open ? "</div></div>" : "";
    $("nav.toc").innerHTML = html; $("details.toc nav").innerHTML = html;
    $("details.toc").addEventListener("click", (e) => { if (e.target.closest("a")) e.currentTarget.open = false; });
    // Reserve each picture's space before it loads, so contents links land in the right place.
    $$(".body>img,.body>figure img").forEach((i) => { const w = +i.getAttribute("width"), h = +i.getAttribute("height"); if (w && h && !i.classList.contains("full")) i.style.width = `min(100%, ${Math.round(Math.min(w, (640 * w) / h))}px)`; });
    $$(".body table").forEach((t) => { const w = document.createElement("div"); w.className = "scroll"; w.tabIndex = 0; t.replaceWith(w); w.append(t); });
  }

  function mark() {
    const targets = $$(document.body.dataset.page === "home" ? "main section" : ".body h2,.body h3");
    const isHome = document.body.dataset.page === "home";
    let cur = isHome ? null : targets[0];
    targets.forEach((t) => { if (t.getBoundingClientRect().top < 120) cur = t; });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) cur = targets[targets.length - 1];
    
    $$("#barnav a,nav.toc a").forEach((a) => {
      const on = a.getAttribute("href") === (cur ? "#" + cur.id : "");
      if (on && !a.hasAttribute("aria-current")) { a.setAttribute("aria-current", "true"); const t = a.closest("nav.toc"); if (t) t.scrollTop = a.offsetTop - t.offsetTop - t.clientHeight / 2; }
      if (!on) a.removeAttribute("aria-current");
    });
    $$("nav.toc>div").forEach((g) => { const on = !!$("[aria-current]", g); g.classList.toggle("on", on); g.firstElementChild.classList.toggle("up", on); });
  }

  function show(page, id) {
    document.body.dataset.page = page;
    $("#app").innerHTML = page === "home" ? home() : project(id);
    if (page === "project" && $(".body")) toc();
    const b = $(".bar"), m = $(".menu");
    const set = (o) => { b.classList.toggle("open", o); m.setAttribute("aria-expanded", o); m.textContent = o ? "Close" : "Menu"; };
    m.onclick = () => set(!b.classList.contains("open"));
    $("#barnav").onclick = () => set(false);
    b.onkeydown = (e) => { if (e.key === "Escape") { set(false); m.focus(); } };
    const root = document.documentElement;
    $(".theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; tint(); try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {} };
    const d = $("dialog");
    if (d) {
      const open = (name, url, preview, alt, page) => { $("h2", d).textContent = name; $(".lk", d).href = encodeURI(url); const i = $("header+img", d); i.src = preview; i.alt = alt; d.classList.toggle("page", page); d.showModal(); d.scrollTop = 0; };
      $$("[data-cert]").forEach((el) => (el.onclick = () => { const c = CERTIFICATIONS[el.dataset.cert]; open(c.name, c.url, c.preview, `Certificate: ${c.name}`, false); }));
      // Résumé: same pop-up. Ctrl/Cmd/Shift-click still opens the PDF directly.
      $$("[data-cv]").forEach((el) => (el.onclick = (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); open(cv.label, cv.url, cv.preview, `${PROFILE.name}'s résumé. Use Open PDF for a readable text version.`, true); }));
      $(".x", d).onclick = () => d.close();
      d.onclick = (e) => { if (e.target === d) d.close(); };
    }
    mark();
  }
  addEventListener("scroll", () => { if (!spy) spy = requestAnimationFrame(() => { spy = 0; mark(); }); }, { passive: true });
  addEventListener("resize", mark);
  window.Site = { show };
  tint();
  if (!window.PREVIEW) {
    show(document.body.dataset.page, new URLSearchParams(location.search).get("id"));
    if (location.hash) { const go = () => { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: "instant" }); }; go(); addEventListener("load", go); }
  }
})();
