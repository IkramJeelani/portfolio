/* This project's full card + page data. Registers itself into
   window.PROJECT_DATA — data.js's PROJECT_ORDER array (and a matching
   <script> tag in index.html + project.html) decide if/where it appears.

   Fields:
     id       REQUIRED, unique, and must match its entry in data.js's
              PROJECT_ORDER. Also becomes the URL: project.html?id=...
              — changing it later breaks any existing link/bookmark.
     title    shown on the card and the project page.
     image    main picture, also used for link previews (JPG or PNG).
     thumb    optional lighter copy for the home page card.
     hero     optional lighter copy for the top of the project page.
              scripts/generate-web-images.py makes both.
     date     free-text, e.g. "Jan 24 - May 24" — omit to hide it.
     summary  one line on the home page card: what it does and the result.
     role     optional, shown beside the date, e.g. "Team lead, 4-person team".
     facts    optional key numbers under the title, [value, label] pairs.
     skills   optional, names exactly as in SKILLS (data.js). Those skills
              then link to this project.
     tech     array of tag strings shown on the card and page.
     links    array of { label, url } buttons on the project page.
     body     the free-form "in-depth" page content — an inline template
              string, right here. See data.js §6 for the building blocks
              (headings, images, galleries, tables, video, etc.). Avoid
              typing a lone backtick (`) or the characters ${ inside it —
              they have special meaning in a template string. */
window.PROJECT_DATA = window.PROJECT_DATA || {};
window.PROJECT_DATA["dc-motor-speed-controller-using-8051-mcu"] = {
  id: "dc-motor-speed-controller-using-8051-mcu",
  title: "DC Motor Speed Controller",
  image: "assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/display.jpg",
  thumb: "assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/web/card.webp",
  hero: "assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/web/display.webp",
  date: "Nov - Dec 2025",
  summary: "Closed-loop fan control on an 8051 microcontroller. Held speed to within 60 RPM of target in three tests.",
  role: "3-person team",
  facts: [
    ["60 RPM", "largest error in the three tests shown"],
    ["8", "selectable speeds, 0 to 2400 RPM"],
    ["10 RPM", "live display resolution"],
  ],
  skills: ["C"],
  tech: ["8051", "PWM", "Closed-Loop Control", "C"],
  links: [
    { label: "Report (PDF, 1.3 MB)", url: "assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/report.pdf" },
    { label: "Code on GitHub", url: "https://github.com/IkramJeelani/portfolio/blob/main/assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/code.c" },
  ],
  body: `
  <h2>1. Introduction</h2>
  <p>A closed-loop speed controller for a DC motor/fan using an 8051 development board. A 3-bit DIP switch
  selects one of 8 desired speeds (0 to 2400 RPM). The controller measures the fan's actual
  speed from its tachometer output and adjusts a PWM signal driving a MOSFET so the fan
  converges toward the selected desired speed. The measured RPM is displayed on a multiplexed 3-digit seven-segment display
  with 10 RPM resolution. Built as a
  3-person team project for my Digital Logic &amp; Microcontroller (MSE 352) course. I worked
  on a bit of everything and did most of the calculations.</p>
  <p><strong>Note:</strong> The course permitted unrestricted use of generative AI for writing the C code. However, each team member was individually questioned on the code and the project's functionality as part of the assessment, requiring a thorough understanding of the implementation.</p>

  <h2>2. How it works</h2>

  <figure>
    <img loading="lazy" src="assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/web/schematic.webp" width="1400" height="901"
        alt="Schematic: 8051, DIP switch, three 7-segment displays, and the MOSFET PWM driver stage">
    <figcaption>Full schematic: DIP switch input, 8051, multiplexed 7-segment displays, and the MOSFET gate-drive stage for the fan.</figcaption>
  </figure>

  <ul>
    <li><strong>Speed selection:</strong> The DIP switch (P1.0 to P1.2, active-low) indexes a lookup table mapping 8 input levels to desired speeds from 0-2400 RPM.</li>
  </ul>

  <table>
    <thead>
      <tr><th>Input</th><th>PWM %</th><th>Desired RPM</th></tr>
    </thead>
    <tbody>
      <tr><td>000</td><td>0</td><td>0</td></tr>
      <tr><td>001</td><td>40</td><td>960</td></tr>
      <tr><td>010</td><td>50</td><td>1200</td></tr>
      <tr><td>011</td><td>60</td><td>1440</td></tr>
      <tr><td>100</td><td>70</td><td>1680</td></tr>
      <tr><td>101</td><td>80</td><td>1920</td></tr>
      <tr><td>110</td><td>90</td><td>2160</td></tr>
      <tr><td>111</td><td>100</td><td>2400</td></tr>
    </tbody>
  </table>

  <ul>
    <li><strong>Speed measurement:</strong> Timer1 operates as a free-running 16-bit timer; consecutive rising edges of the tachometer signal (P2.4) are used to measure the pulse period, which is converted to RPM and smoothed with a 3-sample moving average.</li>

    <li><strong>Control loop:</strong> Whenever a new sample is available, the controller compares the reference RPM with the measured RPM and adds a correction to the duty cycle in proportion to the error. An effective &plusmn;100 RPM deadband prevents small errors from causing unnecessary corrections: the code ignores errors under 20 RPM, and because it divides the error by 100 in whole numbers, the duty cycle only changes once the error reaches 100 RPM. A maximum duty change of 3 counts per update limits the controller's response and reduces the tendency to overshoot.</li>

    <li><strong>PWM generation/drive:</strong> Timer0 generates the PWM waveform on P2.3 using interrupts, with the high- and low-time intervals determined by the controller's duty-cycle command. P2.3 drives a MOSFET that switches the fan's supply, converting the controller's output into a variable fan speed.</li>

    <li><strong>Display:</strong> The measured RPM is rounded to the nearest 10 RPM and displayed on a multiplexed 3-digit common-anode seven-segment display. Transistor switches independently enable each digit during multiplexing.</li>
  </ul>

  <h2>3. Results</h2>

  <p>The fan settled within 60 RPM of the target at the three setpoints shown below. The remaining
  error is mainly the &plusmn;100 RPM deadband: inside it the duty cycle stops changing, so the speed is left
  where it is. A finer correction step would bring it closer. The limited duty change size also helps
  reduce overshoot and oscillation during speed adjustments.</p>

  <div class="gallery">
    <figure>
      <img loading="lazy" src="assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/web/result-140.webp" width="595" height="445"
          alt="Breadboard showing a displayed value of 140, representing 1400 RPM">
      <figcaption>Input: 011 (misprinted as 100 in the report)<br>Desired Output: 1440 RPM<br>Actual Output: 1400 RPM</figcaption>
    </figure>

    <figure>
      <img loading="lazy" src="assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/web/result-186.webp" width="594" height="445"
          alt="Breadboard showing a displayed value of 186, representing 1860 RPM">
      <figcaption>Input: 101<br>Desired Output: 1920 RPM<br>Actual Output: 1860 RPM</figcaption>
    </figure>

    <figure>
      <img loading="lazy" src="assets/Projects/DC-Motor-Speed-Controller-using-8051-MCU/web/result-245.webp" width="596" height="446"
          alt="Breadboard showing a displayed value of 245, representing 2450 RPM">
      <figcaption>Input: 111<br>Desired Output: 2400 RPM<br>Actual Output: 2450 RPM</figcaption>
    </figure>
  </div>
  `,
};
