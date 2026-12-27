/* This project's full card + page data. Registers itself into
   window.PROJECT_DATA — data.js's PROJECT_ORDER array (and a matching
   <script> tag in index.html + project.html) decide if/where it appears. */
window.PROJECT_DATA = window.PROJECT_DATA || {};
window.PROJECT_DATA["stapler-cad-model"] = {
  id: "stapler-cad-model",
  title: "Stapler CAD Model",
  image: "assets/Projects/Stapler-CAD-Model/display.jpg",
  thumb: "assets/Projects/Stapler-CAD-Model/web/card.webp",
  hero: "assets/Projects/Stapler-CAD-Model/web/display.webp",
  date: "Nov - Dec 2024",
  summary: "Took a stapler apart, measured all 13 parts by hand and rebuilt it as a moving CAD assembly.",
  role: "Individual project",
  facts: [
    ["13", "parts modelled and assembled"],
    ["±0.1 mm", "measured by hand"],
  ],
  skills: ["SOLIDWORKS"],
  tech: ["SOLIDWORKS", "Reverse Engineering"],
  links: [],
  body: `
  <h2>1. Introduction</h2>
  <p>A full reverse-engineering of a standard office stapler. For this individual project in my Engineering Graphics &amp;
  Design (MSE 100) course, I took apart an AmazonBasics stapler, measured each part by hand to
  &plusmn;0.1 mm, and modelled all 13 components in SOLIDWORKS as a dimensionally accurate assembly
  that opens and closes. The springs were not modelled.</p>

  <figure>
    <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/web/amazon_basics_stapler.webp" width="1400" height="1333" alt="AmazonBasics stapler product photo, the physical unit that was reverse-engineered">
    <figcaption>The physical stapler (AmazonBasics) used for this project.</figcaption>
  </figure>

  <h2>2. Assembly</h2>

  <h3>2.1 Closed</h3>
  <div class="gallery cols-2">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/isometric_closed.webp" width="1013" height="770" alt="Assembly, closed, isometric view">
      <figcaption>Isometric view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/right_closed.webp" width="1159" height="427" alt="Assembly, closed, right view">
      <figcaption>Right view</figcaption>
    </figure>
  </div>

  <h3>2.2 Inside</h3>
  <p>Section views show how the magazine, pusher rod and driver blade sit between the cover and the base.</p>
  <div class="gallery cols-2">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/section_iso1.webp" width="1400" height="1082" alt="Assembly, section view from above">
      <figcaption>Section from above</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/section_iso2.webp" width="887" height="803" alt="Assembly, section view from below">
      <figcaption>Section from below</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/section_right.webp" width="1188" height="436" alt="Assembly, section view, right">
      <figcaption>Section, right view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/section_right_back.webp" width="1079" height="492" alt="Assembly, section view, right-back">
      <figcaption>Section, right-back view</figcaption>
    </figure>
  </div>

  <h3>2.3 Exploded</h3>
  <figure>
    <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/exploded_right.webp" width="1180" height="942" alt="Assembly, exploded view from the right, showing every part in order">
    <figcaption>Exploded view from the right</figcaption>
  </figure>
  <figure>
    <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/exploded_front.webp" width="358" height="940" alt="Assembly, exploded view from the front">
    <figcaption>Exploded view from the front</figcaption>
  </figure>

  <h3>2.4 Open</h3>
  <figure>
    <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/top_open.webp" width="999" height="189" alt="Assembly, open, top view">
    <figcaption>Fully open, top view</figcaption>
  </figure>
  <figure>
    <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Assembly/web/front_top_open.webp" width="150" height="784" alt="Assembly, open, front-top view">
    <figcaption>Fully open, front-top view</figcaption>
  </figure>

  <h2>3. The 13 parts</h2>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_1/web/isometric.webp" width="1076" height="730" alt="Top cover, isometric view">
      <figcaption>Top cover</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_2/web/isometric.webp" width="1108" height="783" alt="Base, isometric view">
      <figcaption>Base</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_3/web/isometric.webp" width="1100" height="661" alt="Upper channel, isometric view">
      <figcaption>Upper channel</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_4/web/isometric.webp" width="1368" height="885" alt="Staple magazine, isometric view">
      <figcaption>Staple magazine</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_5/web/isometric.webp" width="1137" height="694" alt="Bottom plate, isometric view">
      <figcaption>Bottom plate</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_6/web/isometric.webp" width="1342" height="838" alt="Anvil plate, isometric view">
      <figcaption>Anvil plate</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_7/web/isometric.webp" width="1047" height="741" alt="Staple pusher, isometric view">
      <figcaption>Staple pusher</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_8/web/isometric.webp" width="193" height="833" alt="Hinge pin, isometric view">
      <figcaption>Hinge pin</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_9/web/isometric.webp" width="1100" height="673" alt="Pusher rod, isometric view">
      <figcaption>Pusher rod</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_10/web/isometric.webp" width="289" height="737" alt="Shaped pin, isometric view">
      <figcaption>Shaped pin</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_11/web/isometric.webp" width="621" height="864" alt="Driver blade, isometric view">
      <figcaption>Driver blade</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_12/web/isometric.webp" width="945" height="699" alt="Anvil pin, isometric view">
      <figcaption>Anvil pin</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_13/web/isometric.webp" width="1164" height="976" alt="Anvil button, isometric view">
      <figcaption>Anvil button</figcaption>
    </figure>
  </div>

  <details class="more">
    <summary>Show 47 more views of the parts</summary>
  <h4>Top cover</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_1/web/front.webp" width="878" height="769" alt="Top cover, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_1/web/top.webp" width="937" height="226" alt="Top cover, top view">
      <figcaption>Top view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_1/web/right.webp" width="1107" height="231" alt="Top cover, right view">
      <figcaption>Right view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_1/web/bottom.webp" width="1166" height="272" alt="Top cover, bottom view">
      <figcaption>Bottom view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_1/web/section.webp" width="966" height="682" alt="Top cover, section view">
      <figcaption>Section view</figcaption>
    </figure>
  </div>
  <h4>Base</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_2/web/front.webp" width="1161" height="863" alt="Base, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_2/web/top.webp" width="1108" height="300" alt="Base, top view">
      <figcaption>Top view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_2/web/right.webp" width="1108" height="231" alt="Base, right view">
      <figcaption>Right view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_2/web/bottom.webp" width="1125" height="304" alt="Base, bottom view">
      <figcaption>Bottom view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_2/web/section.webp" width="1007" height="726" alt="Base, section view">
      <figcaption>Section view</figcaption>
    </figure>
  </div>
  <h4>Upper channel</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_3/web/front.webp" width="789" height="1076" alt="Upper channel, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_3/web/top.webp" width="1109" height="146" alt="Upper channel, top view">
      <figcaption>Top view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_3/web/right.webp" width="1108" height="185" alt="Upper channel, right view">
      <figcaption>Right view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_3/web/bottom.webp" width="1113" height="148" alt="Upper channel, bottom view">
      <figcaption>Bottom view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_3/web/section.webp" width="1022" height="748" alt="Upper channel, section view">
      <figcaption>Section view</figcaption>
    </figure>
  </div>
  <h4>Staple magazine</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_4/web/front.webp" width="916" height="765" alt="Staple magazine, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_4/web/top.webp" width="1108" height="181" alt="Staple magazine, top view">
      <figcaption>Top view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_4/web/right.webp" width="1379" height="187" alt="Staple magazine, right view">
      <figcaption>Right view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_4/web/bottom.webp" width="1109" height="181" alt="Staple magazine, bottom view">
      <figcaption>Bottom view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_4/web/section.webp" width="1400" height="941" alt="Staple magazine, section view">
      <figcaption>Section view</figcaption>
    </figure>
  </div>
  <h4>Bottom plate</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_5/web/front.webp" width="1176" height="281" alt="Bottom plate, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_5/web/top.webp" width="1380" height="365" alt="Bottom plate, top view">
      <figcaption>Top view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_5/web/right.webp" width="1400" height="109" alt="Bottom plate, right view">
      <figcaption>Right view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_5/web/bottom.webp" width="1109" height="300" alt="Bottom plate, bottom view">
      <figcaption>Bottom view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_5/web/section.webp" width="1080" height="658" alt="Bottom plate, section view">
      <figcaption>Section view</figcaption>
    </figure>
  </div>
  <h4>Anvil plate</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_6/web/front.webp" width="1109" height="96" alt="Anvil plate, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_6/web/top.webp" width="647" height="1081" alt="Anvil plate, top view">
      <figcaption>Top view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_6/web/right.webp" width="821" height="108" alt="Anvil plate, right view">
      <figcaption>Right view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_6/web/bottom.webp" width="463" height="764" alt="Anvil plate, bottom view">
      <figcaption>Bottom view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_6/web/section.webp" width="798" height="518" alt="Anvil plate, section view">
      <figcaption>Section view</figcaption>
    </figure>
  </div>
  <h4>Staple pusher</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_7/web/front.webp" width="816" height="466" alt="Staple pusher, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_7/web/top.webp" width="976" height="611" alt="Staple pusher, top view">
      <figcaption>Top view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_7/web/right.webp" width="816" height="301" alt="Staple pusher, right view">
      <figcaption>Right view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_7/web/bottom.webp" width="1152" height="717" alt="Staple pusher, bottom view">
      <figcaption>Bottom view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_7/web/section.webp" width="1154" height="1037" alt="Staple pusher, section view">
      <figcaption>Section view</figcaption>
    </figure>
  </div>
  <h4>Hinge pin</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_8/web/front.webp" width="133" height="545" alt="Hinge pin, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_8/web/top.webp" width="392" height="394" alt="Hinge pin, top view">
      <figcaption>Top view</figcaption>
    </figure>
  </div>
  <h4>Pusher rod</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_9/web/front.webp" width="645" height="645" alt="Pusher rod, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_9/web/top.webp" width="1108" height="84" alt="Pusher rod, top view">
      <figcaption>Top view</figcaption>
    </figure>
  </div>
  <h4>Shaped pin</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_10/web/front.webp" width="324" height="905" alt="Shaped pin, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_10/web/top.webp" width="510" height="512" alt="Shaped pin, top view">
      <figcaption>Top view</figcaption>
    </figure>
  </div>
  <h4>Driver blade</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_11/web/front.webp" width="854" height="908" alt="Driver blade, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_11/web/top.webp" width="971" height="357" alt="Driver blade, top view">
      <figcaption>Top view</figcaption>
    </figure>
  </div>
  <h4>Anvil pin</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_12/web/top.webp" width="972" height="382" alt="Anvil pin, top view">
      <figcaption>Top view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_12/web/section.webp" width="398" height="1123" alt="Anvil pin, section view">
      <figcaption>Section view</figcaption>
    </figure>
  </div>
  <h4>Anvil button</h4>
  <div class="gallery cols-3">
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_13/web/front.webp" width="645" height="642" alt="Anvil button, front view">
      <figcaption>Front view</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Stapler-CAD-Model/Part_13/web/top.webp" width="880" height="761" alt="Anvil button, top view">
      <figcaption>Top view</figcaption>
    </figure>
  </div>
  </details>
  `,
};
