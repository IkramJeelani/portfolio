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
    contact: () => `<div class="contact"><p>Interested in working together or want to know more? Get in touch.</p><ul><li>${svg(ICON.pin, 22)}<span>${PROFILE.location}</span></li><li>${svg(ICON.mail, 22)}<a href="${mail.url}">${mail.url.slice(7)}</a><button class="copy" data-copy="${mail.url.slice(7)}" aria-label="Copy email address"><span aria-live="polite">Copy</span></button></li>${phone ? `<li>${svg(ICON.phone, 22)}<a href="${phone.url}">${phone.text || phone.url.slice(4)}</a></li>` : ""}${others.map((c) => `<li>${svg(ICON.link, 22)}<a href="${c.url}" ${ext}>${c.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</a></li>`).join("")}${cv ? `<li>${svg(ICON.file, 22)}<a href="${cv.url}" data-cv aria-haspopup="dialog" ${ext}>Résumé</a></li>` : ""}</ul></div>`,
  };

  // One pop-up for certificates, the résumé and enlarged project pictures.
  const dialog = `<dialog aria-labelledby="ct"><header><h2 id="ct"></h2><div><a class="lk" href="#ct" ${ext}></a><button class="x" aria-label="Close">${svg('<path d="M5 5l14 14M19 5 5 19"/>')}</button></div></header><p class="hint"></p><div class="pan"><img alt=""></div></dialog>`;

  function home() {
    document.title = `${PROFILE.name} - Portfolio`;
    return `${bar("")}<main id="main"><div class="top" id="top"><div class="ph"><img src="${PROFILE.photo}"${PROFILE.photoSmall ? ` srcset="${PROFILE.photoSmall} 360w, ${PROFILE.photo} 687w" sizes="(max-width: 699px) 120px, 420px"` : ""} alt="${PROFILE.name}" width="687" height="900" fetchpriority="high"></div><div class="lead"><h1>${PROFILE.name}</h1><p class="role">${PROFILE.role}</p><p class="goal">${GOAL}${window.AVAILABILITY ? ` ${AVAILABILITY}` : ""}</p><p>${ABOUT}</p>${acts}<a class="cue" href="#${SECTIONS[0]}">${LABEL[SECTIONS[0]]}${down}</a></div></div>${SECTIONS.map((k) => `<section id="${k}"><h2>${LABEL[k]}</h2>${SECTION[k]()}</section>`).join("")}${foot}</main>${dialog}`;
  }

  // Missing page, unknown project, or (retry) a project whose file didn't download.
  function lost(what, retry) {
    const title = retry ? `${what} didn't load` : `${what} not found`;
    document.title = `${title} - ${PROFILE.name}`;
    return `${bar("index.html")}<main id="main" class="lost"><h1 class="title">${title}</h1><p class="q">${retry ? "Check your connection, then try again." : "The link may be old or mistyped."}</p><div class="acts">${retry ? `<a class="btn" href="${retry}">Try again</a>` : ""}<a class="btn${retry ? " alt" : ""}" href="index.html">Back to home</a></div>${list.length ? `<h2>${retry ? "Other projects" : "Projects"}</h2>${SECTION.projects()}` : ""}${foot}</main>`;
  }

  function project(id) {
    const p = list.find((x) => x.id === id);
    if (!p) return PROJECT_ORDER.includes(id) ? lost("Project", `project.html?id=${id}`) : lost("Project");
    document.title = `${p.title} - ${PROFILE.name}`;
    meta(p);
    return `${bar("index.html")}<main id="main" class="pp"><nav class="toc" aria-label="On this page"></nav><article><a class="back" href="index.html#projects">${arrow}Back to projects</a><h1 class="title">${p.title}</h1><p class="date">${p.date}${p.role ? `<span class="as">${p.role.replace(/\d+-person team/, "<span class=\"nw\">$&</span>")}</span>` : ""}</p>${tags(p.tech)}${(p.facts || []).length ? `<dl class="facts">${p.facts.map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}${p.links.length ? `<div class="acts docs">${p.links.map((l) => `<a class="btn alt" href="${l.url}" ${ext}>${l.label.replace(/ \((.*)\)$/, "<small>$1</small>")}</a>`).join("")}</div>` : ""}<img class="hero" src="${p.hero || p.image}" alt="${p.title}" width="1600" height="1000" fetchpriority="high"><details class="toc"><summary>On this page</summary><nav></nav></details><div class="body">${p.body}</div><div class="end"><a class="back" href="index.html#projects">${arrow}Back to projects</a><div class="acts"><a class="btn alt" href="${mail.url}">Email me</a>${cv ? `<a class="btn alt" href="${cv.url}" data-cv aria-haspopup="dialog">Résumé</a>` : ""}</div></div>${foot}</article></main>${dialog}`;
  }

  // A gearbox drawn from its tooth counts, with real (involute) tooth shapes. It turns as the
  // page scrolls, every gear at its true ratio. data-gears="12/36,12/48", data-rpm = input speed.
  function gears(box) {
    const P = Math.PI, stages = box.dataset.gears.split(",").map((s) => s.split("/").map(Number)), rpm = +box.dataset.rpm;
    const at = (r, a) => `${(r * Math.cos(a)).toFixed(3)} ${(r * Math.sin(a)).toFixed(3)}`;
    const inv = (a) => Math.tan(a) - a, cos30 = Math.cos(P / 6);
    const wheel = (n, cls) => {
      const r = n / 2, tip = r + cos30, root = r - 1.25 * cos30, base = r * Math.cos(P / 9), half = (R) => P / (2 * n) - 0.012 * (12 / n) + inv(P / 9) - (R > base ? inv(Math.acos(base / R)) : 0);
      const flank = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.max(root, base) + (tip - Math.max(root, base)) * t);
      let d = "";
      for (let i = 0; i < n; i++) {
        const c = (2 * P * i) / n, pts = [at(root, c - half(root)), ...flank.map((R) => at(R, c - half(R))), ...flank.slice().reverse().map((R) => at(R, c + half(R))), at(root, c + half(root))];
        d += (i ? "L" : "M") + pts.join("L");
      }
      d += "Z";
      const hole = (x, y, q) => `M${x + q} ${y}A${q} ${q} 0 1 0 ${x - q} ${y}A${q} ${q} 0 1 0 ${x + q} ${y}Z`;
      if (n > 20) for (let i = 0; i < 5; i++) { const a = (2 * P * i) / 5, m = r * 0.62; d += hole(+(m * Math.cos(a)).toFixed(3), +(m * Math.sin(a)).toFixed(3), r * 0.17); }
      return `<path class="${cls}" fill-rule="evenodd" d="${d}"/>`;
    };
    const X = [0], speed = [rpm]; stages.forEach(([a, b], i) => { X.push(X[i] + (a + b) / 2); speed.push((speed[i] * a) / b); });
    const big = Math.max(...stages.map((s) => s[1])) / 2 + 2, L = -stages[0][0] / 2 - 2, W = X[X.length - 1] + stages[stages.length - 1][1] / 2 + 2 - L;
    // Each stage sits in front of the one before it, as in the real gearbox.
    const parts = stages.map(([a, b], i) => `<g data-s="${i + 1}" transform="translate(${X[i + 1]})"><g>${wheel(b, "g")}</g></g><g data-s="${i}" transform="translate(${X[i]})"><g>${wheel(a, "d")}<circle class="ax" r="2.2"/><path class="fl" d="M-1.840 1.200H1.840"/></g></g>`).join("") + `<g data-s="${stages.length}" transform="translate(${X[stages.length]})"><g><circle class="ax" r="2.2"/><path class="fl" d="M-1.840 1.200H1.840"/></g></g>`;
    const name = (i) => (i === 0 ? "Motor" : i === stages.length ? "Output" : `Shaft ${i + 1}`), num = (v) => Math.round(v).toLocaleString("en");
    box.insertAdjacentHTML("afterbegin", `<svg viewBox="${L} ${-big} ${W} ${2 * big}" role="img" aria-label="Gearbox drawing: ${stages.map(([a, b]) => `${a} teeth drive ${b}`).join(", then ")}. ${num(rpm)} RPM in, ${num(speed[speed.length - 1])} RPM out.">${parts}</svg><ol class="speeds">${speed.map((v, i) => `<li style="--x:${(((X[i] - L) / W) * 100).toFixed(2)}%"><b>${num(v)}</b><span>${name(i)}<i> RPM</i></span></li>`).join("")}</ol>`);
    const G = $$("[data-s]", box).map((g) => [+g.dataset.s, g.firstChild]);
    const turn = (t) => {
      const th = [t]; stages.forEach(([a, b], i) => th.push(P + P / b - (th[i] * a) / b));
      G.forEach(([s, g]) => g.setAttribute("transform", `rotate(${((th[s] * 180) / P).toFixed(2)})`));
    };
    turn(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // One screen of scrolling turns the motor pinion about six times, and the output about a tenth of a turn.
    let now = 0, live = false, busy = 0;
    const goal = () => ((innerHeight - box.getBoundingClientRect().top) / innerHeight) * 12 * P;
    const step = () => { const g = goal(); now += (g - now) * 0.12; turn(now); busy = live && Math.abs(g - now) > 0.004 ? requestAnimationFrame(step) : 0; };
    const wake = () => { if (live && !busy) busy = requestAnimationFrame(step); };
    new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live && !now) now = goal(); wake(); }, { rootMargin: "80px" }).observe(box);
    addEventListener("scroll", wake, { passive: true });
  }

  // Browser toolbar colour on phones follows the theme.
  function tint() {
    const m = $('meta[name="theme-color"]');
    if (m) m.content = document.documentElement.dataset.theme === "dark" ? "#111214" : "#eceeef";
  }

  // Title, description and address of the open project, for search engines and bookmarks.
  function meta(p) {
    const url = "https://ikramjeelani.github.io/portfolio/project.html?id=" + encodeURIComponent(p.id);
    const desc = `${p.summary || p.title + "."} A project by ${PROFILE.name}.`;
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
    $("#app").innerHTML = page === "home" ? home() : page === "404" ? lost("Page") : project(id);
    $$("[data-gears]").forEach(gears);
    $$("[data-copy]").forEach((c) => { if (!navigator.clipboard) return c.remove(); c.onclick = () => navigator.clipboard.writeText(c.dataset.copy).then(() => { const t = $("span", c); t.textContent = "Copied"; clearTimeout(c.t); c.t = setTimeout(() => (t.textContent = "Copy"), 2000); }, () => {}); });
    if (page === "project") { const a = $('#barnav a[href$="#projects"]'); if (a) a.setAttribute("aria-current", "true"); }
    if (page === "project" && $(".body")) toc();
    const b = $(".bar"), m = $(".menu");
    const small = matchMedia("(max-width:699px)"), place = () => (small.matches ? m.before($(".theme")) : $("#barnav").after($(".theme")));
    place(); small.onchange = place;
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
        d.classList.remove("fail"); img.onload = () => d.classList.remove("wait");
        img.onerror = () => { d.classList.remove("wait"); d.classList.add("fail"); hint.textContent = `The preview didn't load. Try "${link}" above, or check your connection.`; };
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
  // A picture that fails to load becomes a quiet empty box, not a white one with a broken icon.
  document.addEventListener("error", (e) => { if (e.target.tagName === "IMG") e.target.classList.add("broken"); }, true);
  window.Site = { show };
  tint();
  // A project's picture grows from its card into its page, and back. Browsers without
  // page transitions just load the page normally.
  const cardPic = (url) => { const id = url && new URL(url).searchParams.get("id"); return id && $(`.proj[href$="id=${CSS.escape(id)}"] img`); };
  const morph = (vt, url) => { const i = cardPic(url); if (!i) return; i.style.viewTransitionName = "picture"; vt.finished.finally(() => (i.style.viewTransitionName = "")); };
  addEventListener("pageswap", (e) => { if (e.viewTransition && e.activation) morph(e.viewTransition, e.activation.entry.url); });
  addEventListener("pagereveal", (e) => { if (e.viewTransition && window.navigation && navigation.activation && navigation.activation.from) morph(e.viewTransition, navigation.activation.from.url); });
  // Pages restored by the Back button pick up a theme changed since.
  addEventListener("pageshow", (e) => { if (e.persisted) { try { document.documentElement.dataset.theme = localStorage.getItem("theme") || SETTINGS.theme; } catch (x) {} tint(); } });
  if (!window.PREVIEW) {
    show(document.body.dataset.page, new URLSearchParams(location.search).get("id"));
    if (location.hash) { const go = () => { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: "instant" }); }; go(); addEventListener("load", go); }
  }
})();
