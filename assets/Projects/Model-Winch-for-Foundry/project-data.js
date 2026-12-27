/* This project's full card + page data. Registers itself into
   window.PROJECT_DATA — data.js's PROJECT_ORDER array (and a matching
   <script> tag in index.html + project.html) decide if/where it appears.
   See assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/project-data.js
   for the full field docs. */
window.PROJECT_DATA = window.PROJECT_DATA || {};
window.PROJECT_DATA["model-winch-for-foundry"] = {
  id: "model-winch-for-foundry",
  title: "Model Winch for Foundry",
  image: "assets/Projects/Model-Winch-for-Foundry/display.jpg",
  thumb: "assets/Projects/Model-Winch-for-Foundry/web/card.webp",
  hero: "assets/Projects/Model-Winch-for-Foundry/web/display.webp",
  date: "Apr - Jul 2026",
  summary: "3-stage gearbox that lifts 1 kg by 120 cm in 14.5 s. Graded 95/100.",
  role: "Team lead, 4-person team",
  facts: [
    ["14.5 s", "to lift 1 kg by 120 cm (target 10-20 s)"],
    ["60:1", "gear reduction over 3 stages"],
    ["AED 73.54", "total cost (budget AED 250)"],
    ["95/100", "project grade"],
  ],
  skills: ["Fusion 360", "FDM 3D Printing"],
  tech: ["Gear Design", "Shaft Design", "Fusion 360", "Mechanical Design"],
  links: [
    { label: "Concept and gear design (PDF, 1.6 MB)", url: "assets/Projects/Model-Winch-for-Foundry/MMMB215%20Project%20Submission%201.pdf" },
    { label: "Shaft stress and fatigue (PDF, 2.5 MB)", url: "assets/Projects/Model-Winch-for-Foundry/MMMB215%20Project%20Submission%202.pdf" },
    { label: "Build and test report (PDF, 1.7 MB)", url: "assets/Projects/Model-Winch-for-Foundry/MMMB215%20Project%20Submission%203.pdf" },
  ],
  body: `
  <h2>1. Introduction</h2>
  <p>A foundry crucible needs to be lifted by a winch at a speed that's neither too fast nor too
  slow: too fast, and the molten metal inside sloshes around, a major safety hazard; too slow,
  and the metal solidifies and fuses to the crucible, ruining it. Built as a 4-person team project
  for MMMB215 (Mechanical Design 1) at the University of Wollongong in Dubai, the task was to
  design a gearbox and shaft system that takes a high-speed motor (11,000 RPM, 2.1 W) and reliably
  reduces it to lift a 1 kg mass by 120 cm within a strict 10-20 second window, while fitting inside a
  200 x 200 mm housing, using an 8 mm shaft, and staying within an AED 250 budget. I led the team.</p>
  <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/initial_model.webp" width="543" height="445" alt="Initial model concept of the winch and gearbox system">

  <h2>2. Gearbox Parameters</h2>

  <h3>2.1 Gear ratio</h3>
  <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/gear_ratio_FBD.webp" width="1400" height="667" alt="Free body diagram of the output shaft and hanging mass used to derive the required gear ratio">
  <p>The required output shaft speed was derived from the lifting constraint. With the mass's
  linear velocity <code>v = rω = x/t</code>, taking the lift height x = 1.2 m at the midpoint of the
  allowed window (t = 15 s) and a drum/shaft radius r = 4 mm:</p>
  <blockquote>0.004 × ω = 1.2 / 15 → ω = 20 rad/s ≈ 191 RPM</blockquote>
  <p>Against the motor's 11,000 RPM input, that's a required total reduction of
  G = 11,000 / 191 ≈ 58. We split it into three stages of 3, 4 and 5, which gives 60:1. The output
  shaft then turns at about 183 RPM, for a predicted lift time of about 15.6 seconds.</p>

  <h3>2.2 Gear specifications</h3>
  <p>All 3 stages use a normal module of 1.5 mm, 20° pressure angle, and 30° helix angle
  (chose helical gears as spur would be too noisy/vibration-prone at the higher-speed stages).
  For the first design, pitch diameter (d), centre distance (a), and addendum (ha) were computed per stage
  from the tooth counts:</p>
  <table>
    <thead>
      <tr><th>Stage</th><th>Pinion teeth</th><th>Gear teeth</th><th>Pinion d (mm)</th><th>Gear d (mm)</th><th>Centre distance a (mm)</th></tr>
    </thead>
    <tbody>
      <tr><td>1</td><td>17</td><td>51</td><td>29.44</td><td>88.33</td><td>58.89</td></tr>
      <tr><td>2</td><td>17</td><td>68</td><td>29.44</td><td>117.78</td><td>73.61</td></tr>
      <tr><td>3</td><td>17</td><td>85</td><td>29.44</td><td>147.22</td><td>88.33</td></tr>
    </tbody>
  </table>
  <p>Addendum (ha) is 1.5 mm for every gear and pinion across all 3 stages.</p>
  <div class="gallery">
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/stage_1_2D.webp" width="925" height="607" alt="2D sketch of Stage 1 gear pair" >
      <figcaption>Stage 1, first design</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/stage_2_2D.webp" width="911" height="651" alt="2D sketch of Stage 2 gear pair">
      <figcaption>Stage 2, first design</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/stage_3_2D.webp" width="916" height="654" alt="2D sketch of Stage 3 gear pair">
      <figcaption>Stage 3, first design</figcaption>
    </figure>
  </div>

  <h3>2.3 Final gears</h3>
  <p>The first set was too large for the 200 x 200 mm housing, so we cut the tooth counts and rearranged
  the layout. The stage ratios, and the 60:1 total, stayed the same. This is the version we built:</p>
  <table>
    <thead><tr><th>Stage</th><th>Pinion teeth</th><th>Gear teeth</th><th>Ratio</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>12</td><td>36</td><td>3:1</td></tr>
      <tr><td>2</td><td>12</td><td>48</td><td>4:1</td></tr>
      <tr><td>3</td><td>12</td><td>60</td><td>5:1</td></tr>
    </tbody>
  </table>

  <figure class="train" data-gears="12/36,12/48,12/60" data-rpm="11000">
    <figcaption><span class="moves">Scroll to turn it. </span>Red pinions drive the grey gears. The ratios are exact; the shafts are
    drawn in a line so every stage is visible.</figcaption>
  </figure>

  <h2>3. CAD Modelling</h2>
  <p>The full assembly was modelled in Fusion 360, shown in the following views:</p>
  <div class="gallery cols-2">
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/isometric.webp" width="734" height="749" alt="Isometric CAD render of the full gearbox assembly">
      <figcaption>Isometric</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/front.webp" width="610" height="469" alt="Front view CAD render of the gearbox assembly">
      <figcaption>Front</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/top.webp" width="610" height="834" alt="Top view CAD render of the gearbox assembly">
      <figcaption>Top</figcaption>
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/right.webp" width="834" height="469" alt="Right side view CAD render of the gearbox assembly">
      <figcaption>Right</figcaption>
    </figure>
  </div>

  <h2>4. Force Analysis</h2>
  <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/force_analysis_shaft_label.webp" width="869" height="503" alt="Labelled diagram of the shafts used in the force analysis">
  <table>
    <thead>
      <tr>
        <th rowspan="2">Shaft</th>
        <th rowspan="2">Speed (RPM)</th>
        <th rowspan="2">Torque (Nm)</th>
        <th colspan="2">Bearing radial force Fr (N)</th>
      </tr>
      <tr><th>Bearing 1</th><th>Bearing 2</th></tr>
    </thead>
    <tbody>
      <tr><td>Shaft 1 (input)</td><td>11,000</td><td>0.001823</td><td>0.15</td><td>0.04</td></tr>
      <tr><td>Shaft 2</td><td>3,666.67</td><td>0.005469</td><td>0.14</td><td>0.24</td></tr>
      <tr><td>Shaft 3</td><td>916.67</td><td>0.021876</td><td>0.22</td><td>1.48</td></tr>
      <tr><td>Shaft 4 (output, critical)</td><td>183.33</td><td>0.109380</td><td>11.63</td><td>19.35</td></tr>
    </tbody>
  </table>
  <p>The output shaft is critical. As designed in aluminium 6063-O, it had a static factor of safety of
  n = 2.44 (Von Mises) and a fatigue factor of n<sub>f</sub> = 3.35 (infinite life). The shafts were later
  3D-printed in PLA instead, which is weaker and less stiff, so the printed output shaft needed a stiffening
  sleeve (see <a href="#assembly">Assembly</a>). Its selected 608 bearing (3.45 kN rated) far exceeds the
  15,000-hour target life.</p>
  <p><em>Full worked calculations are in
  <a href="assets/Projects/Model-Winch-for-Foundry/MMMB215%20Project%20Submission%202.pdf" target="_blank" rel="noopener">Shaft stress and fatigue (PDF)</a>.</em></p>

  <h2>5. Manufacturing</h2>

  <h3>5.1 Shafts</h3>
  <p>3D-printed on an ELEGOO Neptune Pro 4 at 25% infill, printed horizontally so the print
  extrusions run along the shaft's length which makes it stronger against the bending and shear the shafts
  actually experience than a vertical print would be.</p>
  <div class="gallery">
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/shaft_1.webp" width="483" height="362" alt="3D-printed shaft, first example">
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/shaft_2.webp" width="403" height="302" alt="3D-printed shaft, second example">
    </figure>
  </div>

  <h3>5.2 Casing</h3>
  <p>Laser-cut from 6 mm acrylic. Fusion 360 drawings were exported to .dxf, and tolerances for
  the bearing and press-fit holes were tested on a small offcut sheet first.</p>
  <div class="gallery">
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/case_1.webp" width="514" height="385" alt="Laser-cut acrylic casing, first example">
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/case_2.webp" width="1200" height="900" alt="Laser-cut acrylic casing, second example">
    </figure>
  </div>

  <h3>5.3 Gears</h3>
  <p>3D-printed at 25% infill on the ELEGOO Neptune Pro 4 and a Creality K2 Plus, initially with
  rafts for bed adhesion. The rafts proved difficult to remove cleanly, so later reprints skipped
  them.</p>
  <div class="gallery">
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/gears_1.webp" width="628" height="471" alt="3D-printed helical gear, first example">
    </figure>
    <figure>
      <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/gears_2.webp" width="900" height="675" alt="3D-printed helical gear, second example">
    </figure>
  </div>

  <h2 id="assembly">6. Assembly</h2>
  <figure>
    <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/assembly_1.webp" width="505" height="379" alt="Threading a bolt by hand into a hole drilled in a 3D-printed shaft">
    <figcaption>Threading a bolt into the shaft. It cuts its own thread, no tapping needed.</figcaption>
  </figure>
  <figure>
    <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/assembly_2.webp" width="537" height="403" alt="Drilling out a gear hub hole while clamped in a vise">
    <figcaption>Drilling out a gear hub hole so the bolt can pass through.</figcaption>
  </figure>
  <figure>
    <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/assembly_3.webp" width="562" height="421" alt="Pressing a bearing into the acrylic casing and securing it with glue">
    <figcaption>Pressing a bearing into the casing and securing it with acrylic glue.</figcaption>
  </figure>
  <figure>
    <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/assembly_4.webp" width="547" height="411" alt="Two helical gears mounted on their shafts atop the casing base, checked for mesh alignment before final assembly">
    <figcaption>Gears mounted on their shafts and checked for mesh alignment before committing to final assembly.</figcaption>
  </figure>
  <p>In the finished build, shown at the top of this page, the shaft ends are taped at the bearings and a
  taped-in 3D-printed sleeve stiffens the output shaft against bending.</p>

  <h2>7. Bill of Materials</h2>
  <p>Several parts were revised after the first version (v1), notably switching the shafts from
  aluminium to 3D-printed PLA. Final cost was AED 73.54 out of a budget of AED 250:</p>
  <img class="full" loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/BOM.webp" width="1194" height="824" alt="Finalised Bill of Materials table from Project Submission 3, listing every part, material, version, quantity, and cost">

  <h2>8. Results</h2>
  <p>Tested by tying a string to the output shaft with the 1 kg mass attached, then running the
  motor (11,000 RPM input) until the mass was fully lifted. The gearbox lifted the mass 120 cm in
  roughly 14.5 seconds, comfortably inside the 10-20 second requirement and about a second faster than
  the 15.6-second prediction (likely because of the thicker output shaft added to counter bending). The assembly stayed structurally sound throughout: no bearings or shafts
  came loose, no gear teeth broke, the casing held together, and vibration was minimal despite
  the high input RPM.</p>
  <img loading="lazy" src="assets/Projects/Model-Winch-for-Foundry/web/final_result.webp" width="428" height="760" alt="The lifting test in progress: the assembled gearbox raising the 1 kg mass on a string">
  <p>The project component of the course was graded 95/100.</p>
  `,
};
