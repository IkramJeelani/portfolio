/* =============================================================
   EDIT EVERYTHING ABOUT YOUR SITE HERE — this is the only file
   you need to touch to change your name, projects, or contacts.
   ============================================================= */

/* ---------- 0. DEFAULTS ----------
   What a first-time visitor sees (they can still toggle the theme from the nav bar).
   theme: "dark" or "light" */
const SETTINGS = {
  theme: "dark",
};

/* ---------- 1. YOU ---------- */
const PROFILE = {
  name: "Ikram Jeelani",
  initials: "IJ", // shown top-left AND as the browser-tab icon (kept in sync)
  role: "Mechatronic Engineering Student",
  location: "Dubai, UAE", // shown as the first row of Contact Information
  bio: "",
  // Shown next to your name. Put the file in assets/, e.g. "assets/me.jpg".
  photo: "assets/web/my_image.webp", // light copies of assets/my_image.jpeg, made by scripts/generate-web-images.py
  photoSmall: "assets/web/my_image-small.webp", // for phones; optional
};

/* ---------- 1b. RESUME / CV ----------
   Adds a button next to "Email me" and a row in Contact. Both open a pop-up
   showing `preview`, with an "Open PDF" button for `url`.
   To update it, replace assets/Resume.pdf; the pre-commit hook then redraws
   the preview picture (or run scripts/generate-cert-previews.py).
   `show`: true -> shown. false -> hidden everywhere. */
const RESUME = {
  show: true,
  label: "Résumé", // pop-up title
  url: "assets/Resume.pdf",
  preview: "assets/Resume-preview.jpg",
};

/* ============================================================================
   PAGE LAYOUT  (order + visibility)

   This single list controls BOTH the order the sections appear in AND which
   ones show up:
     • REORDER the page → just reorder the lines below.
     • HIDE a section   → delete (or comment out) its line.

   Valid keys: "experience", "projects", "skills",
               "certifications", "education", "contact"
   (About isn't listed here — it's shown in the hero, under your name, not
   as its own section; see ABOUT + PROFILE.photo below.)
   ============================================================================ */
const SECTIONS = [
  //"experience",
  "projects",
  "skills",
  "certifications",
  "education",
  "contact",
];

/* ---------- 2. ABOUT ----------
   Shown under your name, next to PROFILE.photo. GOAL is the larger text and
   ABOUT is the smaller text below it. Plain text, or simple HTML. */
const GOAL =
  "My goal is to become a design engineer in robotics and automation. " +
  "I'm looking for internships in robotics, automation, or mechatronic design in the UAE.";
// When you can start and for how long, e.g. "Available from June 2027 for 6 months."
// Shown right under GOAL. "" = hidden.
const AVAILABILITY = "";
const ABOUT =
  "I'm doing my B.Eng (Hons) in Mechatronic Engineering at the University of Wollongong in Dubai, " +
  "after starting at Simon Fraser University in Canada. I love food and One Piece.";

/* ---------- 3. EXPERIENCE ----------
   ADD/REMOVE a role by copying or deleting a { ... } block.
   `location` + `date` show on the left of the timeline (like education).
   `points` is optional — leave it as [] for none.
   `tech`   is optional — tags for the tech used in the job (shown under the details).
   `logo`   is optional — a company logo (put the file in assets/). "" = none. */
const EXPERIENCE = [
  // {
  //   role: "", company: "", location: "", date: "",
  //   logo: "", points: [], tech: [],
  // },
];

/* ---------- 4. SKILLS ----------
   Each group is a category with a list of items (shown as tags).
   ADD/REMOVE a category or an item by editing the arrays. */
const SKILLS = [
  {
    category: "Mechanical",
    items: ["SOLIDWORKS", "Fusion 360", "FDM 3D Printing", "Lathe"],
  },
  {
    category: "Electrical",
    items: [
      "Arduino",
      "PCB design (KiCad, Altium, EasyEDA)",
      "LTspice",
      "Soldering",
      "Multimeter",
      "Oscilloscope",
    ],
  },
  {
    category: "Programming",
    items: ["Python", "MATLAB", "C", "C++", "Git/GitHub"],
  },
  {
    category: "Controls",
    items: ["PID Control", "Sensors & Actuators", "Simulink"],
  },
];

/* ---------- 5. CERTIFICATIONS ----------
   Shown as cards. Entries with `course: true` go in the smaller "Courses" list below.
   `thumb`   (optional): a light copy of `preview` for the card
       (scripts/generate-web-images.py makes it).
   `focus`   (optional): which part of the picture the card shows, e.g. "50% 50%".
   `logo`    (optional): an issuer/company logo shown on the card. Put the file in
       assets/, e.g. "assets/siemens.png". "" = none.
   `preview` (optional): an image of the certificate itself, shown across the top of
       the card like a project thumbnail. "" = card just shows the logo/name/date, no
       preview strip. A screenshot of the credential's first page works well — put it
       in assets/, e.g. "assets/Certifications/previews/cswa.jpg".
   `url`  (optional): link to the credential PDF. "" = none.
*/
const CERTIFICATIONS = [
  {
    name: "Certified SOLIDWORKS Design Professional (CSWP)",
    issuer: "Dassault Systèmes",
    date: "Jun 2026",
    logo: "assets/Logos/Dassault_Systèmes_logo.jpg",
    preview: "assets/Certifications/previews/CSWP.jpg",
    thumb: "assets/Certifications/previews/thumbs/CSWP.webp",
    url: "assets/Certifications/CSWP.pdf",
  },
  {
    name: "Certified SOLIDWORKS Design Associate (CSWA)",
    issuer: "Dassault Systèmes",
    date: "May 2026",
    logo: "assets/Logos/Dassault_Systèmes_logo.jpg",
    preview: "assets/Certifications/previews/CSWA.jpg",
    thumb: "assets/Certifications/previews/thumbs/CSWA.webp",
    url: "assets/Certifications/CSWA.pdf",
  },
  {
    name: "Certified SOLIDWORKS Additive Manufacturing Associate (CSWA-AM)",
    issuer: "Dassault Systèmes",
    date: "Jun 2026",
    logo: "assets/Logos/Dassault_Systèmes_logo.jpg",
    preview: "assets/Certifications/previews/CSWA_AM.jpg",
    thumb: "assets/Certifications/previews/thumbs/CSWA_AM.webp",
    url: "assets/Certifications/CSWA_AM.pdf",
  },
  {
    name: "Certified SOLIDWORKS Simulation Associate (CSWA-S)",
    issuer: "Dassault Systèmes",
    date: "Sep 2026",
    logo: "assets/Logos/Dassault_Systèmes_logo.jpg",
    preview: "assets/Certifications/previews/CSWA-S.jpg",
    thumb: "assets/Certifications/previews/thumbs/CSWA-S.webp",
    url: "assets/Certifications/CSWA-S.pdf",
  },
  {
    name: "Siemens Mechatronic Systems Certification Program (SMSCP) Assistant",
    issuer: "Siemens",
    date: "Sep 2024",
    logo: "assets/Logos/siemens_logo.jpg", // e.g. "assets/siemens.png"
    preview: "assets/Certifications/previews/SMSCP-Assistant.jpg",
    thumb: "assets/Certifications/previews/thumbs/SMSCP-Assistant.webp",
    url: "assets/Certifications/SMSCP-Assistant.pdf",
    focus: "50% 50%",
  },
  {
    name: "MATLAB Onramp",
    issuer: "MathWorks",
    date: "Jul 2026",
    logo: "assets/Logos/MathWorks_logo.jpg",
    preview: "assets/Certifications/previews/MATLAB Onramp.jpg",
    thumb: "assets/Certifications/previews/thumbs/MATLAB Onramp.webp",
    url: "assets/Certifications/MATLAB Onramp.pdf",
    course: true,
  },
  {
    name: "Simulink Onramp",
    issuer: "MathWorks",
    date: "Jul 2026",
    logo: "assets/Logos/MathWorks_logo.jpg",
    preview: "assets/Certifications/previews/Simulink Onramp.jpg",
    thumb: "assets/Certifications/previews/thumbs/Simulink Onramp.webp",
    url: "assets/Certifications/Simulink Onramp.pdf",
    course: true,
  },
  {
    name: "Control Design Onramp with Simulink",
    issuer: "MathWorks",
    date: "Jul 2026",
    logo: "assets/Logos/MathWorks_logo.jpg",
    preview: "assets/Certifications/previews/Control Design Onramp with Simulink.jpg",
    thumb: "assets/Certifications/previews/thumbs/Control Design Onramp with Simulink.webp",
    url: "assets/Certifications/Control Design Onramp with Simulink.pdf",
    course: true,
  },
  {
    name: "Simscape Onramp",
    issuer: "MathWorks",
    date: "Jul 2026",
    logo: "assets/Logos/MathWorks_logo.jpg",
    preview: "assets/Certifications/previews/Simscape Onramp.jpg",
    thumb: "assets/Certifications/previews/thumbs/Simscape Onramp.webp",
    url: "assets/Certifications/Simscape Onramp.pdf",
    course: true,
  },
  {
    name: "Multibody Simulation Onramp",
    issuer: "MathWorks",
    date: "Jul 2026",
    logo: "assets/Logos/MathWorks_logo.jpg",
    preview: "assets/Certifications/previews/Multibody Simulation Onramp.jpg",
    thumb: "assets/Certifications/previews/thumbs/Multibody Simulation Onramp.webp",
    url: "assets/Certifications/Multibody Simulation Onramp.pdf",
    course: true,
  },
  {
    name: "Altium Education - PCB Basic Design Course",
    issuer: "Altium",
    date: "Nov 2025",
    logo: "assets/Logos/altium_logo.jpg",
    preview: "assets/Certifications/previews/Altium Education - PCB Basic Design Course.jpg",
    thumb: "assets/Certifications/previews/thumbs/Altium Education - PCB Basic Design Course.webp",
    url: "assets/Certifications/Altium Education - PCB Basic Design Course.pdf",
    course: true,
  },
];

/* ---------- 5b. EDUCATION ----------
   `school`            the university name (shown as the heading)
   `location` + `date` shown together under the school, e.g. "Surrey, BC · 2021 - 2025"
   `degree`            normal lead-in text, e.g. "Bachelor of Engineering (Honours) in"
   `major`             the field of study, shown in the accent colour
   `details`           optional list of bullet points (one string per point)
   `logo`              optional university logo. */
const EDUCATION = [
  {
    school: "University of Wollongong in Dubai",
    location: "Dubai, UAE",
    date: "2026 - Expected 2027",
    degree: "Bachelor of Engineering (Honours) in",
    major: "Mechatronic Engineering",
    details: ["Transfer student from Simon Fraser University."],
    logo: "assets/Logos/university_of_wollongong_in_dubai_logo.jpg",
  },
  {
    school: "Simon Fraser University",
    location: "BC, Canada",
    date: "2024 - 2025",
    degree: "Bachelor of Applied Science (Honours) in",
    major: "Mechatronic Systems Engineering",
    details: [
      "Dean's Honours List - Fall 2025",
      "President's Honours List - Fall 2025",
    ],
    logo: "assets/Logos/simon_fraser_university_logo.jpg",
  },
];

/* ============================================================================
   6. PROJECTS

   A project's actual data (title, image, tech, links, body, etc.) does NOT
   live in this file — each project has its own folder under assets/Projects/
   with a project-data.js file that registers itself into window.PROJECT_DATA.
   This keeps data.js from ballooning as more projects (and longer write-ups)
   get added.

   This array is the ONLY thing about projects that lives in data.js: it's
   just a list of ids controlling which projects appear and in what order.

   ADD a project:
     1. Copy an existing folder under assets/Projects/ (e.g. the one below)
        and edit its project-data.js (field docs are there — id, title,
        image, date, summary, tech, links, body). See the BODY
        BUILDING BLOCKS below for what to write in `body`.
     2. Add a <script src="assets/Projects/<your-folder>/project-data.js">
        tag in BOTH index.html and project.html, next to the existing one
        (must load before site.js).
     3. Add its id to the array below.
   REORDER:  reorder the ids below.
   REMOVE:   delete its id below (and, if you want it fully gone, its script
             tag + folder too).

   --- BODY BUILDING BLOCKS (copy/paste these into a project's body) --------
   Text:
     <h2>Section heading</h2>
     <h3>Smaller heading</h3>
     <p>A paragraph. Use <strong>bold</strong>, <em>italic</em>,
        a <a href="https://...">link</a>, or <code>inline code</code>.</p>
     <ul><li>Bullet point</li><li>Another</li></ul>
     <ol><li>First step</li><li>Second step</li></ol>
     <blockquote>A pulled-out quote or key takeaway.</blockquote>
     <div class="callout">A highlighted note / tip box.</div>

   Images (put image files in the assets/ folder):
     <img src="assets/my-photo.jpg" alt="What it shows">          (normal, centered)
     <img class="full" src="assets/my-photo.jpg" alt="...">       (edge-to-edge)
     <figure>
       <img src="assets/my-photo.jpg" alt="...">
       <figcaption>A caption under the image.</figcaption>
     </figure>
     <div class="gallery">                                         (grid of images)
       <img src="assets/a.jpg" alt=""><img src="assets/b.jpg" alt="">
     </div>

   Video (YouTube/Vimeo embed — use the "embed" URL):
     <div class="video">
       <iframe src="https://www.youtube.com/embed/VIDEO_ID" allowfullscreen></iframe>
     </div>
   Or a local video file:
     <video class="full" controls src="assets/demo.mp4"></video>

   Side-by-side blocks:
     <div class="two-col">
       <div><h3>Left</h3><p>...</p></div>
       <div><h3>Right</h3><p>...</p></div>
     </div>

   TIP: in an inline `body` string (not a bodyFile), avoid typing a lone
   backtick (`) or the characters ${ — they have special meaning there.
   ----------------------------------------------------------------------------
   ============================================================================ */
const PROJECT_ORDER = ["model-winch-for-foundry", "dc-motor-speed-controller-using-8051-mcu", "stapler-cad-model"];

/* ---- AUTO-GENERATED SHARE LINKS (scripts/generate-share-pages.py) ----
   Paste these when sharing a project externally (LinkedIn, etc.) instead
   of a direct project.html?id=... link, so the link preview shows the
   right project instead of the homepage. Do not edit by hand — this block
   is regenerated every commit from PROJECT_ORDER + each project's data.

   Model Winch for Foundry:
     https://ikramjeelani.github.io/portfolio/share/model-winch-for-foundry.html
   DC Motor Speed Controller:
     https://ikramjeelani.github.io/portfolio/share/dc-motor-speed-controller-using-8051-mcu.html
   Stapler CAD Model:
     https://ikramjeelani.github.io/portfolio/share/stapler-cad-model.html
---- END AUTO-GENERATED SHARE LINKS ---- */

/* ---------- 7. CONTACTS ----------
   ADD a contact:    copy a { ... } line and edit it.
   REMOVE a contact:  delete its line.
   Use a "mailto:" url for email and "tel:" for phone; https links open in a new tab.   */
const CONTACTS = [
  { label: "Email", url: "mailto:sij777@uowmail.edu.au" },
  { label: "Phone", url: "tel:+971567899674", text: "+971 56 789 9674" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ikramjeelani/" },
  // contactOnly: listed in Contact, but no button in the intro.
  { label: "GitHub", url: "https://github.com/IkramJeelani", contactOnly: true },
];

/* ---- (no need to edit below this line) ---- */

window.SETTINGS = SETTINGS;
window.SECTIONS = SECTIONS;
window.PROFILE = PROFILE;
window.RESUME = RESUME;
window.ABOUT = ABOUT;
window.GOAL = GOAL;
window.AVAILABILITY = AVAILABILITY;
window.EXPERIENCE = EXPERIENCE;
window.SKILLS = SKILLS;
window.CERTIFICATIONS = CERTIFICATIONS;
window.EDUCATION = EDUCATION;
window.PROJECT_ORDER = PROJECT_ORDER;
window.CONTACTS = CONTACTS;
