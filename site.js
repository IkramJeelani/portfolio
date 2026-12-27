/* Renders the home page and the project pages from data.js and each project-data.js. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LABEL = { experience: "Experience", projects: "Projects", skills: "Skills", certifications: "Certifications", education: "Education", contact: "Contact" };
  const list = PROJECT_ORDER.map((id) => window.PROJECT_DATA[id]).filter(Boolean);
  const mail = CONTACTS.find((c) => c.url.startsWith("mailto:")), phone = CONTACTS.find((c) => c.url.startsWith("tel:")), others = CONTACTS.filter((c) => c !== mail && c !== phone);
  // Skill name -> first project that lists it, so skills link to their proof.
  const proof = (s) => list.find((p) => (p.skills || []).includes(s));
  const cv = window.RESUME && RESUME.show ? RESUME : null;
  const ext = 'target="_blank" rel="noopener"';
  const arrow = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 9H3M8 4 3 9l5 5"/></svg>';
  const down = '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3v12M4 10l5 5 5-5"/></svg>';
  const svg = (d, w = 20) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = { pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 7 8.500 6 8.500-6"/>', phone: '<path d="M6 3.500h3l1.800 4.500-2.200 1.600a12 12 0 0 0 5.800 5.800l1.600-2.200 4.500 1.800v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4 5.700a2 2 0 0 1 2-2.200z"/>', file: '<path d="M6 3h8l4.500 4.500V21H6z"/><path d="M14 3v5h4.500M9 13h6M9 17h6"/>', link: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700L12 7"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700L12 17"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>', moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>' };
  const nav = (base) => SECTIONS.map((k) => `<a href="${base}#${k}">${LABEL[k]}</a>`).join("");
  const bar = (base) => `<header class="bar"><a class="who" href="${base || "#top"}" aria-label="${PROFILE.initials}, ${PROFILE.name}, home">${PROFILE.initials}</a><button class="menu" aria-expanded="false" aria-controls="barnav">Menu</button><nav id="barnav" aria-label="Sections">${nav(base)}</nav><button class="theme" aria-label="Switch between light and dark"><span class="sun">${svg(ICON.sun)}</span><span class="moon">${svg(ICON.moon)}</span></button></header>`;
  const acts = `<div class="acts"><a class="btn alt" href="${mail.url}">Email me</a>${cv ? `<a class="btn alt" href="${cv.url}" data-cv aria-haspopup="dialog" ${ext}>Résumé</a>` : ""}${others.filter((c) => !c.contactOnly).map((c) => `<a class="btn alt" href="${c.url}" ${ext}>${c.label}</a>`).join("")}</div>`;
  const tags = (t) => `<ul class="tags">${t.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const row = (p) => `<a class="card proj" href="project.html?id=${p.id}"><img src="${p.thumb || p.image}" alt="" width="800" height="560"><div><h3>${p.title}</h3><p class="date">${p.date || ""}</p>${p.summary ? `<p class="sum">${p.summary}</p>` : ""}${tags(p.tech)}</div></a>`;
  const foot = `<footer>&copy; ${new Date().getFullYear()} ${PROFILE.name}</footer>`;
  const short = (n) => n.replace(/\([^)]*\)/, (m) => `<span class="nb">${m}</span>`);

  const cert = (c) => `<button class="card cert" data-cert="${CERTIFICATIONS.indexOf(c)}" aria-haspopup="dialog"><img class="pv" src="${c.thumb || c.preview}" alt="" width="640" height="452" loading="lazy"${c.focus ? ` style="object-position:${c.focus}"` : ""}><span class="t">${short(c.name)}</span><span class="m"><img src="${c.logo}" alt="" width="32" height="32"><span>${c.issuer}<br><span class="date">${c.date}</span></span></span></button>`;
  const course = (c) => `<button class="card course" data-cert="${CERTIFICATIONS.indexOf(c)}" aria-haspopup="dialog"><img src="${c.logo}" alt="" width="32" height="32" loading="lazy"><span><span class="t">${c.name}</span><span class="date">${c.date}</span></span></button>`;
  const line = (e, title, sub) => `<li><div class="when"><p class="date">${e.date}</p><p class="q">${e.location}</p></div><div class="card edu${e.logo ? "" : " nologo"}">${e.logo ? `<img src="${e.logo}" alt="" width="56" height="56">` : ""}<div><h3>${title}</h3><p>${sub}</p>${(e.details || e.points || []).length ? `<ul>${(e.details || e.points).map((d) => `<li>${d}</li>`).join("")}</ul>` : ""}</div></div></li>`;

  const SECTION = {
    experience: () => `<ol class="line-up">${EXPERIENCE.map((e) => line(e, e.company, e.role)).join("")}</ol>`,
    projects: () => `<div class="projs">${list.map(row).join("")}</div>`,
    skills: () => `<div class="skills">${SKILLS.map((s) => `<div class="card"><h3>${s.category}</h3><ul>${s.items.map((i) => { const p = proof(i); return `<li>${p ? `<a href="project.html?id=${p.id}" title="See ${p.title}">${i}</a>` : i}</li>`; }).join("")}</ul></div>`).join("")}</div>${SKILLS.some((k) => k.items.some(proof)) ? `<p class="note">Underlined skills link to a project that uses them.</p>` : ""}`,
    certifications: () => { const C = CERTIFICATIONS.filter((c) => !c.course), K = CERTIFICATIONS.filter((c) => c.course); return `<div class="certs">${C.map(cert).join("")}</div>${K.length ? `<h3 class="subh">Courses</h3><div class="courses">${K.map(course).join("")}</div>` : ""}`; },
    education: () => `<ol class="line-up">${EDUCATION.map((e) => line(e, e.school, `${e.degree} <b>${e.major}</b>`)).join("")}</ol>`,
    contact: () => `<div class="contact"><p>Interested in working together or want to know more? Get in touch.</p><ul><li>${svg(ICON.pin, 22)}<span>${PROFILE.location}</span></li><li>${svg(ICON.mail, 22)}<a href="${mail.url}">${mail.url.slice(7)}</a></li>${phone ? `<li>${svg(ICON.phone, 22)}<a href="${phone.url}">${phone.text || phone.url.slice(4)}</a></li>` : ""}${others.map((c) => `<li>${svg(ICON.link, 22)}<a href="${c.url}" ${ext}>${c.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</a></li>`).join("")}${cv ? `<li>${svg(ICON.file, 22)}<a href="${cv.url}" data-cv aria-haspopup="dialog" ${ext}>Résumé</a></li>` : ""}</ul></div>`,
  };

  // One pop-up for certificates, the résumé and enlarged project pictures.
  const dialog = `<dialog aria-labelledby="ct"><header><h2 id="ct"></h2><div><a class="lk" href="#ct" ${ext}></a><button class="x" aria-label="Close">${svg('<path d="M5 5l14 14M19 5 5 19"/>')}</button></div></header><p class="hint"></p><div class="pan"><img alt=""></div></dialog>`;

  function home() {
    document.title = `${PROFILE.name} - Portfolio`;
    return `${bar("")}<main id="main"><div class="top" id="top"><div class="ph"><img src="${PROFILE.photo}" alt="${PROFILE.name}" width="687" height="900"></div><div class="lead"><h1>${PROFILE.name}</h1><p class="role">${PROFILE.role}</p><p class="goal">${GOAL}${window.AVAILABILITY ? ` ${AVAILABILITY}` : ""}</p><p>${ABOUT}</p>${acts}<a class="cue" href="#${SECTIONS[0]}">${LABEL[SECTIONS[0]]}${down}</a></div></div>${SECTIONS.map((k, i) => `<section id="${k}"><h2><span class="no" aria-hidden="true">0${i + 1} / </span>${LABEL[k]}</h2>${SECTION[k]()}</section>`).join("")}${foot}</main>${dialog}`;
  }

  function lost(what, all) {
    document.title = `${what} not found - ${PROFILE.name}`;
    return `${bar("index.html")}<main id="main" class="lost"><h1 class="title">${what} not found</h1><p class="q">It may have been renamed or removed.</p><div class="acts"><a class="btn" href="index.html">Back to home</a><a class="btn alt" href="index.html#projects">${all}</a></div></main>`;
  }

  function project(id) {
    const p = list.find((x) => x.id === id);
    if (!p) return lost("Project", "See all projects");
    document.title = `${p.title} - ${PROFILE.name}`;
    meta(p);
    return `${bar("index.html")}<main id="main" class="pp"><nav class="toc" aria-label="On this page"></nav><article><a class="back" href="index.html#projects">${arrow}Back to projects</a><h1 class="title">${p.title}</h1><p class="date">${p.date}${p.role ? `<span class="as">${p.role.replace(/\d+-person team/, "<span class=\"nw\">$&</span>")}</span>` : ""}</p>${tags(p.tech)}${(p.facts || []).length ? `<dl class="facts">${p.facts.map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}${p.links.length ? `<div class="acts">${p.links.map((l) => `<a class="btn alt" href="${l.url}" ${ext}>${l.label}</a>`).join("")}</div>` : ""}<img class="hero" src="${p.hero || p.image}" alt="${p.title}" width="1600" height="1000" fetchpriority="high"><details class="toc"><summary>On this page</summary><nav></nav></details><div class="body">${p.body}</div><div class="end"><a class="back" href="index.html#projects">${arrow}Back to projects</a><div class="acts"><a class="btn alt" href="${mail.url}">Email me</a>${cv ? `<a class="btn alt" href="${cv.url}" data-cv aria-haspopup="dialog">Résumé</a>` : ""}</div></div>${foot}</article></main>${dialog}`;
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
    $$(".body>h2,.body>h3").forEach((h) => {
      h.id = h.id || "s" + ++n;
      const a = `<a href="#${h.id}">${h.textContent}</a>`;
      if (h.tagName === "H2") { html += (open ? "</div></div>" : "") + `<div>${a}<div class="sub">`; open = true; } else html += a;
    });
    html += open ? "</div></div>" : "";
    $("nav.toc").innerHTML = html; $("details.toc nav").innerHTML = html;
    $("details.toc").addEventListener("click", (e) => { if (e.target.closest("a")) e.currentTarget.open = false; });
    // Reserve each picture's space before it loads, so contents links land in the right place.
    // Each picture becomes a button that opens it large.
    $$(".body img").forEach((i) => {
      const w = +i.getAttribute("width"), h = +i.getAttribute("height"), b = document.createElement("button");
      b.className = "zoom"; b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-label", `Enlarge: ${i.alt}`);
      if (w && h && !i.classList.contains("full") && !i.closest(".gallery")) b.style.width = `min(100%, ${Math.round(Math.min(w, (640 * w) / h))}px)`;
      i.replaceWith(b); b.append(i);
    });
    $$(".body table").forEach((t) => { const w = document.createElement("div"); w.className = "scroll"; t.replaceWith(w); w.append(t); });
  }

  function mark() {
    if (!$("#barnav") || document.body.dataset.page === "404") return;
    const targets = $$(document.body.dataset.page === "home" ? "main section" : ".body>h2,.body>h3");
    const isHome = document.body.dataset.page === "home";
    let cur = isHome ? null : targets[0];
    targets.forEach((t) => { if (t.getBoundingClientRect().top < 120) cur = t; });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) cur = targets[targets.length - 1];
    $$(isHome ? "#barnav a" : "nav.toc a").forEach((a) => {
      const on = a.getAttribute("href") === (cur ? "#" + cur.id : "");
      if (on && !a.hasAttribute("aria-current")) { a.setAttribute("aria-current", "true"); const t = a.closest("nav.toc"); if (t) t.scrollTop = a.offsetTop - t.offsetTop - t.clientHeight / 2; }
      if (!on) a.removeAttribute("aria-current");
    });
    $$("nav.toc>div").forEach((g) => { const on = !!$("[aria-current]", g); g.classList.toggle("on", on); g.firstElementChild.classList.toggle("up", on); });
  }

  function show(page, id) {
    document.body.dataset.page = page;
    $("#app").innerHTML = page === "home" ? home() : page === "404" ? lost("Page", "See projects") : project(id);
    if (page === "project") { const a = $('#barnav a[href$="#projects"]'); if (a) a.setAttribute("aria-current", "true"); }
    if (page === "project" && $(".body")) toc();
    const b = $(".bar"), m = $(".menu");
    const set = (o) => { b.classList.toggle("open", o); m.setAttribute("aria-expanded", o); m.textContent = o ? "Close" : "Menu"; };
    m.onclick = () => set(!b.classList.contains("open"));
    document.onclick = (e) => { if (b.classList.contains("open") && !b.contains(e.target)) set(false); };
    $("#barnav").onclick = () => set(false);
    document.onkeydown = (e) => { if (e.key === "Escape" && b.classList.contains("open")) { set(false); m.focus(); } };
    // Tabbing past the last link closes the menu, so it never covers what has focus.
    b.addEventListener("focusout", (e) => { if (e.relatedTarget && !b.contains(e.relatedTarget)) set(false); });
    // A table that doesn't fit can be reached and scrolled with the keyboard.
    const tables = () => $$(".scroll").forEach((w, i) => {
      const cut = w.scrollWidth > w.clientWidth + 1;
      for (const [k, v] of [["tabindex", "0"], ["role", "region"], ["aria-label", `Table ${i + 1}, scrolls sideways`]]) cut ? w.setAttribute(k, v) : w.removeAttribute(k);
    });
    tables(); document.fonts.ready.then(tables); onresize = tables;
    const root = document.documentElement;
    $(".theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; tint(); try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {} };
    const d = $("dialog");
    if (d) {
      const img = $("img", d), lk = $(".lk", d), hint = $(".hint", d);
      // w and h reserve the picture's space, so the pop-up doesn't jump while it loads.
      const open = ({ name, url, link, src, alt, w, h, page, max }) => {
        $("h2", d).textContent = name; lk.href = url; lk.textContent = link;
        d.classList.toggle("page", !!page); d.classList.toggle("pic", !!max); // On phones a wide drawing opens bigger than the screen and scrolls sideways.
        const pan = $(".pan", d), wide = !page && max && innerWidth < 700 && w > h * 1.15 && w > innerWidth;
        for (const [k, v] of [["tabindex", "0"], ["role", "group"], ["aria-label", "Picture, scrolls sideways"]]) wide ? pan.setAttribute(k, v) : pan.removeAttribute(k);
        hint.textContent = page ? "Tap the page to open the readable PDF." : wide ? "Swipe sideways to see it all." : "";
        img.removeAttribute("src"); d.classList.add("wait");
        img.onload = img.onerror = () => d.classList.remove("wait");
        img.style.aspectRatio = `${w} / ${h}`;
        img.style.width = page ? "" : wide ? `${Math.min(w, Math.round(innerWidth * 2.2))}px` : `min(calc(100% - 2 * var(--edge)), calc((100dvh - 130px) * ${(w / h).toFixed(4)})${max ? `, ${max}px` : ""})`;
        img.alt = alt; img.src = src;
        img.onclick = page ? () => { if (innerWidth < 700) lk.click(); } : null;
        d.showModal(); d.scrollTop = 0; pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) / 2;
      };
      $$("[data-cert]").forEach((el) => (el.onclick = () => { const c = CERTIFICATIONS[el.dataset.cert], tall = c.focus; open({ name: c.name, url: encodeURI(c.url), link: "Open PDF", src: c.preview, alt: `Certificate: ${c.name}`, w: tall ? 848 : 1200, h: tall ? 1200 : 848 }); }));
      // Résumé: same pop-up. Ctrl/Cmd/Shift-click still opens the PDF directly.
      $$("[data-cv]").forEach((el) => (el.onclick = (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); open({ name: cv.label, url: cv.url, link: "Open PDF", src: cv.preview, alt: `${PROFILE.name}'s résumé. Use Open PDF for a readable text version.`, w: 1700, h: 2200, page: true }); }));
      $$(".zoom").forEach((b) => (b.onclick = () => { const i = $("img", b), f = b.closest("figure"), c = f && $("figcaption", f), src = i.getAttribute("src"), w = +i.getAttribute("width"), h = +i.getAttribute("height"); open({ name: c && c.innerText.length < 60 ? c.innerText.replace(/\n/g, ", ") : i.alt, url: src, link: "Full size", src, alt: i.alt, w, h, max: w * 2 }); }));
      $(".x", d).onclick = () => d.close();
      d.onclick = (e) => { if (e.target === d) d.close(); };
    }
    mark();
  }
  addEventListener("scroll", () => { if (!spy) spy = requestAnimationFrame(() => { spy = 0; mark(); }); }, { passive: true });
  addEventListener("resize", mark);
  window.Site = { show };
  tint();
  // Pages restored by the Back button pick up a theme changed since.
  addEventListener("pageshow", (e) => { if (e.persisted) { try { document.documentElement.dataset.theme = localStorage.getItem("theme") || SETTINGS.theme; } catch (x) {} tint(); } });
  if (!window.PREVIEW) {
    show(document.body.dataset.page, new URLSearchParams(location.search).get("id"));
    if (location.hash) { const go = () => { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: "instant" }); }; go(); addEventListener("load", go); }
  }
})();
