// The factory mindset: deck shell (title, mindset interlude, evidence band, finale). Edit this file and the matching
// sections of slides.md together; slide producers replace one stub at a time between its `---------- slide:` markers.
// Rerunning scaffold.mjs updates engine files but preserves this talk, even without --scheme light.
// The scheme is the author's choice: `scheme: "light"` keeps every band light for every viewer (the runtime never
// follows the viewer's prefers-color-scheme), so colours below are written for a pale canvas only.
(() => {
  const TITLE = "The factory mindset";

  // ---------- theme: GitHub Universe 2026 light (Mainstage_U26) ----------
  // Brand from the user-supplied "The Factory Mindset.pptx" (Mainstage_U26 light template). Hue tokens (--u-green,
  // --u-blue, ...) are for strokes, fills and large headings (>= 3:1 on the canvas); *-ink tokens are the same hues
  // darkened to >= 4.5:1 for small text. --u-muted and --u-rule are decorative greys, never text. Conventions:
  // blue = tasks/interactions, purple = agent processing/review, green = ready/success, pink = secondary task,
  // black = neutral. The paper and print skins remap every token to Primer light so slides keep working there.
  const UNIVERSE = {
    "--u-canvas": "#f1f5f2", "--u-ink": "#000000", "--u-ink-2": "#424a53", "--u-ink-3": "#59636e",
    "--u-muted": "#b0bac1", "--u-rule": "#d9d9d9",
    "--u-green": "#08872b", "--u-green-2": "#0fbf3e", "--u-green-1": "#5fed83", "--u-green-ink": "#087f2a",
    "--u-blue": "#168ffb", "--u-blue-dk": "#004fa4", "--u-blue-ink": "#004fa4",
    "--u-purple": "#583af7", "--u-purple-dk": "#180e27", "--u-purple-lt": "#ae85ff", "--u-purple-ink": "#583af7",
    "--u-pink": "#f73678", "--u-pink-lt": "#ffe2f3", "--u-pink-br": "#ff7ded", "--u-pink-ink": "#cb2c62",
    "--u-orange": "#e96e12", "--u-orange-dk": "#c05200", "--u-orange-lt": "#ffaba8", "--u-orange-ink": "#b44d00",
    "--u-mustard": "#bba00a", "--u-mustard-ink": "#7f6d07",
    "--u-accent": "#08872b", "--u-accent-ink": "#087f2a", "--ui-accent": "#08872b",
  };
  const NEUTRAL = {
    "--u-canvas": "#f6f8fa", "--u-ink": "#1f2328", "--u-ink-2": "#424a53", "--u-ink-3": "#59636e",
    "--u-muted": "#d1d9e0", "--u-rule": "#d1d9e0",
    "--u-green": "#1a7f37", "--u-green-2": "#2da44e", "--u-green-1": "#aceebb", "--u-green-ink": "#1a7f37",
    "--u-blue": "#0969da", "--u-blue-dk": "#0550ae", "--u-blue-ink": "#0969da",
    "--u-purple": "#8250df", "--u-purple-dk": "#3e1f79", "--u-purple-lt": "#d8b9ff", "--u-purple-ink": "#8250df",
    "--u-pink": "#bf3989", "--u-pink-lt": "#ffeff7", "--u-pink-br": "#e85aad", "--u-pink-ink": "#bf3989",
    "--u-orange": "#bc4c00", "--u-orange-dk": "#953800", "--u-orange-lt": "#ffd8b5", "--u-orange-ink": "#bc4c00",
    "--u-mustard": "#9a6700", "--u-mustard-ink": "#9a6700",
    "--u-accent": "#1a7f37", "--u-accent-ink": "#1a7f37", "--ui-accent": "#1a7f37",
  };
  // Shared theme CSS. Every rule reads the --u-* tokens; rules that restyle runtime parts (band headers, kickers,
  // letter titles) are scoped to the universe skin so paper and print keep the starter look.
  const U = 'html[data-skin="universe"]';
  const themeCss = `
    :root { --u-mx: 64px; --u-my: 56px; --u-dwdth: 100; --u-r: 12px; --u-stroke: 2px; }
    ${U}, ${U} body { background: var(--u-canvas); }
    ${U} body.light { color: var(--u-ink); }
    /* Universe headings: Mona Sans at regular weight, tight leading and tracking, two-tone via .u-em or --lg */
    ${U} .stage .ch { font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); }
    ${U} body.light .l-grad .ch { background-image: linear-gradient(var(--lg, var(--u-ink)), var(--lg, var(--u-ink))); }
    ${U} body.light .kicker { color: var(--u-ink); font-weight: 400; letter-spacing: .14em; }
    /* band headers: solid two-tone title, thin outlined transparent tiles, no glows or thick rules */
    ${U} .bh-head h2 { font-size: 140px; line-height: 1.04; letter-spacing: -0.035em; }
    ${U} body.light .bh .l-grad .ch { background-image: linear-gradient(var(--u-ink), var(--u-ink)); }
    ${U} body.light .bh-head h2 > .l-grad:not(:first-child):last-child .ch { background-image: linear-gradient(var(--bh), var(--bh)); }
    ${U} body.light .bh-sub { color: var(--u-ink-2); font-variation-settings: "wght" 400, "wdth" 100; }
    ${U} body.light .bh-q { border-left-width: var(--u-stroke); color: var(--bh2); font-variation-settings: "wght" 400, "wdth" 100; }
    ${U} body.light .bh-mrow.on i:not(.hd) { box-shadow: none; }
    ${U} body.light .bh-mrow i { border-radius: 0; }
    ${U} body.light .bh-row li { border: var(--u-stroke) solid var(--u-ink); border-radius: var(--u-r); background: transparent; }
    ${U} body.light .bh-row li:hover { border-color: var(--bh); background: transparent; }
    ${U} body.light .bh-t { font-variation-settings: "wght" 400, "wdth" 100; }
    ${U} body.light .bh-n { color: var(--bh2); font-weight: 400; }

    /* slide kit: .u-slide root, .u-eyebrow, .u-h (+ .u-em second tone), .u-lede, .u-card, .u-pill, .u-node, .u-px */
    .u-slide { position: relative; width: 100%; height: 100%; padding: calc(var(--u-my) + 96px) var(--u-mx) var(--u-my);
      color: var(--u-ink); font: 400 36px/1.35 var(--sans); text-align: left; }
    .u-evidence { --u-accent: var(--u-purple); --u-accent-ink: var(--u-purple-ink); }
    /* process bands (design, review, scale): blue accent, mirroring .u-evidence */
    .u-process { --u-accent: var(--u-blue); --u-accent-ink: var(--u-blue-ink); }
    .u-eyebrow { position: absolute; left: var(--u-mx); top: var(--u-my); margin: 0; font: 400 22px/1 var(--mono);
      letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; color: var(--u-ink); }
    .u-h { margin: 0; font: 400 112px/1.08 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth);
      letter-spacing: -0.035em; color: var(--u-ink); text-wrap: balance; }
    .u-h .u-em, .u-em { color: var(--u-accent); }
    .u-h-s { font-size: 80px; }
    .u-lede { margin: 32px 0 0; max-width: 1300px; font-size: 40px; line-height: 1.35; color: var(--u-ink-2); }
    .u-mono { font-family: var(--mono); letter-spacing: .08em; text-transform: uppercase; }
    .u-ink-3 { color: var(--u-ink-3); }
    .u-num { font: 400 160px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
    .u-card { --u-c: var(--u-ink); border: var(--u-stroke) solid var(--u-c); border-radius: var(--u-r); background: transparent;
      padding: 28px 32px; }
    .u-pill { --u-c: var(--u-ink); display: inline-flex; align-items: center; gap: 10px; padding: 8px 18px;
      border: var(--u-stroke) solid var(--u-c); border-radius: 999px; font: 400 20px/1 var(--mono); letter-spacing: .1em;
      text-transform: uppercase; color: var(--u-ink); white-space: nowrap; }
    .u-pill.on { background: var(--u-c); color: var(--u-canvas); }
    .u-node { --u-c: var(--u-ink); width: 14px; height: 14px; border-radius: 50%; background: var(--u-canvas);
      border: var(--u-stroke) solid var(--u-c); }
    .u-wire { stroke: var(--u-ink); stroke-width: 2; fill: none; }
    .u-blue { --u-c: var(--u-blue); } .u-purple { --u-c: var(--u-purple); } .u-green { --u-c: var(--u-green); }
    .u-pink { --u-c: var(--u-pink); } .u-orange { --u-c: var(--u-orange); } .u-mustard { --u-c: var(--u-mustard); }
    .u-black { --u-c: var(--u-ink); }
    /* pixel-art clusters: title and section-opening slides only; sharp solid squares on a --u-px grid */
    .u-px { --u-px: 32px; position: absolute; display: grid; grid-auto-rows: var(--u-px); grid-auto-columns: var(--u-px); }
    .u-px > i { display: block; width: var(--u-px); height: var(--u-px); background: var(--u-c, var(--u-ink)); }
  `;
  // ---------- shell CSS: producer helpers, title and finale ----------
  // Content slides render `section.slide > div.u-slide` (the runtime positions .slide; .u-slide is the kit's padded
  // frame). Shared helper classes use the sh- prefix; slide-local classes use s-<slide-id>-.
  const css = `${themeCss}
    .sh-label { margin-top: 48px; }
    .sh-stub .u-lede { max-width: 1400px; }
    /* band header: keep the dramatic question on one line, clear of the slide row */
    .slide.bh .bh-q { width: max-content; max-width: 1640px; }

    /* title: Universe bold-face opening. A giant heavy, wide wordmark with one green glyph, a flat band of original
       rounded critter silhouettes that slides in and ends in a large character face, framed by thin grid rules. */
    .s-title { position: absolute; inset: 0; color: var(--u-ink); background: var(--u-canvas);
      --s-title-k1: var(--u-green-1); --s-title-k2: var(--u-mustard); --s-title-k3: var(--u-purple-dk);
      --s-title-k4: var(--u-purple-lt); --s-title-k5: var(--u-pink); --s-title-k6: var(--u-orange-dk);
      --s-title-k7: var(--u-purple); --s-title-k8: #8aec8e; --s-title-k9: #e24c7c; }
    .s-title-art { position: absolute; inset: 0; width: 1920px; height: 1080px; pointer-events: none; overflow: hidden; }
    .s-title-rule { stroke: var(--u-rule); stroke-width: 2; fill: none; shape-rendering: crispEdges; }
    .s-title-kicker, .s-title-cue { position: absolute; margin: 0; font: 400 22px/1 var(--mono); letter-spacing: .14em;
      text-transform: uppercase; white-space: nowrap; }
    .s-title-kicker { left: 96px; top: 25px; color: var(--u-ink); }
    .s-title-cue { left: 96px; top: 1029px; color: var(--u-ink-3); }
    .slide.s-title .s-title-h { position: absolute; left: 80px; top: 82px; margin: 0; font: 400 212px/1.08 var(--display);
      letter-spacing: -0.012em; text-transform: uppercase; color: var(--u-ink); white-space: nowrap; }
    .slide.s-title .s-title-h .line { display: block; }
    .slide.s-title .s-title-h .ch { font-variation-settings: "wght" 900, "wdth" 125; }
    .slide.s-title .s-title-h .s-title-dot { color: var(--u-green); }
    .s-title-sub { position: absolute; right: 96px; top: 392px; margin: 0; text-align: right; font: 400 52px/1.05 var(--display);
      font-variation-settings: "wght" 600, "wdth" 112; letter-spacing: -0.02em; color: var(--u-ink); }
    .s-title-k1 { fill: var(--s-title-k1); } .s-title-k2 { fill: var(--s-title-k2); } .s-title-k3 { fill: var(--s-title-k3); }
    .s-title-k4 { fill: var(--s-title-k4); } .s-title-k5 { fill: var(--s-title-k5); } .s-title-k6 { fill: var(--s-title-k6); }
    .s-title-k7 { fill: var(--s-title-k7); } .s-title-k8 { fill: var(--s-title-k8); } .s-title-k9 { fill: var(--s-title-k9); }
    .s-title-body { fill: var(--u-purple-dk); }
    .s-title-plate { fill: var(--u-purple-lt); }
    .s-title-white { fill: #ffffff; }
    .s-title-cheek { fill: var(--u-pink); }
    .s-title-smile { fill: none; stroke: var(--u-purple-dk); stroke-width: 9; stroke-linecap: round; }
    .s-title-row, .s-title-face { transform-box: view-box; }
    .active .s-title-h .ch { animation: s-title-settle .62s cubic-bezier(.2,.9,.2,1) both calc(var(--i) * 28ms + .1s); }
    .active .s-title-h .s-title-dot { animation: s-title-pop .42s cubic-bezier(.2,.9,.2,1) both 1.05s; }
    .active .s-title-sub, .active .s-title-kicker { animation: s-title-up .7s cubic-bezier(.2,.9,.2,1) both .8s; }
    .active .s-title-row { animation: s-title-slide 1.1s cubic-bezier(.16,.84,.24,1) both calc(var(--d) * 1ms + 250ms); }
    .active .s-title-face { animation: s-title-face .8s cubic-bezier(.2,1.2,.4,1) both 1.05s; }
    .active .s-title-cue { animation: s-title-blink 1.2s steps(2, jump-none) 2s 6 both; }
    .s-title.s-title-still *, .s-title.s-title-still .ch { animation: none !important; }
    /* letters and labels land before they turn fully opaque, so nothing legible ever crosses another line */
    @keyframes s-title-settle { from { opacity: 0; transform: translateY(.18em); } 75% { opacity: .5; transform: none; } to { opacity: 1; transform: none; } }
    @keyframes s-title-pop { from { opacity: 0; transform: scale(.2); } 75% { opacity: .5; transform: none; } to { opacity: 1; transform: none; } }
    @keyframes s-title-up { from { opacity: 0; transform: translateY(16px); } 75% { opacity: .5; transform: none; } to { opacity: 1; transform: none; } }
    @keyframes s-title-slide { from { transform: translateX(-1400px); } to { transform: none; } }
    @keyframes s-title-face { from { opacity: 0; transform: translateX(160px); } to { opacity: 1; transform: none; } }
    @keyframes s-title-blink { from { opacity: 0; } to { opacity: 1; } }

    /* finale: three large lines and a pointer to the docs */
    .s-finale { position: absolute; inset: 0; color: var(--u-ink); }
    .s-finale-k { position: absolute; left: 96px; top: 136px; margin: 0; font: 400 44px/1.1 var(--display);
      font-variation-settings: "wght" 400, "wdth" 100; letter-spacing: -0.02em; color: var(--u-ink); }
    .s-finale-h { position: absolute; left: 92px; top: 268px; margin: 0; font: 400 120px/1.1 var(--display);
      font-variation-settings: "wght" 400, "wdth" 100; letter-spacing: -0.035em; color: var(--u-ink); }
    .s-finale-h > span { display: block; white-space: nowrap; }
    .s-finale-link { position: absolute; left: 96px; top: 744px; text-decoration: none; }
    .s-finale-link:hover { background: var(--u-green); border-color: var(--u-green); color: var(--u-canvas); }
    .s-finale-link:focus-visible { outline: 3px solid var(--u-green); outline-offset: 4px; }
    .s-finale .u-px { --u-px: 32px; right: 128px; top: 136px; }
    .s-finale .u-px > i { grid-column: var(--c); grid-row: var(--r); }
    .active .s-finale-h > span { animation: rise .8s cubic-bezier(.2,.9,.2,1) both calc(var(--n) * 180ms + .15s); }
    .active .s-finale-link { animation: rise .8s cubic-bezier(.2,.9,.2,1) both .8s; }
  `;
  // Band themes over the light default: flat #F1F5F2 canvas, no glows or pattern (the brand forbids gradients, glows
  // and persistent grids). accent = [band hue, bright, text-safe ink (>= 4.5:1), pale]. Green carries the GitHub
  // brand on the title, the mindset interlude and the finale; evidence is purple because every measurement is of
  // agents' own work (purple = agent processing/review), leaving green for "merged"/success and blue for tasks.
  // The process bands are blue: they show how tasks move through the factory; its small text uses #004fa4.
  const flat = { base: [241, 245, 242], pal: ["#dcf5e3", "#e6efff", "#ece6ff", "#ffe2f3"], grid: [0, 0, 0, 0, 0], pattern: "none", glow: 0, drift: 0, cell: 48, ang: 0, prog: [0] };
  const green = { ...flat, accent: ["#08872b", "#0fbf3e", "#087f2a", "#dcf5e3"] };
  // Runtime synth (M toggles; starts muted). Band music is a list of voice events; fields: runtime.d.ts SynthDef.
  const arp = (note, vol = 0.06) => [{ voice: "bell", note, every: 0.09, vol }];
  const sound = window.CracktroDeck.synth({
    muted: true,
    music: {
      intro: [...arp([60, 64, 67, 72]), { voice: "pad", note: [48, 55, 64], dur: 2.4, vol: 0.03 }],
      quote: [...arp([57, 64, 69, 72], 0.04), { voice: "pad", note: [45, 52, 57, 64], dur: 2.6, vol: 0.025 }],
      mindset: [...arp([60, 67, 72, 76], 0.045), { voice: "pad", note: [48, 55, 60, 67], dur: 2.2, vol: 0.025 }],
      process: arp([62, 65, 69, 74]),
      "evidence": arp([59, 62, 66, 71]),
      finale: [...arp([60, 64, 67, 76], 0.07), { voice: "pad", note: [48, 55, 64, 72], dur: 3, vol: 0.035 }],
    },
  });
  const processTheme = { ...flat, accent: ["#168ffb", "#56adff", "#004fa4", "#e6efff"], music: "process", prog: [0, 2, 5, 7] };
  const THEME = {
    intro: { ...green, music: "intro" },
    quote: { ...flat, accent: ["#f73678", "#ff7ded", "#cb2c62", "#ffe2f3"], music: "quote", prog: [0, 3, 5, 7] },
    mindset: { ...green, music: "mindset", prog: [0, 2, 4, 7] },
    thesis: processTheme,
    process: processTheme,
    review: processTheme,
    scale: processTheme,
    "evidence": { ...flat, accent: ["#583af7", "#ae85ff", "#583af7", "#ece6ff"], music: "evidence", prog: [0, 2, 4, 5, 7] },
    finale: { ...green, music: "finale" },
  };
  // Starter look, kept as the neutral fallback for projectors and print (second in the T cycle).
  const starter = {
    base: [246, 248, 250],
    pal: ["#aceebb", "#b6e3ff", "#6fdd8b", "#d8b9ff"],
    grid: [31, 35, 40, 0.03, 0.05],
    accent: ["#1a7f37", "#2da44e", "#116329", "#dafbe1"],
    cell: 40,
    pattern: "grid",
    glow: 0.5,
    drift: 1,
  };
  const paperProcess = { accent: ["#0969da", "#54aeff", "#0550ae", "#ddf4ff"] };
  // Light skins overlay bands through `light`; T cycles them. None can make the deck dark.
  const SKINS = {
    universe: {
      title: "Universe",
      summary: "GitHub Universe 2026 light: flat pale-green canvas, black type, green, blue and purple accents",
      light: { ...flat },
      tokens: UNIVERSE,
      sound: { wave: "sine", echo: 0.4 },
      loader: { "--ld-bg": "#f1f5f2", "--ld-fg": "#000000", "--ld-muted": "#59636e", "--ld-accent": "#08872b", "--ld-track": "#0000001f" },
    },
    paper: {
      title: "Paper",
      summary: "Starter look: soft grey canvas, faint grid and green and blue glows",
      light: starter,
      bands: {
        thesis: paperProcess,
        process: paperProcess,
        review: paperProcess,
        scale: paperProcess,
        "evidence": { accent: ["#8250df", "#a475f9", "#6639ba", "#fbefff"] },
      },
      tokens: NEUTRAL,
    },
    print: {
      title: "Print",
      summary: "Pure white, no glow or pattern, for bright projectors and print",
      light: { base: [255, 255, 255], glow: 0, pattern: "none" },
      tokens: { ...NEUTRAL, "--u-canvas": "#ffffff" },
      sound: { music: false, echo: 0, volume: 0.7 },
    },
  };
  // ---------- bands, solo rows and tours ----------
  // group -> header. Solo groups have no BANDS entry, so no header slide; SOLO labels their rows.
  const BANDS = {
    // How the factory works, split into three mindset shifts: each band names what you stop doing by hand and the
    // process you build instead. The first keeps the `process` id so existing #process links still open it.
    process: {
      title: "Design the line",
      subtitle: "Stop writing each change. Declare where agents run and what they may touch.",
      id: "process",
      kicker: "Coding to designing",
      question: "Where do agents run, and what are they allowed to do?",
      icon: "shieldCheck",
    },
    review: {
      title: "Review the process",
      subtitle: "Stop reading every line. Build the checks and loops that earn your trust.",
      id: "review-the-process",
      kicker: "Reading to trusting",
      question: "When can you trust the line without reading every line?",
      icon: "check",
    },
    scale: {
      title: "Scale the factory",
      subtitle: "Stop fixing each change. Improve the line that makes all of them.",
      id: "scale-the-factory",
      kicker: "Fixing to improving",
      question: "How does one factory become many and stay consistent?",
      icon: "repo",
    },
    "evidence": {
      title: "gh-aw builds gh-aw",
      subtitle: "Measured on its own repository",
      id: "evidence",
      kicker: "Evidence",
      question: "Does a factory of agentic workflows actually ship, run and get adopted?",
      icon: "github",
    },
  };
  const SOLO = { intro: "Title", quote: "Augmentation, automation, reconstruction", mindset: "Automation today", thesis: "The factory mindset", finale: "Finale" };
  // name -> { title, summary, bands?, slides? }; open with #<id>&tour=<name>. Short tours list content ids only.
  const TOURS = {
    short: {
      title: "Five-minute tour",
      summary: "The idea, how a workflow runs safely and gets reviewed, how agent pull requests land, whether they are adopted, and the close",
      slides: ["title", "factory-mindset", "safety-and-control", "ready-for-review", "how-prs-land", "delivered-is-not-adopted", "finale"],
    },
    full: {
      title: "Full talk",
      summary: "Every slide: title, the reconstruction quote, automation today, the factory mindset, how the factory works in three mindset shifts (design the line, review the process, scale the factory), the gh-aw evidence band and the finale",
      bands: ["intro", "quote", "mindset", "thesis", "process", "review", "scale", "evidence", "finale"],
    },
  };
  const EYEBROW = "The factory mindset";

  window.CracktroDeck.create({
    width: 1920,
    height: 1080,
    scheme: "light",
    css,
    themes: THEME,
    skin: "universe",
    bands: BANDS,
    solo: SOLO,
    tours: TOURS,
    last: "finale",
    tokens: UNIVERSE,
    loader: { tokens: SKINS.universe.loader },
    skins: SKINS,
    sound,
    type: {
      sans: '"Mona Sans", -apple-system, "Segoe UI", sans-serif',
      mono: '"Monaspace Neon", ui-monospace, Menlo, monospace',
      faces: [
        { family: "Mona Sans", src: 'url("fonts/MonaSansVF.woff2") format("woff2")', weight: "200 900", stretch: "100% 125%", display: "block" },
        { family: "Monaspace Neon", src: 'url("fonts/MonaspaceNeonVF.woff") format("woff")', weight: "200 800", display: "block" },
      ],
    },
    captions: window.CracktroCaptions,
    voice: window.CracktroVoice,
    slides: ({ h, s, letters, resetIndex, stepper }) => {
      // how(): names a stepper paint for slides that animate differently on entry, forward/back steps and PDF stills.
      // onNext never lands on step 0 and onPrev never lands on the last step, so those mean the slide was just entered.
      const how = (k, n, { direction, instant }) =>
        instant ? "still" : (direction > 0 ? k === 0 : k === n) ? "enter" : direction > 0 ? "next" : "prev";
      // ---------- producer helpers ----------
      // eyebrow(): the deck's small top-left label. label(): the measured/illustrative tag (one line, uppercase pill).
      // frame(): `section.slide > div.u-slide` with extra root classes ("u-evidence" / "u-process" on those bands).
      // px(cells): a .u-px pixel cluster from [col, row, colourClass, delayMs] cells (title/openers only).
      // stub(): a placeholder slide; producers replace the whole stub object with their slide. `title` is a string or
      // [plain, accent] (the second part takes the .u-em tone); `kicker` sets the eyebrow, `tag` the label pill.
      const eyebrow = (text = EYEBROW) => h("p", { class: "u-eyebrow" }, text);
      const label = (text = "Illustrative") => h("span", { class: "u-pill sh-label" }, text);
      const frame = (extra, ...kids) => h("section", { class: "slide" }, h("div", { class: `u-slide ${extra || ""}`.trim() }, ...kids));
      const px = (cells, attrs = {}) =>
        h("div", { class: "u-px", "aria-hidden": "true", ...attrs },
          cells.map(([c, r, hue, d = 0]) => h("i", { class: hue, "--c": c, "--r": r, "--d": d })));
      const stub = ({ id, group, title, lede, notes, evidence = false, process = false, kicker = EYEBROW, tag = "Illustrative · placeholder" }) => ({
        id,
        group,
        notes,
        el: frame(`sh-stub${evidence ? " u-evidence" : ""}${process ? " u-process" : ""}`,
          eyebrow(kicker),
          h("h2", { class: "u-h" }, Array.isArray(title) ? [title[0], h("span", { class: "u-em" }, title[1])] : title),
          h("p", { class: "u-lede" }, lede),
          label(tag)),
      });

      // ---------- slide: title ----------
      // The factory mindset: a Universe bold-face opening. Rows of original rounded critters (one silhouette, built
      // in many colours, like units off a line) slide in and end in one large critter face; the wordmark settles.
      // All artwork is drawn here; no mascot or site imagery is used.
      const BAND = { x: 64, y: 528, w: 1792, h: 472 };
      // one silhouette in a 242 x 180 box: rounded back, round crown, a snout bump at the right, flat base, antenna knob
      const CRITTER = "M0 180C0 84 52 12 132 12C188 12 222 52 224 96C240 101 244 123 228 131C220 162 190 180 150 180Z";
      // `body` extends the base downward so the row below always lands on colour, never on the canvas
      const critter = (x, y, k, cls, body = 0) => s("g", { class: cls, transform: `translate(${x} ${y})${k === 1 ? "" : ` scale(${k})`}` },
        body ? s("rect", { x: 0, y: 150, width: 200, height: body }) : null,
        s("path", { d: CRITTER }), s("circle", { cx: 150, cy: 10, r: 12 }), s("rect", { x: 146, y: 10, width: 8, height: 12 }));
      // rows stack top to bottom; within a row the left critter overlaps its right neighbour, so every snout shows
      const rows = [];
      for (let r = 0; r < 3; r++) {
        const tiles = [];
        const x0 = BAND.x - 150 - (r % 2) * 90;
        const last = Math.floor((1470 - x0 - 244) / 172);
        for (let c = last; c >= 0; c--) {
          tiles.push(critter(x0 + c * 172, BAND.y - 24 + r * 160, 1, `s-title-k${((c + 2 * r) % 9) + 1}`, c === last ? 0 : 120));
        }
        rows.push(s("g", { class: "s-title-row", "--d": r * 120 }, tiles));
      }
      // the large face: the same silhouette at 2.7x, with a lavender face plate, one big eye, a cheek and a smile
      const face = s("g", { class: "s-title-face" },
        critter(1188, BAND.y - 34, 2.7, "s-title-body"),
        s("path", { class: "s-title-plate", d: "M1586 640C1660 612 1752 650 1772 742C1800 760 1812 800 1782 822C1764 912 1694 968 1616 964C1546 960 1500 906 1500 820C1500 734 1530 662 1586 640Z" }),
        s("ellipse", { class: "s-title-white", cx: 1640, cy: 752, rx: 52, ry: 66 }),
        s("ellipse", { class: "s-title-body", cx: 1658, cy: 762, rx: 32, ry: 46 }),
        s("circle", { class: "s-title-white", cx: 1670, cy: 740, r: 12 }),
        s("circle", { class: "s-title-cheek", cx: 1690, cy: 866, r: 22 }),
        s("path", { class: "s-title-smile", d: "M1726 880Q1752 896 1774 872" }));
      const rule = (x1, y1, x2, y2) => s("line", { class: "s-title-rule", x1, y1, x2, y2 });
      const art = s("svg", { class: "s-title-art", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
        s("defs", {}, s("clipPath", { id: "s-title-clip" }, s("rect", { x: BAND.x, y: BAND.y, width: BAND.w, height: BAND.h }))),
        s("g", { "clip-path": "url(#s-title-clip)" }, face, rows),
        rule(0, 72, 1920, 72), rule(0, BAND.y, 1920, BAND.y), rule(0, BAND.y + BAND.h, 1920, BAND.y + BAND.h),
        rule(BAND.x, 0, BAND.x, 1080), rule(BAND.x + BAND.w, 0, BAND.x + BAND.w, 1080),
        rule(960, 0, 960, 72), rule(960, BAND.y + BAND.h, 960, 1080));
      resetIndex();
      const word2 = letters("mindset");
      word2.append(h("span", { class: "ch s-title-dot", "--i": 17 }, "."));
      const titleEl = h("section", { class: "slide s-title" },
          art,
          h("p", { class: "s-title-kicker" }, "GitHub Universe 2026"),
          h("h1", { class: "s-title-h" }, letters("The factory"), " ", word2),
          h("p", { class: "s-title-sub" }, "GitHub Agentic", h("br"), "Workflows"),
          h("p", { class: "s-title-cue" }, "Press → to start"));
      const titleSlide = {
        id: "title",
        group: "intro",
        notes:
          "What: The talk's title, The factory mindset, told through GitHub Agentic Workflows.\nWhy: Name the idea first; rows of the same critter, built in every colour like units off a line, end in one face: a process that makes things, with someone behind it.\nWhen: Let the band slide in and the wordmark settle, then press → to start.",
        el: titleEl,
        // reduced motion (Q or the system setting) shows the finished composition at once
        enter() { titleEl.classList.toggle("s-title-still", window.CracktroDeck.reducedMotion()); },
        still() { titleEl.classList.add("s-title-still"); },
      };

      // ---------- slide: finale ----------
      const finale = {
        id: "finale",
        group: "finale",
        notes:
          "What: The factory mindset. Build human-agent processes you trust.\nWhy: Leave one sentence to remember and one place to start.\nWhen: End here; point at the gh-aw docs link and take questions.",
        el: h("section", { class: "slide s-finale" },
          h("p", { class: "s-finale-k" }, "GitHub Agentic Workflows"),
          h("h2", { class: "s-finale-h" },
            h("span", { "--n": 0 }, "The factory mindset."), " ",
            h("span", { "--n": 1 }, "Build human-agent processes"), " ",
            h("span", { "--n": 2, class: "u-em" }, "you trust.")),
          h("a", { class: "u-pill u-green s-finale-link", href: "https://github.github.com/gh-aw/", target: "_blank", rel: "noopener noreferrer" },
            "github.github.com/gh-aw →"),
          px([[1, 1, "u-green"], [2, 2, "u-green"], [3, 1, "u-mustard"]])),
      };

      return [
        titleSlide,

        // ---------- slide: augmentation-automation-reconstruction ----------
        // Quote band, first after the title. Source: Rothschild, Hofman, Mobius, Lucier, Dillon, Goldstein, Immorlica,
        // Slivkins, "From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place", arXiv:2605.29207v2
        // (23 Nov 2026), https://arxiv.org/abs/2605.29207 (abstract). The three stage words are the paper's own lens and
        // the slide's spine; the bracket labels paraphrase the abstract ("accelerate workflows designed for a pre-AI
        // world" / "rebuilt"); the action title is our reading of it. Step 0: the title's first half and the spine, with
        // the third bracket withheld. Step 1: the first two stages recede, Reconstruction takes the pink accent and
        // "Rebuild it." lands in the title and under stage 3. Step 2: the verbatim quote rises in, "the third stage" in pink
        // and its four "rebuilt around" phrases already marked.
        (() => {
          const P = "s-aar";
          const CSS = `
            .${P} { --u-accent: var(--u-pink); --u-accent-ink: var(--u-pink-ink); }
            .${P} .${P}-t { font-size: 64px; line-height: 1.08; }
            .${P} .${P}-t .u-em, .${P}-spine .${P}-c2 { opacity: 0; transition: opacity .6s .2s, color .6s, border-color .6s; }
            .${P}.is-q .${P}-t .u-em, .${P}.is-q .${P}-spine .${P}-c2 { opacity: 1; }
            .${P}.is-q .${P}-t .u-em { color: var(--u-pink-ink); }
            .${P}-spine { position: absolute; left: var(--u-mx); top: 288px; display: grid;
              grid-template-columns: repeat(3, auto); column-gap: 64px; row-gap: 20px; justify-content: start; }
            .${P}-spine .${P}-h { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; margin: 0;
              font: 400 72px/1 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); letter-spacing: -0.035em; }
            .${P}-w3, .${P}-spine .${P}-c2 { margin-left: 72px; }
            .${P}-w { white-space: nowrap; color: var(--u-ink); transition: color .6s; }
            .${P}-w::before { content: attr(data-n) / ""; display: block; margin-bottom: 16px; font: 400 20px/1 var(--mono); letter-spacing: .14em; color: var(--u-ink-3); }
            .${P}-br { box-sizing: border-box; height: 16px; border: var(--u-stroke) solid var(--u-ink-3); border-top: 0; transition: border-color .6s; }
            .${P}-bl { margin: 0; font: 400 20px/1.2 var(--mono); letter-spacing: .12em; text-transform: uppercase;
              color: var(--u-ink-3); transition: color .6s; }
            .${P}-c1 { grid-column: 1 / 3; } .${P}-c2 { grid-column: 3; }
            .${P}.is-q .${P}-w { color: var(--u-ink-3); }
            .${P}.is-q .${P}-w3, .${P}.is-q .${P}-bl.${P}-c2, .${P}-third { color: var(--u-pink-ink); }
            .${P}.is-q .${P}-br.${P}-c2 { border-color: var(--u-pink); }
            .${P}-q { position: absolute; left: var(--u-mx); top: 520px; width: 1640px; margin: 0;
              opacity: 0; transform: translateY(16px); transition: opacity .7s, transform .7s cubic-bezier(.2,.9,.2,1); }
            .${P}.is-k .${P}-q { opacity: 1; transform: none; }
            .${P}-qt { margin: 0; text-indent: -.4em; font: 400 60px/1.22 var(--display); letter-spacing: -0.015em;
              font-variation-settings: "wght" 400, "wdth" 100; color: var(--u-ink); }
            .${P}-qk { padding: 0 .06em; margin: 0 -.06em; border-radius: 6px; background-color: var(--u-pink-lt);
              box-decoration-break: clone; -webkit-box-decoration-break: clone; }
            .${P}-cite { display: block; margin-top: 36px; font: 400 22px/1.5 var(--mono); letter-spacing: .04em;
              font-style: normal; color: var(--u-ink-3); }
            .${P}-cite a { display: block; color: var(--u-ink-3); text-decoration: underline 1px; text-underline-offset: 5px; }
            .${P}-cite a:focus-visible { outline: 3px solid var(--u-pink); outline-offset: 3px; }
            .${P}-still, .${P}-still *, .motion-off .${P} * { transition: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const SRC = "https://arxiv.org/abs/2605.29207";
          const words = ["Augmentation.", "Automation.", "Reconstruction."].map((w, i) =>
            h("span", { class: `${P}-w ${P}-w${i + 1}`, "data-n": `0${i + 1}` }, w));
          const spine = h("div", { class: `${P}-spine` },
            h("p", { class: `${P}-h` }, words[0], " ", words[1], " ", words[2]),
            h("i", { class: `${P}-br ${P}-c1`, "aria-hidden": "true" }), h("i", { class: `${P}-br ${P}-c2`, "aria-hidden": "true" }),
            h("p", { class: `${P}-bl ${P}-c1` }, "Accelerate the pre-AI workflow"), h("p", { class: `${P}-bl ${P}-c2` }, "Rebuild it"));
          const qk = text => h("span", { class: `${P}-qk` }, text);
          const quote = h("blockquote", { class: `${P}-q`, cite: SRC },
            h("p", { class: `${P}-qt` },
              "“…the most consequential disruption resides in ", h("span", { class: `${P}-third` }, "the third stage"),
              " where workflows and markets are rebuilt around ", qk("delegation"), ", ", qk("machine-to-machine interaction"),
              ", ", qk("continuous monitoring"), ", and ", qk("auditable constraints"), ".”"),
            h("cite", { class: `${P}-cite` }, "Rothschild et al., 2026 · arXiv:2605.29207v2 · abstract",
              h("a", { href: SRC, target: "_blank", rel: "noopener noreferrer" },
                "From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place")));
          const title = h("h2", { class: `u-h ${P}-t` }, "Don’t speed up the old line. ", h("span", { class: "u-em" }, "Rebuild it."));
          const root = frame(P, eyebrow("A three-stage lens · Rothschild et al., 2026"), title, spine, quote);
          const slideEl = root.firstChild;

          let step = 0;
          const paint = () => {
            slideEl.classList.toggle("is-q", step >= 1);
            slideEl.classList.toggle("is-k", step >= 2);
          };
          const go = (n, jump) => {
            step = n;
            slideEl.classList.toggle(`${P}-still`, !!jump || window.CracktroDeck.reducedMotion());
            paint();
            if (jump && !window.CracktroDeck.reducedMotion()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
          };
          const SAY = [
            "Don’t speed up the old line. A three-stage lens from Rothschild et al., 2026: Augmentation, Automation, Reconstruction. A bracket under the first two reads: accelerate the pre-AI workflow.",
            "Augmentation and Automation fade; Reconstruction turns pink, the title ends “Rebuild it.” and a bracket under the third reads: rebuild it.",
            "The quote appears: “…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.” Rothschild et al., 2026, arXiv:2605.29207v2. “The third stage” is pink and four phrases are marked: delegation, machine-to-machine interaction, continuous monitoring and auditable constraints.",
          ];
          const st = stepper(2, {
            onStep: (k, n, o) => {
              const via = how(k, n, o);
              if (via === "still") { step = k; slideEl.classList.add(`${P}-still`); paint(); }
              else go(k, via === "enter");
            },
            describe: k => SAY[k],
          });
          return {
            id: "augmentation-automation-reconstruction",
            group: "quote",
            notes:
              "What: Rothschild et al. (arXiv:2605.29207v2, 2026) offer three stages, augmentation, automation and reconstruction; the first two accelerate the pre-AI workflow, and the most consequential disruption is the third, where workflows are rebuilt.\nWhy: An outside, economic framing before the thesis: speeding up the old workflow is not the shift; rebuilding it around delegation, monitoring and auditable constraints is. The quote is verbatim from the abstract.\nWhen: Right after the title; name the three words, land “Rebuild it”, then use CI/CD to ground the automation stage before making the case for rebuilding the line.",
            el: root,
            ...st,
          };
        })(),

        // ---------- slide: automation-ci-cd ----------
        // Automation as the audience already runs it, before the factory thesis. Step 0: a push to main triggers
        // build → test → deploy; a pulse runs the line to "Shipped" on a capped loop: scripted, deterministic work.
        // Step 1 (Peak): the title lands "It stops where judgment starts.", the pipeline mutes, and the hand work CI/CD
        // cannot script drops in between the rails. Step 2: an empty dashed rail branches off the same trigger and ends in a pull request you
        // review: a teaser for #factory-mindset, not its reveal. Illustrative and qualitative; no measured claims.
        (() => {
          const P = "s-acd";
          const TX = 214, Y1 = 500, Y2 = 910;
          const STOPS = [["Build", 700], ["Test", 1000], ["Deploy", 1300]];
          const X0 = 380, XE = 1560;
          const CSS = `
            .${P} { --u-accent: var(--u-pink); --u-accent-ink: var(--u-pink-ink); }
            .${P} .${P}-t { font-size: 80px; line-height: 1.08; }
            .${P}-t > span { display: block; }
            .${P} .${P}-t > .u-em { color: var(--u-pink); opacity: 0; transition: opacity .6s .15s; }
            .${P}.is-gap .${P}-t > .u-em { opacity: 1; }
            .${P}-art { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
            .${P}-ah { fill: var(--u-ink); }
            .${P}-ah2 { fill: var(--u-ink-3); }
            .${P}-br { stroke: var(--u-ink-3); stroke-width: 2; fill: none; }
            .${P}-dash { stroke: var(--u-ink-3); stroke-dasharray: 10 8; }
            .${P}-slot { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 6; }
            .${P}-pulse { fill: var(--u-green); }
            .${P}-lab { position: absolute; margin: 0; font: 400 20px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase;
              white-space: nowrap; color: var(--u-ink-2); }
            .${P} .${P}-trig { position: absolute; left: 64px; top: ${Y1 - 20}px; width: 300px; box-sizing: border-box; justify-content: center;
              padding: 8px 0; color: var(--u-blue-ink); }
            .${P}-st { position: absolute; top: 416px; width: 300px; margin: 0 0 0 -150px; text-align: center;
              font: 400 48px/1 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); letter-spacing: -0.02em; }
            .${P} .${P}-n { position: absolute; width: 28px; height: 28px; margin: -16px 0 0 -16px; transition: background .3s, border-color .3s; }
            .${P} .${P}-n.is-lit { --u-c: var(--u-green); background: var(--u-green); }
            .${P} .${P}-out { position: absolute; left: ${XE + 16}px; top: ${Y1 - 20}px; color: var(--u-green-ink); transition: background .3s, color .3s; }
            .${P} .${P}-out.on { color: var(--u-canvas); }
            .${P}-gap, .${P}-rail { opacity: 0; transition: opacity .6s; }
            .${P} .${P}-main { transition: opacity .6s, background .3s, border-color .3s, color .3s; }
            .${P}.is-gap .${P}-main { opacity: .4; }
            .${P}-big { position: absolute; margin: 0; white-space: nowrap; color: var(--u-ink);
              font: 400 44px/1 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); letter-spacing: -0.02em; }
            .${P}.is-gap .${P}-gap, .${P}.is-rail .${P}-rail { opacity: 1; }
            .${P}-cards { position: absolute; left: ${X0}px; top: 680px; display: flex; gap: 28px; margin: 0; padding: 0; list-style: none; }
            .${P} .${P}-card { padding: 18px 30px; font: 400 32px/1.2 var(--sans); white-space: nowrap; color: var(--u-ink);
              opacity: 0; transform: translateY(-24px); transition: opacity .45s, transform .45s cubic-bezier(.2,.9,.2,1);
              transition-delay: calc(var(--i) * 90ms + .2s); }
            .${P}.is-gap .${P}-card { opacity: 1; transform: none; }
            .${P}.is-rail .${P}-card { opacity: .5; transition-delay: 0s; }
            .${P} .${P}-lab.${P}-pink { color: var(--u-pink-ink); }
            .${P} .${P}-pr { position: absolute; left: ${XE + 16}px; top: ${Y2 - 20}px; color: var(--u-green-ink); }
            .${P}-still, .${P}-still *, .motion-off .${P} * { transition: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const head = (id, cls) => s("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
            s("path", { class: cls, d: "M0 0L10 5L0 10z", "data-cracktro-arrow": "ignore" }));
          const xs = [X0, ...STOPS.map(st => st[1]), XE];
          const segs = xs.slice(1).map((x, i) => s("path", {
            class: "u-wire", d: `M${i ? xs[i] + 18 : xs[i]} ${Y1}H${x - 18}`, "marker-end": `url(#${P}-ah)` }));
          const pulse = s("circle", { class: `${P}-pulse`, cx: X0, cy: Y1, r: 10, opacity: 0 });
          const art = s("svg", { class: `${P}-art`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("defs", {}, head(`${P}-ah`, `${P}-ah`), head(`${P}-ah2`, `${P}-ah2`)),
            s("g", { class: `${P}-main` }, segs, pulse,
              s("path", { class: `${P}-br`, d: `M${X0} 532v12H1710v-12` })),
            s("g", { class: `${P}-rail` },
              s("path", { class: `u-wire ${P}-dash`, d: `M${TX} 524V${Y2}H${XE - 4}`, "marker-end": `url(#${P}-ah2)` }),
              STOPS.map(([, x]) => s("rect", { class: `${P}-slot`, x: x - 28, y: Y2 - 28, width: 56, height: 56, rx: 8 }))));
          const nodes = STOPS.map(([, x]) => h("span", { class: `u-node ${P}-n ${P}-main`, style: { left: `${x}px`, top: `${Y1}px` } }));
          const shipped = h("span", { class: `u-pill u-green ${P}-out ${P}-main` }, "Shipped");
          const title = h("h2", { class: `u-h ${P}-t` },
            h("span", {}, "CI/CD already runs the script."), " ", h("span", { class: "u-em" }, "It stops where judgment starts."));
          const WORK = ["Triage issues", "Fix docs drift", "Chase flaky tests"];
          const root = frame(P, eyebrow("Automation today · CI/CD"), title, art,
            h("p", { class: `${P}-lab`, style: { left: "64px", top: "444px" } }, "Trigger"),
            h("span", { class: `u-pill u-blue ${P}-trig` }, "push to main"),
            STOPS.map(([name, x]) => h("p", { class: `${P}-st ${P}-main`, style: { left: `${x}px` } }, name)),
            nodes, shipped,
            h("p", { class: `${P}-lab ${P}-main`, style: { left: `${X0}px`, top: "562px" } }, "Scripted · same steps every run · nobody types them"),
            h("p", { class: `${P}-lab ${P}-gap ${P}-pink`, style: { left: `${X0}px`, top: "640px" } }, "Still by hand · needs judgment"),
            h("ul", { class: `${P}-cards`, "aria-label": "Still by hand" },
              WORK.map((w, i) => h("li", { class: `u-card u-pink ${P}-card`, "--i": i }, w))),
            h("p", { class: `${P}-big ${P}-rail`, style: { left: `${X0}px`, top: "824px" } }, "Same Actions rails: triggers, runners, permissions"),
            h("span", { class: `u-pill u-green ${P}-pr ${P}-rail` }, "PR · you review"));
          const slideEl = root.firstChild;

          const reduced = () => window.CracktroDeck.reducedMotion();
          const TRAVEL = 1800, PERIOD = 2600, DELAY = 400;
          let step = 0, t0 = 0, lit = 0;
          const light = n => {
            lit = n;
            nodes.forEach((el, i) => el.classList.toggle("is-lit", i < n));
            shipped.classList.toggle("on", n > STOPS.length);
          };
          const paint = () => {
            slideEl.classList.toggle("is-gap", step >= 1);
            slideEl.classList.toggle("is-rail", step >= 2);
          };
          const go = (n, jump) => {
            step = n;
            slideEl.classList.toggle(`${P}-still`, !!jump || reduced());
            paint();
            if (jump && !reduced()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
          };
          const SAY = [
            "CI/CD already runs the script. A push to main triggers a pipeline: build, test, deploy, then Shipped. A pulse runs the line and each station turns green. Under it: scripted, same steps every run, nobody types them.",
            "It stops where judgment starts. The pipeline fades back and three pink cards drop in below it, marked still by hand, needs judgment: triage issues, fix docs drift, chase flaky tests.",
            "A dashed rail branches from the same trigger, labelled same Actions rails: triggers, runners, permissions. Its three stations are empty, and it ends in a pull request you review.",
          ];
          const st = stepper(2, {
            onStep: (k, n, o) => {
              const via = how(k, n, o);
              if (via === "still") {
                step = k;
                slideEl.classList.add(`${P}-still`);
                pulse.setAttribute("opacity", 0);
                light(STOPS.length + 1);
                paint();
                return;
              }
              if (via === "enter") {
                t0 = window.CracktroDeck.now();
                light(o.direction < 0 || reduced() ? STOPS.length + 1 : 0);
                pulse.setAttribute("opacity", 0);
              }
              go(k, via === "enter");
            },
            describe: k => SAY[k],
          });
          return {
            id: "automation-ci-cd",
            group: "mindset",
            notes:
              "What: CI/CD on GitHub Actions is the automation this room already runs: a push to main triggers build, test and deploy, the same scripted steps every run. Illustrative and qualitative; no measured claims.\nWhy: It grounds the quote's automation stage in something familiar, then shows its limit: work that needs judgment (triage, docs drift, flaky tests, cleanup, review prep) is still done by hand.\nWhen: After the quote, before the factory mindset thesis; let the pulse ship, press → for the leftover work, press → for the empty rail, and leave what runs on it to the thesis slide.",
            el: root,
            ...st,
            tick(t) {
              if (reduced()) return;
              const dt = t - t0 - DELAY;
              const loops = window.CracktroDeck.animationLoops();
              const n = Math.floor(Math.max(0, dt) / PERIOD);
              const f = (Math.max(0, dt) % PERIOD) / TRAVEL;
              if (dt < 0 || n >= loops || f > 1) {
                pulse.setAttribute("opacity", 0);
                if (n >= loops && lit <= STOPS.length) light(STOPS.length + 1);
                return;
              }
              const x = X0 + f * (XE - X0);
              pulse.setAttribute("cx", Math.round(x));
              pulse.setAttribute("opacity", 1);
              const reached = xs.slice(1).filter(v => x >= v - 4).length;
              if (reached > lit) light(reached);
            },
          };
        })(),

        // ---------- slide: factory-mindset ----------
        // The thesis. The source deck's pixel mosaic carries the idea: step 0 a pile of code-glyph tiles placed by hand,
        // one at a time and slightly crooked; step 1 the same tiles snap into an ordered factory grid that takes intent in
        // at the top and emits reviewed pull requests at the bottom on a capped loop. Illustrative; no measured claims.
        (() => {
          const P = "s-factory-mindset";
          const CSS = `
            .${P}-col { position: absolute; left: 64px; top: 184px; width: 1000px; }
            .${P}-h { font-size: 88px; line-height: 1.06; }
            .${P}-h > span { display: block; }
            .${P}-h > span + span { margin-top: 40px; transition: opacity .6s .35s; }
            .${P}:not(.is-built) .${P}-h > .u-em { opacity: 0; }
            .${P}-box { position: absolute; left: 1176px; top: 240px; width: 528px; height: 528px; }
            .${P}-frame { position: absolute; inset: 0; border: 2px dashed var(--u-muted); transition: opacity .5s; }
            .${P}.is-built .${P}-frame { opacity: 0; }
            .${P}-t { position: absolute; left: 0; top: 0; width: 66px; height: 66px; background: var(--u-c);
              transition: transform .55s cubic-bezier(.2,.9,.2,1), opacity .4s, filter .4s; will-change: transform; }
            .${P}-t.is-loose { opacity: .45; filter: saturate(.35); }
            .${P}-t.is-hot { filter: brightness(1.3); transition-duration: .55s, .4s, .15s; }
            .${P}-w { --u-c: #ffffff; box-sizing: border-box; border: 2px solid var(--u-rule); display: grid; place-items: center;
              font: 400 36px/1 var(--mono); color: var(--u-ink); }
            .${P}-pk { --u-c: var(--u-pink); } .${P}-mg { --u-c: var(--u-pink-br); }
            .${P}-gd { --u-c: var(--u-green); } .${P}-gb { --u-c: var(--u-green-2); }
            .${P}-pu { --u-c: var(--u-purple); } .${P}-bk { --u-c: var(--u-purple-dk); }
            .${P}-or { --u-c: var(--u-orange); } .${P}-br { --u-c: var(--u-orange-dk); } .${P}-mu { --u-c: var(--u-mustard); }
            .${P}-you { position: absolute; left: 0; top: 0; gap: 6px; background: var(--u-canvas); z-index: 2;
              transition: transform .55s cubic-bezier(.2,.9,.2,1), opacity .3s; }
            .${P}-caret { width: 3px; height: 20px; background: var(--u-ink); animation: ${P}-blink 1s steps(2, jump-none) 8; }
            .${P}.is-built .${P}-you { opacity: 0; }
            .${P}-rev { position: absolute; left: 0; top: 568px; height: 48px; box-sizing: border-box; opacity: 0; transition: opacity .4s .5s; }
            .${P}.is-built .${P}-rev { opacity: 1; }
            .${P}-in { position: absolute; left: 0; top: -72px; transition: opacity .3s; }
            .${P}-scan { position: absolute; left: -16px; top: 0; width: 560px; height: 4px; background: var(--u-ink); opacity: 0; z-index: 2; }
            .${P}-out { position: absolute; left: 0; top: 568px; width: 680px; height: 48px; }
            .${P}-pr { position: absolute; left: 0; top: 0; width: 120px; height: 48px; box-sizing: border-box; display: flex;
              align-items: center; justify-content: center; gap: 8px; border: 2px solid var(--u-green); border-radius: 8px; width: 112px;
              background: var(--u-canvas); font: 400 20px/1 var(--mono); letter-spacing: .08em; color: var(--u-green-ink);
              opacity: 0; transform: translate(0, -36px); transition: transform .45s cubic-bezier(.2,.9,.2,1), opacity .45s; }
            .${P}-pr svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
              animation: ${P}-pop .25s .45s both; }
            .${P}-pr { animation: ${P}-ok .3s .45s both; }
            .${P}-pr.is-back { border-color: var(--u-orange); color: var(--u-orange-ink); animation-name: ${P}-back; }
            @keyframes ${P}-ok { from { border-color: var(--u-muted); color: var(--u-ink); } }
            @keyframes ${P}-back { from { border-color: var(--u-muted); color: var(--u-ink); } }
            @keyframes ${P}-pop { from { transform: scale(0); } }
            .${P}-mode { position: absolute; left: 0; top: 708px; width: 528px; margin: 0; font: 400 22px/1.4 var(--mono); letter-spacing: .12em;
              text-transform: uppercase; color: var(--u-ink); }
            .${P}-still .${P}-t, .${P}-still .${P}-you, .${P}-still .${P}-rev, .${P}-still .${P}-pr, .${P}-still .${P}-frame { transition: none !important; }
            .${P}-still .${P}-caret, .${P}-still .${P}-pr, .${P}-still .${P}-pr svg { animation: none; }
            @media (prefers-reduced-motion: reduce) {
              .${P}-t, .${P}-you, .${P}-rev, .${P}-pr, .${P}-frame { transition: none !important; }
              .${P}-caret, .${P}-pr, .${P}-pr svg { animation: none; }
            }
            @keyframes ${P}-blink { from { transform: scaleY(1); } to { transform: scaleY(.3); } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          // The Universe mosaic from the source slide: pink band on top, greens, purple and black, burnt orange, mustard
          // at the bottom, with white tiles holding code glyphs.
          const MAP = ["MPPMPPMP", "PPWPPMPP", "GgGGgWGg", "gGGgGGgG", "UUKUWUUK", "OoOOOoWO", "YOYYoYYY", "YYYWYYYY"];
          const HUE = { M: "mg", P: "pk", G: "gd", g: "gb", U: "pu", K: "bk", O: "or", o: "br", Y: "mu" };
          const GLYPHS = ["=", "(", ")", "<", "="];
          const CELL = 66;
          const CYCLE = 1600;
          const SPREAD = 1.3;
          const HAND = 10; // tiles a person places before the slide holds: the top row and a little more
          let seed = 7;
          const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
          let glyph = 0;
          const tiles = [];
          MAP.forEach((row, r) => [...row].forEach((ch, c) => {
            const el = ch === "W"
              ? h("i", { class: `${P}-t ${P}-w` }, GLYPHS[glyph++])
              : h("i", { class: `${P}-t ${P}-${HUE[ch]}` });
            tiles.push({
              el, r, c,
              // loose parts on the bench: the grid spread out and knocked crooked, so the snap is a contraction and no tile
              // ever hides another
              pile: `translate(${Math.round(SPREAD * c * CELL - (SPREAD - 1) * 231 + (-8 + rnd() * 16))}px, ${Math.round(SPREAD * r * CELL + (-8 + rnd() * 16))}px) rotate(${Math.round(-22 + rnd() * 44)}deg)`,
              hand: `translate(${c * CELL + Math.round(-5 + rnd() * 10)}px, ${r * CELL + Math.round(-5 + rnd() * 10)}px) rotate(${Math.round(-5 + rnd() * 10)}deg)`,
              grid: `translate(${c * CELL}px, ${r * CELL}px)`,
            });
          }));
          // hand-placed tiles stack above the pile; glyph tiles stay readable above both
          tiles.slice(0, HAND).forEach(t => (t.el.style.zIndex = 1));
          tiles.filter(t => t.el.classList.contains(`${P}-w`)).forEach(t => (t.el.style.zIndex = 1));
          const you = h("span", { class: `u-pill ${P}-you` }, "you", h("i", { class: `${P}-caret` }));
          const rev = h("span", { class: `u-pill ${P}-rev` }, "you review");
          const intent = h("span", { class: `u-pill u-blue ${P}-in` }, "intent");
          const scan = h("i", { class: `${P}-scan` });
          const out = h("div", { class: `${P}-out` });
          const mode = h("p", { class: `${P}-mode` });
          const art = h("div", { class: `${P}-box`, role: "img" },
            h("i", { class: `${P}-frame` }), tiles.map(t => t.el), scan, intent, you, rev, out, mode);
          const root = frame(`u-process ${P}`, eyebrow(),
            h("div", { class: `${P}-col` },
              h("h2", { class: `u-h ${P}-h` },
                h("span", {}, "Stop manually translating intent into code."), " ",
                h("span", { class: "u-em" }, "Engineer processes that create trusted features."))),
            art);
          const slideEl = root.firstChild;
          // a checkmark glyph, not an arrowhead: opt out of the arrows.mjs geometry check
          const check = () => s("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false" }, s("path", { d: "M3 8.5l3.2 3.2L13 4.8", "data-cracktro-arrow": "ignore" }));
          const back = () => s("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false" }, s("path", { d: "M6 3.5L2.5 7 6 10.5M3 7h6.5a3.5 3.5 0 0 1 0 7H8" }));

          let step = 0, t0 = 0, placed = -1, emitted = 0, chips = [], base = 200;
          const SHOW = 3;
          const reduced = () => window.CracktroDeck.reducedMotion();
          const now = () => window.CracktroDeck.now();
          const place = n => {
            if (n === placed) return;
            placed = n;
            tiles.forEach((t, i) => {
              t.el.style.transitionDelay = "0ms";
              t.el.style.transform = i < n ? t.hand : t.pile;
              t.el.classList.toggle("is-loose", i >= n);
            });
            const cur = tiles[Math.max(0, Math.min(n, HAND) - 1)];
            you.style.transform = `translate(${cur.c * CELL - 6}px, -132px)`;
          };
          const slot = (chip, k) => {
            chip.style.opacity = k < 0 || k >= SHOW ? "0" : "1";
            chip.style.transform = k < 0 ? `translate(${base}px, -36px)` : `translate(${base + k * 128}px, 0)`;
          };
          const emit = n => {
            if (n === emitted) return;
            if (n < emitted) { out.replaceChildren(); chips = []; emitted = 0; }
            while (emitted < n) {
              // the reviewer sends some back: the gate is what makes the output trusted
              const sent = (emitted + 1) % 4 === 3;
              const chip = h("span", { class: `${P}-pr${sent ? " is-back" : ""}` }, sent ? back() : check(), "PR");
              out.append(chip);
              chips.unshift(chip);
              if (!slideEl.classList.contains(`${P}-still`)) void chip.offsetWidth; // start from above the row, then slide in
              emitted++;
            }
            chips.forEach((chip, k) => slot(chip, k));
            chips.splice(SHOW + 1).forEach(chip => chip.remove());
          };
          let hot = -1;
          const heat = row => {
            if (row === hot) return;
            hot = row;
            tiles.forEach(t => t.el.classList.toggle("is-hot", t.r === row));
          };
          const paint = () => {
            slideEl.classList.toggle("is-built", step > 0);
            heat(-1);
            scan.style.opacity = "0";
            intent.style.transform = "";
            intent.style.opacity = step > 0 ? "1" : "0";
            if (step === 0) {
              emit(0);
              placed = -1;
              place(reduced() ? HAND : 0);
              mode.textContent = "By hand · one tile at a time";
              art.setAttribute("aria-label", "Loose code tiles lie around a mosaic frame; a person places them into it one at a time, slightly crooked.");
            } else {
              placed = -1;
              tiles.forEach(t => {
                t.el.style.transitionDelay = `${(t.r * 8 + t.c) * 16}ms, 0ms, 0ms`;
                t.el.style.transform = t.grid;
                t.el.classList.remove("is-loose");
              });
              base = (rev.offsetWidth || 180) + 20;
              emit(reduced() ? 4 : 0);
              mode.textContent = "By process · intent in, PRs out";
              art.setAttribute("aria-label", "The same tiles form an ordered factory grid: intent goes in at the top, the scan rebuilds the code row by row, and each change comes out as a pull request at your review gate: most get a check, some are sent back.");
            }
          };
          const go = (n, jump) => {
            step = n;
            t0 = now();
            slideEl.classList.toggle(`${P}-still`, !!jump || reduced());
            paint();
            if (jump && !reduced()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
          };
          const SAY = [
            "Stop manually translating intent into code. A person places code tiles into the mosaic by hand, one at a time; the rest lie loose.",
            "Engineer processes that create trusted features. The same tiles snap into an ordered factory grid. Intent goes in at the top and the scan rebuilds the code row by row; each change comes out as a pull request at your review gate, where most get a check and some are sent back.",
          ];
          const st = stepper(1, {
            onStep: (k, n, o) => {
              const via = how(k, n, o);
              if (via !== "still") { go(k, via === "enter"); return; }
              step = k;
              slideEl.classList.add(`${P}-still`);
              scan.style.opacity = "0";
              heat(-1);
              intent.style.transform = "";
              intent.style.opacity = step > 0 ? "1" : "0";
              if (step === 0) place(HAND);
              else emit(Math.max(emitted, 4));
            },
            describe: k => SAY[k],
          });
          return {
            id: "factory-mindset",
            group: "thesis",
            notes:
              "What: The thesis: stop hand-translating intent into code and engineer the process that turns intent into trusted, reviewed features.\nWhy: The illustrative mosaic shows the shift: the same pieces, placed one at a time by hand, then assembled by a process that keeps shipping reviewed PRs.\nWhen: After the empty CI/CD rail, read the first line, press → to snap the tiles into the factory and reveal the second line, then advance to the Design the line band, the first of three mindset shifts.",
            el: root,
            ...st,
            tick(t) {
              if (reduced()) return;
              const dt = t - t0;
              if (step === 0) { place(Math.max(0, Math.min(HAND, Math.floor((dt - 500) / 1100) + 1))); return; }
              const loops = window.CracktroDeck.animationLoops();
              const run = Math.max(0, dt - 1400);
              const n = Math.min(loops, Math.floor(run / CYCLE));
              const f = n >= loops ? 0 : (run % CYCLE) / CYCLE;
              emit(dt < 1400 ? 0 : n + (f > 0.8 ? 1 : 0));
              const live = dt >= 1400 && n < loops;
              intent.style.transform = live ? `translate(${Math.min(f / 0.25, 1) * 200}px, ${Math.min(f / 0.25, 1) * 56}px)` : "";
              intent.style.opacity = live && f > 0.2 && f < 0.95 ? "0" : "1";
              scan.style.opacity = live && f > 0.2 && f < 0.8 ? "1" : "0";
              const sweep = Math.max(0, Math.min(1, (f - 0.2) / 0.6));
              scan.style.transform = `translateY(${sweep * 524}px)`;
              heat(live && f > 0.2 && f < 0.8 ? Math.min(7, Math.floor(sweep * 524 / CELL)) : -1);
            },
          };
        })(),

        // ---------- band: process (header generated from BANDS.process) ----------
        // ---------- slide: starts-with-a-prompt ----------
        // Opens the Design the line band: a factory starts as a chat prompt, is captured as a skill (reuse), then an
        // agentic workflow loads that same skill on a trigger (automate). The chat prompt is the one that requested
        // this slide; the skill is the real cracktro skill; the workflow file is illustrative.
        (() => {
          const P = "s-starts-with-a-prompt";
          const aw = window.CracktroDeck.aw;
          const CSS = `
            .${P}-h { font-size: 92px; }
            .${P}-h > span { display: block; }
            .${P}-h .is-off { visibility: hidden; }
            .${P}-scene { position: absolute; top: 424px; left: var(--u-mx); right: var(--u-mx); margin: 0;
              display: grid; grid-template-columns: 416px 124px 392px 124px minmax(0, 1fr); }
            .${P}-scene > :nth-child(1) { grid-column: 1; } .${P}-scene > :nth-child(2) { grid-column: 2; }
            .${P}-scene > :nth-child(3) { grid-column: 3; } .${P}-scene > :nth-child(4) { grid-column: 4; }
            .${P}-scene > :nth-child(5) { grid-column: 5; }
            .${P}-scene > * { grid-row: 1; }
            .${P}-k { height: 46px; margin: 0; display: flex; align-items: flex-start; gap: 14px;
              font: 400 22px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; }
            .${P}-k b { font-weight: 400; color: var(--u-ink-3); }
            .${P}-card { --u-c: var(--u-ink-3); box-sizing: border-box; height: 404px; border: 2px solid var(--u-c);
              border-radius: var(--u-r); overflow: hidden; }
            .${P}-skill { --u-c: var(--u-accent-ink); }
            .${P}-bar { box-sizing: border-box; height: 54px; display: flex; align-items: center; gap: 12px; padding: 0 22px;
              border-bottom: 2px solid var(--u-c); font: 400 22px/1 var(--mono); color: var(--u-ink-2); white-space: nowrap; }
            .${P}-real .${P}-bar { color: var(--u-ink); }
            .${P}-bar .u-pill { margin-left: auto; padding: 5px 12px; font-size: 19px; }
            .${P}-me { display: flex; gap: 16px; align-items: flex-start; padding: 24px 22px 0; }
            .${P}-av { flex: 0 0 64px; width: 64px; height: 64px; border-radius: 50%; border: 2px solid var(--u-ink); }
            .${P}-bubble { margin: 0; padding: 12px 18px; border: 2px solid var(--u-ink); border-radius: 4px 22px 22px 22px;
              font-size: 32px; line-height: 1.2; color: var(--u-ink); }
            .${P}-reply { margin: 20px 22px 0 102px; font: 400 24px/1.5 var(--mono); color: var(--u-ink-2); }
            .${P}-reply > span { display: block; }
            .${P}-reply > span::before { content: "✓ "; color: var(--u-ink-3); }
            .${P}-files { margin: 0; padding: 10px 22px; list-style: none; }
            .${P}-files li { box-sizing: border-box; height: 60px; display: flex; align-items: center; justify-content: space-between;
              gap: 12px; border-bottom: 2px solid var(--u-rule); font: 400 26px/1 var(--mono); }
            .${P}-files li:last-child { border-bottom: 0; }
            .${P}-files li:first-child { color: var(--u-accent-ink); }
            .${P}-files span { font: 400 24px/1 var(--sans); color: var(--u-ink-3); }
            .${P}-code { margin: 0; padding: 14px 22px; font: 400 24px/34px var(--mono); white-space: pre; color: var(--u-ink-2); }
            .${P}-code > span { display: block; }
            .${P}-code .is-skill { color: var(--u-accent-ink); margin: 0 -22px; padding: 0 22px;
              background: color-mix(in srgb, var(--u-accent) 10%, transparent); }
            .${P}-code .is-prompt { color: var(--u-ink); }
            .${P}-link { display: block; width: 124px; height: 450px; overflow: visible; }
            .${P}-wire { fill: none; stroke: var(--u-accent-ink); stroke-width: 3; }
            .${P}-head { fill: var(--u-accent-ink); }
            .${P}-word { font: 400 22px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; fill: var(--u-accent-ink); }
            .${P}-lane { display: flex; align-items: center; gap: 16px; height: 64px; margin-top: 22px; font-size: 26px;
              color: var(--u-ink-2); white-space: nowrap; }
            .${P}-lane .u-pill { font-size: 19px; }
            .${P}-pr { display: flex; align-items: center; gap: 14px; }
            .${P}-pr .${P}-av { flex-basis: 52px; width: 52px; height: 52px; }
            .${P}-reveal.is-entering { animation: ${P}-reveal .42s cubic-bezier(.2,.8,.2,1) both; }
            .${P}-reveal.is-entering .${P}-wire { stroke-dasharray: 200; animation: ${P}-draw .55s ease-out both; }
            @keyframes ${P}-reveal { from { opacity: 0; transform: translateX(-14px); } }
            @keyframes ${P}-draw { from { stroke-dashoffset: 200; } }
            .motion-off .${P}-reveal.is-entering, .motion-off .${P}-reveal.is-entering .${P}-wire { animation: none; }
            @media (prefers-reduced-motion: reduce) {
              .${P}-reveal.is-entering, .${P}-reveal.is-entering .${P}-wire { animation: none; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const kicker = (n, text) => h("p", { class: `${P}-k` }, h("b", {}, n), text);
          const bar = (name, tag) => h("div", { class: `${P}-bar` }, name, tag ? h("span", { class: "u-pill" }, tag) : null);
          const lane = (pill, ...kids) => h("div", { class: `${P}-lane` }, h("span", { class: "u-pill" }, pill), ...kids);
          const mona = () => h("img", { class: `${P}-av`, src: aw.avatars.mona, alt: "" });
          // Arrows in scene coordinates (the kicker row is 46px): Reuse runs from the chat bubble to the SKILL.md row
          // (y 140); Automate runs from SKILL.md to the highlighted skills: lines of the workflow file (y 250).
          const link = (word, y0, y1) => h("div", { class: `${P}-reveal` },
            s("svg", { class: `${P}-link`, viewBox: "0 0 124 450", "aria-hidden": "true", focusable: "false" },
              s("defs", {}, s("marker", { id: `${P}-arrow-${word}`, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 4, markerHeight: 4, orient: "auto" },
                s("path", { class: `${P}-head`, d: "M0 0L10 5L0 10z", "data-cracktro-arrow": "ignore" }))),
              s("text", { class: `${P}-word`, x: 62, y: Math.min(y0, y1) - 22, "text-anchor": "middle" }, word),
              s("path", { class: `${P}-wire`, d: `M6 ${y0}C62 ${y0} 62 ${y1} 114 ${y1}`, "marker-end": `url(#${P}-arrow-${word})` })));

          const chat = h("div", {},
            kicker("01", "Chat"),
            h("div", { class: `${P}-card ${P}-real` },
              bar("This slide's real prompt"),
              h("div", { class: `${P}-me` }, mona(),
                h("p", { class: `${P}-bubble` }, "Add a slide on how the factory is built")),
              h("p", { class: `${P}-reply` }, h("span", {}, "slide drafted"), h("span", {}, "checks run"), h("span", {}, "preview ready"))),
            lane("One-off", "You, every time"));
          const reuse = link("Reuse", 196, 140);
          const skill = h("div", { class: `${P}-reveal` },
            kicker("02", "Skill"),
            h("div", { class: `${P}-card ${P}-skill` },
              bar("githubnext/cracktro"),
              h("ul", { class: `${P}-files` },
                [["SKILL.md", "instructions"], ["scaffold.mjs", "scripts"], ["verify/", "checks"], ["voice.md …", "references"]]
                  .map(([file, role]) => h("li", {}, file, h("span", {}, role))))),
            lane("Reusable", "Anyone, any agent"));
          const automate = link("Automate", 140, 250);
          const code = [
            ["---"], ["on:"], ["  schedule: weekly"], ["skills:", "is-skill"],
            ["  - githubnext/cracktro/skills/cracktro@v0.5.4", "is-skill"], ["safe-outputs:"], ["  create-pull-request:"],
            ["---"], ["Refresh the deck's evidence slides.", "is-prompt"],
          ];
          const flow = h("div", { class: `${P}-reveal` },
            kicker("03", "Agentic workflow"),
            h("div", { class: `${P}-card` },
              bar(".github/workflows/refresh-deck.md", "Illustrative"),
              h("p", { class: `${P}-code` }, code.map(([line, cls]) => h("span", cls ? { class: cls } : {}, line)))),
            lane("Automated", h("span", { class: `${P}-pr` }, "Pull request →", mona(), "you review")));

          const reuseIt = h("span", {}, "Reuse it.");
          const automateIt = h("span", {}, " Then automate it.");
          const root = frame(`u-process ${P}`, eyebrow("How a factory is built"),
            h("h2", { class: `u-h ${P}-h` },
              h("span", {}, "Every factory starts with a prompt."),
              h("span", { class: "u-em" }, reuseIt, automateIt)),
            h("div", { class: `${P}-scene` }, chat, reuse, skill, automate, flow));
          const stages = [[reuse, skill], [automate, flow]];
          return {
            id: "starts-with-a-prompt",
            group: "process",
            notes:
              "What: Every factory starts with a prompt. Solve the task once in chat with an agent; capture what worked as a skill, a folder of instructions, scripts and references (SKILL.md) that an agent loads on demand; then an agentic workflow declares that skill in its skills: frontmatter, which gh-aw installs before the agent runs, and runs it on a trigger, ending in a pull request you review. The prompt shown is the real request that produced this slide, and the skill is the cracktro skill that builds this deck. The workflow file is illustrative.\nWhy: Factories are not a platform project up front. They grow from one-off chat to reusable skill to automated workflow, so each stage reuses the last one's work.\nWhen: Open the Design the line band here. Show the chat, reveal the skill (reuse), then the workflow and its pull request (automate). Ask which agent runs it on Actions and advance to agents on Actions.",
            el: root,
            ...stepper(2, {
              onStep(k, n, opts) {
                const animate = how(k, n, opts) === "next" && !window.CracktroDeck.reducedMotion();
                stages.forEach((els, i) => els.forEach((el) => {
                  el.hidden = k <= i;
                  el.classList.toggle("is-entering", animate && k === i + 1);
                }));
                [reuseIt, automateIt].forEach((el, i) => el.classList.toggle("is-off", k <= i));
              },
              describe: [
                "\"Reuse it.\" joins the heading. A Reuse arrow runs from the chat prompt to a skill card: the githubnext/cracktro skill folder with SKILL.md instructions, scripts, checks and reference guides. Its lane reads Reusable: anyone, any agent.",
                "\"Then automate it.\" completes the heading. An Automate arrow runs from SKILL.md to the highlighted skills: lines of an illustrative agentic workflow file that runs weekly and may create a pull request. Its lane reads Automated: pull request, you review.",
              ],
            }),
          };
        })(),

        // ---------- slide: agents-on-actions ----------
        (() => {
          const P = "s-agents-on-actions";
          const CSS = `
            .${P}-h { font-size: 104px; }
            .u-slide .${P}-lede { margin-top: 20px; max-width: none; font-size: 36px; }
            .${P}-scene { position: absolute; top: 350px; left: var(--u-mx); right: var(--u-mx);
              display: grid; grid-template-columns: 430px 244px minmax(0, 1fr); margin: 0; }
            .${P}-k { height: 46px; margin: 0; display: flex; align-items: flex-start; gap: 12px;
              font: 400 22px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; }
            .${P}-choices { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
            .${P}-choice { height: 76px; padding: 0 20px; border: 2px solid var(--u-rule);
              border-radius: var(--u-r); display: flex; align-items: center; gap: 14px; font-size: 34px; }
            .${P}-choice.is-example { border-color: var(--u-blue-ink); color: var(--u-blue-ink); }
            .${P}-dot { flex: 0 0 16px; height: 16px; border: 2px solid currentColor; border-radius: 50%; }
            .${P}-choice.is-example .${P}-dot { background: currentColor; }
            .${P}-tag { margin-left: auto; font: 400 18px/1 var(--mono); text-transform: uppercase; }
            .${P}-rails { display: block; width: 244px; height: 360px; margin-top: 46px; }
            .${P}-branch, .${P}-route { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 8; }
            .${P}-route { stroke: var(--u-blue-ink); stroke-width: 4; stroke-dasharray: none; }
            .${P}-head { fill: var(--u-blue-ink); }
            .${P}-run { border: 2px solid var(--u-blue-ink); border-radius: var(--u-r); overflow: hidden;
              background: color-mix(in srgb, var(--u-blue) 6%, var(--u-canvas)); }
            .${P}-run h3 { margin: 0; padding: 10px 24px; font: 400 48px/1.16 var(--display); }
            .${P}-guard { border-top: 2px solid var(--u-blue-ink); padding: 18px 24px 24px; }
            .${P}-guard .${P}-k { height: 36px; }
            .${P}-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0; }
            .${P}-grid > div + div { border-left: 2px solid var(--u-rule); padding-left: 20px; }
            .${P}-grid dt, .${P}-cost dt { font-size: 32px; line-height: 1.15; }
            .${P}-grid dd, .${P}-cost dd { color: var(--u-ink-2); font-size: 24px; margin: 6px 0 0; }
            .${P}-billing { margin-top: 44px; }
            .${P}-cost { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 0; }
            .${P}-cost > div { border: 2px solid var(--u-ink-3); border-radius: var(--u-r); padding: 18px 24px; }
            .${P}-cost > div + div { border-color: var(--u-blue-ink); }
            .${P}-reveal.is-entering { animation: ${P}-reveal .38s cubic-bezier(.2,.8,.2,1) both; }
            @keyframes ${P}-reveal { from { opacity: 0; transform: translateY(10px); } }
            .motion-off .${P}-reveal.is-entering { animation: none; }
            @media (prefers-reduced-motion: reduce) { .${P}-reveal.is-entering { animation: none; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const heading = (text) => h("p", { class: `${P}-k` }, text);
          const terms = (className, entries) => h("dl", { class: `${P}-${className}` },
            entries.map(([term, desc]) => h("div", {}, h("dt", {}, term), h("dd", {}, desc))));
          const engines = h("div", {},
            heading("Pick one engine / examples"),
            h("ul", { class: `${P}-choices` },
              [["GitHub Copilot"], ["Claude Code"], ["OpenAI Codex"], ["Pi"]].map(([name, tag], i) =>
                h("li", { class: `${P}-choice${i === 0 ? " is-example" : ""}` },
                  h("span", { class: `${P}-dot`, "aria-hidden": "true" }), name,
                  tag ? h("span", { class: `${P}-tag` }, tag) : null))));
          const rails = s("svg", { class: `${P}-rails`, viewBox: "0 0 244 360", "aria-hidden": "true", focusable: "false" },
            s("defs", {}, s("marker", { id: `${P}-arrow`, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 4, markerHeight: 4, orient: "auto" },
              s("path", { class: `${P}-head`, d: "M0 0L10 5L0 10z", "data-cracktro-arrow": "ignore" }))),
            s("path", { class: `${P}-branch`, d: "M0 128H96Q132 128 160 83T216 38 M0 218H72Q108 218 144 128T216 38 M0 308H48Q90 308 132 173T216 38" }),
            s("path", { class: `${P}-route`, d: "M0 38H240", "marker-end": `url(#${P}-arrow)` }));
          const guard = h("div", { class: `${P}-guard ${P}-reveal` },
            heading("Workflow guardrails"),
            terms("grid", [["Firewalled", "Agent execution"], ["Read-only", "By default"], ["Safe outputs", "Declared, checked writes"]]));
          const billing = h("div", { class: `${P}-billing ${P}-reveal` },
            heading("Workflow costs"),
            terms("cost", [["Actions minutes", "Runner compute"], ["Model inference", "Integrated billing with Copilot"]]));
          const root = frame(`u-process ${P}`, eyebrow("GitHub Agentic Workflows"),
            h("h2", { class: `u-h ${P}-h` }, "Pick the agent. ", h("span", { class: "u-em" }, "Keep Actions.")),
            h("p", { class: `u-lede ${P}-lede` }, "Model options include GPT, Claude Opus and Gemini, depending on your engine and access."),
            h("div", { class: `${P}-scene` }, engines, rails,
              h("div", {},
                heading("Run the workflow"),
                h("div", { class: `${P}-run` }, h("h3", {}, "GitHub Actions"), guard),
                billing)));
          return {
            id: "agents-on-actions",
            group: "process",
            notes:
              "What: Copilot is highlighted as the default, not a required engine. GitHub Agentic Workflows also document Claude Code, OpenAI Codex and Pi (engine: pi). Engine, inference provider and model are different choices. GPT, Claude Opus and Gemini are examples in the Copilot catalog; a workflow's options depend on credentials, entitlements and organization policy. GitHub Models and its inference API retired July 30, 2026; they are separate from Copilot.\nWhy: Actions is the common workflow runtime, and gh-aw adds a firewalled agent run, read-only repository access by default and declared safe outputs checked before writes. Actions minutes pay for runner compute. Copilot inference can use the organization's Copilot AI Credits when central billing is enabled on an org-owned repo, the workflow uses an eligible Actions token with copilot-requests: write, and the compiled lockfile is committed. When the workflow uses a provider's API key, that provider bills inference directly.\nWhen: After designing the factory process, show one engine choice on the common Actions rail. Reveal guardrails, then the two costs side by side. Ask what makes this safe enough to leave running and advance to controlled explosions.",
            el: root,
            ...stepper(2, {
              onStep(k, n, opts) {
                const animate = how(k, n, opts) === "next" && !window.CracktroDeck.reducedMotion();
                [guard, billing].forEach((el, i) => {
                  el.hidden = k <= i;
                  el.classList.toggle("is-entering", animate && k === i + 1);
                });
              },
              describe: [
                "The GitHub Actions workflow reveals a firewalled agent run, read-only access by default and safe outputs for declared, checked writes.",
                "Two costs appear side by side: Actions minutes for runner compute and model inference with integrated billing through Copilot.",
              ],
            }),
          };
        })(),

        // ---------- slide: controlled-explosions ----------
        // Metaphor that develops the Design the line band's safety story after #agents-on-actions, from the talk author: "engineering makes dangerous ubiquitous -> driving
        // a car where the engine is exploding in front of my legs". A flat car cutaway: one cylinder fires on a capped
        // loop (tick) just past a calm mascot driver's feet. Step 1 lights the cylinder wall (containment -> sandbox),
        // step 2 the spark plug (control -> permissions, safe outputs), step 3 a sensor wired to the dashboard gauge
        // (feedback -> review, checks). Step 4: the engine parts fade and an agent sits inside the same walls, its work
        // leaving through a gate as a pull request, the sensor still wired to the driver. Illustrative; no numbers
        // beyond "thousands a minute" (a multi-cylinder engine at road speed).
        (() => {
          const P = "s-ce";
          const aw = window.CracktroDeck.aw;
          // scene units (the SVG is 930 x 880 at slide x 930, y 150); one cylinder centred on CX
          const CX = 280, HEAD = 250, WALL_TOP = 272, WALL_BOT = 602, R = 62, ROD = 250, PIN = 44, PH = 74;
          const CY = 290 + PIN + ROD + R; // crank centre: the piston top sits at y 290 at top dead centre
          const CYCLE = 1600; // one four-stroke cycle: two crank turns, one firing
          const GX = CX - 52; // the valve the agent's work leaves through at step 4
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 150px; width: 840px; }
            .${P}-h > span { display: block; white-space: nowrap; }
            .u-slide .${P}-lede { position: absolute; left: var(--u-mx); top: 448px; width: 860px; margin: 0; font-size: 32px; line-height: 1.35; }
            .${P}-rows { position: absolute; left: var(--u-mx); top: 588px; width: 820px; margin: 0; padding: 0; list-style: none; }
            .${P}-row { height: 112px; border-top: var(--u-stroke) solid var(--u-rule); padding-top: 18px; box-sizing: border-box;
              opacity: 0; transform: translateY(14px); transition: opacity .45s, transform .45s cubic-bezier(.2,.9,.2,1); }
            .${P}-row.is-on { opacity: 1; transform: none; }
            .${P}-k { display: block; margin-bottom: 12px; font: 400 20px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: var(--u-blue-ink); }
            .${P}-map { display: flex; align-items: baseline; gap: 18px; font: 400 36px/1.1 var(--sans); white-space: nowrap; }
            .${P}-src { color: var(--u-ink-2); }
            .${P}-to { color: var(--u-blue); }
            .${P}-dst { color: var(--u-ink); }
            .${P}-rows.is-agent .${P}-src { color: var(--u-ink-3); }
            .${P}-dst { opacity: 0; transition: opacity .45s; }
            .${P}-to { opacity: .35; transition: opacity .45s; }
            .${P}-rows.is-agent .${P}-dst, .${P}-rows.is-agent .${P}-to { opacity: 1; }
            .${P}-rows.is-agent .${P}-row:nth-child(2) .${P}-dst { transition-delay: .15s; }
            .${P}-rows.is-agent .${P}-row:nth-child(3) .${P}-dst { transition-delay: .3s; }
            .${P}-rows.is-agent .${P}-dst { color: var(--u-blue-ink); }
            .${P}-scene { position: absolute; left: 930px; top: 150px; width: 930px; height: 880px; overflow: visible; }
            .${P}-car { fill: none; stroke: var(--u-muted); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
            .${P}-person { fill: none; stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
            .${P}-ring { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 3; }
            .${P}-metal { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; transition: stroke .4s, fill .4s; }
            .${P}-thin { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
            .${P}-dash { fill: none; stroke: var(--u-muted); stroke-width: 2; stroke-dasharray: 4 6; }
            .${P}-flash { fill: var(--u-orange); }
            .${P}-spark { fill: none; stroke: var(--u-blue); stroke-width: 3; stroke-linecap: round; opacity: 0; }
            .${P}-wire { fill: none; stroke: var(--u-blue); stroke-width: 2; stroke-dasharray: 6 6; opacity: 0; transition: opacity .4s; }
            .${P}-needle { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
            .${P}-cl { font: 400 20px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-blue-ink); opacity: 0; transition: opacity .4s; }
            .${P}-lead { stroke: var(--u-blue); stroke-width: 2; opacity: 0; transition: opacity .4s; }
            .${P}-alt { opacity: 0; transition: opacity .45s; }
            .${P}-scene .${P}-eng { transition: opacity .5s; }
            .${P}-pr { fill: var(--u-canvas); stroke: var(--u-green); stroke-width: 2; }
            .${P}-prt { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-green-ink); text-anchor: middle; }
            .${P}-out { fill: none; stroke: var(--u-green); stroke-width: 2.5; }
            .${P}-head { fill: var(--u-green); }
            .${P}-ag { fill: var(--u-blue-ink); }
            .${P}-agt { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-canvas); text-anchor: middle; }
            .${P}-gap { fill: var(--u-canvas); }
            /* lit layers: 1 containment, 2 control, 3 feedback; 4 the agent swaps in */
            .${P}-s1 .${P}-l1 .${P}-metal, .${P}-s2 .${P}-l2 .${P}-metal, .${P}-s3 .${P}-l3 .${P}-metal { stroke: var(--u-blue); stroke-width: 3; fill: #e6efff; }
            .${P}-s1 .${P}-c1, .${P}-s2 .${P}-c2, .${P}-s3 .${P}-c3 { opacity: 1; }
            .${P}-s2 .${P}-spark { opacity: var(--${P}-spark, 0); }
            .${P}-s3 .${P}-wire { opacity: 1; }
            .${P}-s4 .${P}-eng { opacity: 0; }
            .${P}-s4 .${P}-alt { opacity: 1; }
            .${P}-s4 .${P}-cl.${P}-old { opacity: 0; }
            .${P}-s4 .${P}-car { stroke: var(--u-rule); }
            .${P}-agent, .${P}-rise { transform-box: fill-box; transform-origin: center; }
            .${P}-rise { transform: translateY(-96px) scale(.4); transition: transform .7s cubic-bezier(.2,.9,.2,1); }
            .${P}-s4 .${P}-rise { transform: none; }
            .${P}-s4 .${P}-agent { animation: ${P}-work 1.6s ease-in-out .6s var(--${P}-loops, 8) both; }
            @keyframes ${P}-work { 0%, 100% { transform: none; } 50% { transform: scale(1.06); } }
            .${P}-still, .${P}-still * { transition: none !important; animation: none !important; }
            @media (prefers-reduced-motion: reduce) {
              .${P}, .${P} * { transition: none !important; animation: none !important; }
            }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const ln = (x1, y1, x2, y2, cls) => s("line", { x1, y1, x2, y2, class: cls });
          const rect = (x, y, width, height, cls, rx = 0) => s("rect", { x, y, width, height, rx, class: cls });
          // a direct label: one or more text lines; `alt` lines replace them at step 4 in the same place
          const callout = (n, x, y, anchor, lines, alt, lead) => s("g", {},
            lead ? s("path", { d: lead, class: `${P}-lead ${P}-c${n}` }) : null,
            s("text", { x, y, "text-anchor": anchor, class: `${P}-cl ${P}-c${n} ${P}-old` },
              lines.map((t, i) => s("tspan", { x, dy: i ? 26 : 0 }, t))),
            s("text", { x, y, "text-anchor": anchor, class: `${P}-cl ${P}-alt` },
              alt.map((t, i) => s("tspan", { x, dy: i ? 26 : 0 }, t))));

          // car cutaway: hood, bumper, firewall, windshield, roof, floor and wheels; muted so the engine leads
          const car = s("g", { class: `${P}-car` },
            s("path", { d: "M500 150 L70 150 Q24 150 24 196 L24 690 Q24 724 58 724" }),
            s("path", { d: "M500 150 L500 760 L930 760 M500 150 L660 40 L930 40" }),
            s("circle", { cx: 112, cy: 800, r: 56 }), s("circle", { cx: 112, cy: 800, r: 20 }),
            s("circle", { cx: 860, cy: 800, r: 56 }), s("circle", { cx: 860, cy: 800, r: 20 }),
            s("path", { d: "M500 300 L626 326 L626 352" }));
          // the driver: a mascot head, seated, hands on the wheel, feet on the pedals just past the firewall
          const clipId = `${P}-clip`;
          const driver = s("g", {},
            s("path", { d: "M890 400 L872 650 L730 660", class: `${P}-car` }),
            s("path", { d: "M800 430 L790 622 L652 630 L568 732 L538 716", class: `${P}-person` }),
            s("path", { d: "M796 476 L716 548 L664 500", class: `${P}-person` }),
            s("ellipse", { cx: 650, cy: 494, rx: 12, ry: 58, transform: "rotate(-18 650 494)", class: `${P}-thin` }),
            ln(650, 494, 590, 352, `${P}-thin`),
            s("defs", {}, s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" }))),
            s("circle", { cx: 802, cy: 380, r: 48, class: `${P}-ring` }),
            s("image", { href: aw.avatars.mona, x: 758, y: 336, width: 88, height: 88, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }));

          // engine parts that move (updated in draw)
          const flash = rect(202, WALL_TOP, 156, 18, `${P}-flash`);
          const burst = s("path", { class: `${P}-flash`, d: "" });
          const piston = s("g", {}, rect(206, 0, 148, PH, `${P}-metal`, 6), ln(206, 16, 354, 16, `${P}-thin`), ln(206, 28, 354, 28, `${P}-thin`));
          const rod = ln(CX, 0, CX, 0, `${P}-metal`);
          rod.setAttribute("style", "stroke-width:14;stroke-linecap:round");
          const rodCore = ln(CX, 0, CX, 0, "");
          rodCore.setAttribute("style", "stroke:var(--u-canvas);stroke-width:8;stroke-linecap:round");
          const crankArm = ln(CX, CY, CX, CY - R, `${P}-thin`);
          const needle = ln(560, 316, 560, 296, `${P}-needle`);

          const engine = s("g", { class: `${P}-eng` },
            s("path", { d: `M180 ${WALL_BOT} L180 680 Q180 750 250 750 L310 750 Q380 750 380 680 L380 ${WALL_BOT}`, class: `${P}-thin` }),
            s("circle", { cx: CX, cy: CY, r: R, class: `${P}-dash` }),
            flash, burst, rod, rodCore, crankArm, piston,
            s("circle", { cx: CX, cy: CY, r: 8, class: `${P}-thin` }));
          // layer 1: cylinder head and walls (stay at step 4 as the sandbox)
          const walls = s("g", { class: `${P}-l1` },
            rect(180, HEAD, 200, WALL_TOP - HEAD, `${P}-metal`, 4),
            rect(180, WALL_TOP, 22, WALL_BOT - WALL_TOP, `${P}-metal`),
            rect(358, WALL_TOP, 22, WALL_BOT - WALL_TOP, `${P}-metal`));
          // layer 2: spark plug through the head
          const spark = s("path", { class: `${P}-spark ${P}-eng`, d: `M${CX} 290 l-14 -2 M${CX} 290 l14 -2 M${CX} 290 l-8 10 M${CX} 290 l8 10` });
          const plug = s("g", { class: `${P}-l2` },
            rect(CX - 10, 228, 20, 44, `${P}-metal`),
            rect(CX - 20, 208, 40, 22, `${P}-metal`, 3),
            rect(CX - 12, 168, 24, 42, `${P}-metal`, 8),
            ln(CX, WALL_TOP, CX, 284, `${P}-thin`));
          // layer 2 also: a valve in the head (it opens at step 4 to let the agent's work out)
          const valve = s("g", { class: `${P}-l2 ${P}-eng` },
            rect(GX - 3, 196, 6, WALL_TOP - 202, `${P}-metal`),
            rect(GX - 16, WALL_TOP - 6, 32, 8, `${P}-metal`, 2));
          // layer 3: a sensor on the block, wired to the dashboard gauge in front of the driver (at step 4 the gauge reads the pull request)
          const sensor = s("g", { class: `${P}-l3` },
            s("path", { d: "M380 500 C 450 500, 430 330, 538 316", class: `${P}-wire ${P}-eng` }),
            rect(380, 486, 22, 30, `${P}-metal ${P}-eng`, 4),
            s("circle", { cx: 560, cy: 316, r: 24, class: `${P}-metal` }),
            needle);
          // step 4: the agent inside the same walls; a floor closes the sandbox, the plug stays (permissions), a valve beside it
          // lets work out only as a pull request (safe outputs), and the driver's gauge now reads the pull request (review, checks)
          const agent = s("g", { class: `${P}-alt` },
            s("defs", {}, s("marker", { id: `${P}-arr`, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
              s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` }))),
            rect(180, WALL_BOT, 200, 22, `${P}-ring`, 4),
            rect(GX - 14, HEAD - 2, 28, WALL_TOP - HEAD + 4, `${P}-gap`),
            s("path", { d: `M${GX} 398 L${GX} 118`, class: `${P}-out`, "marker-end": `url(#${P}-arr)` }),
            s("path", { d: `M${GX + 90} 94 C 440 94, 470 300, 536 316`, class: `${P}-wire` }),
            rect(GX - 90, 74, 180, 40, `${P}-pr`, 20),
            s("text", { x: GX, y: 101, class: `${P}-prt` }, "Pull request"),
            s("g", { class: `${P}-rise` }, s("g", { class: `${P}-agent` },
              rect(CX - 66, 400, 132, 48, `${P}-ag`, 24),
              s("text", { x: CX, y: 431, class: `${P}-agt` }, "agent"))));

          const callouts = s("g", {},
            callout(1, 160, 420, "end", ["Cylinder", "wall"], ["Sandbox"], "M166 444 L180 444"),
            callout(2, 312, 196, "start", ["Spark", "timing"], ["Permissions"], ""),
            callout(2, GX - 22, 196, "end", ["Valves"], ["Safe outputs"], ""),
            callout(3, 590, 236, "start", ["Sensors"], ["Review,", "checks"], ""));

          const scene = s("svg", { class: `${P}-scene`, viewBox: "0 0 930 880", "aria-hidden": "true", focusable: "false" },
            car, driver, engine, walls, plug, valve, spark, sensor, agent, callouts);

          const ROWS = [
            ["01 · Containment", "Cylinder wall", "Sandbox"],
            ["02 · Control", "Spark, valves", "Permissions, safe outputs"],
            ["03 · Feedback", "Sensors", "Review, checks"],
          ];
          const rows = h("ol", { class: `${P}-rows` }, ROWS.map(([k, a, b]) => h("li", { class: `${P}-row` },
            h("span", { class: `${P}-k` }, k),
            h("span", { class: `${P}-map` }, h("span", { class: `${P}-src` }, a), h("span", { class: `${P}-to`, "aria-label": "becomes" }, "→"), h("span", { class: `${P}-dst` }, b)))));

          const root = frame(`u-process ${P}`, eyebrow("Controlled explosions"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Engineering makes"), h("span", {}, "the dangerous"), h("span", { class: "u-em" }, "ordinary.")),
            h("p", { class: `u-lede ${P}-lede` }, "Thousands of explosions a minute by your feet, and nobody flinches."),
            rows, scene);
          const slideEl = root.firstChild;
          slideEl.style.setProperty(`--${P}-loops`, (n => (n === Infinity ? "infinite" : String(n)))(window.CracktroDeck.animationLoops()));
          const rowEls = [...rows.children];

          // one frame of the four-stroke cycle at phase u in [0, 1): two crank turns, firing at the start
          const draw = u => {
            const th = u * 4 * Math.PI;
            const px = CX + R * Math.sin(th), py = CY - R * Math.cos(th);
            const pinY = py - Math.sqrt(ROD * ROD - (px - CX) * (px - CX));
            const top = pinY - PIN;
            piston.setAttribute("transform", `translate(0 ${top.toFixed(1)})`);
            [rod, rodCore].forEach(l => { l.setAttribute("x1", px.toFixed(1)); l.setAttribute("y1", py.toFixed(1)); l.setAttribute("y2", pinY.toFixed(1)); });
            crankArm.setAttribute("x2", px.toFixed(1)); crankArm.setAttribute("y2", py.toFixed(1));
            const f = th < 0.85 * Math.PI ? 1 - th / (0.85 * Math.PI) : 0; // the burn fades through the power stroke
            flash.setAttribute("height", Math.max(0, top - WALL_TOP).toFixed(1));
            flash.style.opacity = (f * 0.9).toFixed(3);
            const r = 24 + 44 * (1 - f);
            burst.setAttribute("d", f > 0 ? Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * 2 * Math.PI, rr = i % 2 ? r * 0.45 : r;
              return `${i ? "L" : "M"}${(CX + rr * Math.cos(a)).toFixed(1)} ${(WALL_TOP + 22 + rr * 0.6 * Math.sin(a)).toFixed(1)}`;
            }).join("") + "Z" : "");
            burst.style.opacity = f.toFixed(3);
            slideEl.style.setProperty(`--${P}-spark`, th < 0.25 * Math.PI ? "1" : "0");
            const ang = -50 + 40 * f + 10 * Math.sin(th / 2); // the gauge twitches with each firing
            needle.setAttribute("x2", (560 + 20 * Math.sin(ang * Math.PI / 180)).toFixed(1));
            needle.setAttribute("y2", (316 - 20 * Math.cos(ang * Math.PI / 180)).toFixed(1));
          };
          const HELD = 0.06; // a still shows the moment just after ignition
          let step = 0, start = 0, held = false;
          const paint = () => {
            for (let i = 1; i <= 4; i++) slideEl.classList.toggle(`${P}-s${i}`, i === 4 ? step >= 4 : step >= i);
            rowEls.forEach((r, i) => r.classList.toggle("is-on", step > i));
            rows.classList.toggle("is-agent", step >= 4);
          };
          const go = (n, jump) => {
            step = n;
            slideEl.classList.toggle(`${P}-still`, !!jump || window.CracktroDeck.reducedMotion());
            paint();
            if (jump && !window.CracktroDeck.reducedMotion()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
          };
          const SAY = [
            "A flat cutaway of a car: one engine cylinder fires again and again, an orange explosion pushing the piston down, just past the feet of a calm driver holding the wheel. Illustrative.",
            "Containment: the cylinder wall and head light up. Row 01: cylinder wall.",
            "Control: the spark plug fires only at the right moment and a valve decides what leaves. Row 02: spark and valves.",
            "Feedback: a sensor on the engine is wired to a gauge in front of the driver, twitching with every firing. Row 03: sensors.",
            "The blast rises into an agent inside the same walls, now the sandbox, under the plug, now permissions; its work leaves only through the valve, as a pull request: safe outputs. The driver's gauge now reads the pull request: review and checks. The rows fill in: sandbox; permissions, safe outputs; review, checks. Engineering makes the dangerous ordinary.",
          ];
          const st = stepper(4, {
            onStep: (k, n, o) => {
              const via = how(k, n, o);
              if (via === "still") { step = k; held = true; slideEl.classList.add(`${P}-still`); paint(); draw(HELD); return; }
              if (via === "enter") { start = window.CracktroDeck.now(); held = false; draw(HELD); }
              go(k, via === "enter");
            },
            describe: k => SAY[k],
          });
          return {
            id: "controlled-explosions",
            group: "process",
            notes:
              "What: You drive to work sitting just behind thousands of small explosions a minute, and nobody flinches: the cylinder contains each blast, the spark fires only on time, sensors report to the driver.\nWhy: Safety is engineering, not courage; agents become routine with the same three layers: a sandbox, declared permissions and safe outputs, and review and checks. An illustrative analogy, not a guarantee: agents are less predictable than physics.\nWhen: Second in the Design the line band; press through the three layers, land on the agent in the engine, then show how gh-aw builds the sandbox.",
            el: root,
            ...st,
            tick(t) {
              if (held || window.CracktroDeck.reducedMotion()) { draw(HELD); return; }
              const e = Math.min(t - start, window.CracktroDeck.animationLoops() * CYCLE - 1);
              draw((e % CYCLE) / CYCLE);
            },
          };
        })(),
        // ---------- slide: safety-and-control ----------
        // Source: "The Factory Mindset.pptx" slide 7 (Markdown -> GitHub Actions -> sandbox) merged with the gh-aw cracktro
        // #safety-and-control boundary map (github/gh-aw @030f5fb): IN, RUN and OUT around one run. A boundary map with
        // travelling packets: one injected instruction (orange) is stopped at IN (untrusted author filtered), at RUN
        // (assume it got in: no secrets, host not allowlisted) and at OUT (an undeclared push has no way out), while a
        // declared create-pull-request leaves through safe outputs to a separate write job that holds the token. Each
        // stop lights the Markdown guardrail line that declared it. Once the pull request lands: compiler checks before, red team after.
        // Illustrative run; the front matter keys are real gh-aw syntax, the workflow is not a specific repository file.
        (() => {
          const P = "s-sc";
          const aw = window.CracktroDeck.aw;
          const LAST = 3;
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
            .${P}-h > span { display: block; white-space: nowrap; }
            .${P}-key { position: absolute; right: var(--u-mx); top: 214px; margin: 0; padding: 0; list-style: none;
              font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-2); }
            .${P}-key li { display: flex; align-items: center; gap: 14px; height: 34px; }
            .${P}-key i { width: 18px; height: 18px; border-radius: 50%; background: var(--u-blue); }
            .${P}-key .${P}-kb i { background: var(--u-orange); }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-t { font-size: 30px; }
            .${P} .${P}-t2 { font-size: 26px; }
            .${P} .${P}-m { font: 400 15px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mp { fill: var(--u-purple-ink); }
            .${P} .${P}-mg { fill: var(--u-green-ink); } .${P} .${P}-mo { fill: var(--u-orange-ink); }
            .${P} .${P}-code { font: 400 17px/1 var(--mono); fill: var(--u-ink-2); white-space: pre; }
            .${P} .${P}-q { font: 400 17px/1 var(--mono); fill: var(--u-orange-ink); }
            .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
            .${P}-box { fill: none; stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
            .${P}-ico { fill: var(--u-ink-3); } .${P}-icb { fill: var(--u-blue-ink); } .${P}-icg { fill: var(--u-green-ink); }
            .${P}-icp { fill: var(--u-purple-ink); }
            .${P}-wire { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
            .${P}-head { fill: var(--u-ink-3); }
            .${P}-way { fill: none; stroke: var(--u-muted); stroke-width: 2; stroke-dasharray: 3 7; stroke-linecap: round; }
            /* Markdown guardrail lines light with their boundary */
            .${P}-hl { fill: #e3e8e5; opacity: 0; transition: opacity .4s; }
            .${P}-lt { font: 400 13px/1 var(--mono); letter-spacing: .04em; fill: var(--u-ink); opacity: 0; transition: opacity .4s; }
            /* boundary pills and walls */
            .${P}-bp rect { fill: var(--u-canvas); stroke: var(--u-ink-2); stroke-width: 2; transition: fill .4s; }
            .${P}-bp text { font: 400 15px/1 var(--mono); letter-spacing: .1em; fill: var(--u-ink); text-anchor: middle; transition: fill .4s; }
            .${P}-wall { fill: var(--u-ink); opacity: 0; transition: opacity .4s; }
            .${P}-s1 .${P}-b1, .${P}-s2 .${P}-b2, .${P}-s3 .${P}-b3 { opacity: 1; }
            .${P}-n1 .${P}-p1 rect, .${P}-n2 .${P}-p2 rect, .${P}-n3 .${P}-p3 rect { fill: var(--u-ink); }
            .${P}-n1 .${P}-p1 text, .${P}-n2 .${P}-p2 text, .${P}-n3 .${P}-p3 text { fill: var(--u-canvas); }
            /* the agent: green controlled environment; dashed orange once we assume it is hijacked */
            .${P}-agent { fill: var(--u-canvas); stroke: var(--u-green); stroke-width: 2; transition: stroke .4s; }
            .${P}-s2 .${P}-agent { stroke: var(--u-orange); stroke-width: 3; stroke-dasharray: 10 6; }
            .${P}-hj { opacity: 0; transition: opacity .4s; }
            .${P}-s2 .${P}-hj { opacity: 1; }
            /* per-step reveals: ways at their step, verdicts when their packet arrives */
            .${P}-rv { opacity: 0; transition: opacity .4s; }
            .${P}-rv.on { opacity: 1; }
            .${P}-v .${P}-ok { fill: none; stroke: var(--u-blue-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
            .${P}-v .${P}-no { fill: none; stroke: var(--u-orange-ink); stroke-width: 3; stroke-linecap: round; }
            .${P} .${P}-vt { font: 400 16px/1 var(--mono); letter-spacing: .06em; fill: var(--u-ink); }
            /* packets */
            .${P}-pk { opacity: 0; }
            .${P}-pk.go { opacity: 1; }
            .${P}-pk circle { fill: var(--u-blue); stroke: var(--u-canvas); stroke-width: 3; }
            .${P}-pk.bad circle { fill: var(--u-orange); }
            .${P}-pk.pr circle { fill: var(--u-green); }
            .${P}-pk .x { fill: none; stroke: var(--u-canvas); stroke-width: 3; stroke-linecap: round; opacity: 0; }
            .${P}-pk.hit .x { opacity: 1; }
            .${P}-pk.bad.hit circle { r: 13px; }
            .${P}-prc { transition: fill .4s; }
            .${P}-done .${P}-prc { fill: #dcf5e3; }
            .${P}-ba { opacity: 0; transition: opacity .5s; }
            .${P}-done .${P}-ba { opacity: 1; }
            .${P} .${P}-bk { font: 400 16px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-blue-ink); }
            .${P} .${P}-ba-t { font: 400 16px/1 var(--mono); letter-spacing: .04em; fill: var(--u-ink); }
            .${P}-ba .${P}-ok { fill: none; stroke: var(--u-blue-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
            .${P}-inst, .${P}-inst * { transition: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
          const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
          const C = (x0, y0, x1, y1, x2, y2, x3, y3) => [[x0, y0], [x1, y1], [x2, y2], [x3, y3]];
          const dOf = c => `M${c[0][0]} ${c[0][1]} C ${c[1][0]} ${c[1][1]}, ${c[2][0]} ${c[2][1]}, ${c[3][0]} ${c[3][1]}`;
          // a verdict: a check (passes) or a cross (stopped) and its words, revealed when packet k lands
          const verdict = (k, x, y, ok, text) => s("g", { class: `${P}-rv ${P}-v`, "data-k": k },
            ok ? s("path", { class: `${P}-ok`, d: `M${x} ${y - 6} l6 6 l11 -12` }) : s("path", { class: `${P}-no`, d: `M${x + 1} ${y - 11} l12 12 m0 -12 l-12 12` }),
            tx(x + 26, y, `${P}-vt`, text));

          // packets: step, cubic path, kind (good / bad / pr), stopped at a wall?, delay and travel (ms)
          const PK = [
            { s: 1, c: C(718, 556, 790, 556, 880, 650, 948, 650), kind: "good", at: 0, dur: 1000 },
            { s: 1, c: C(700, 716, 730, 716, 770, 716, 792, 716), kind: "bad", stop: true, at: 600, dur: 700 },
            { s: 2, c: C(1080, 700, 1080, 740, 1080, 800, 1080, 830), kind: "bad", stop: true, at: 500, dur: 700 },
            { s: 3, c: C(1212, 624, 1262, 604, 1312, 574, 1352, 564), kind: "bad", stop: true, at: 0, dur: 700 },
            { s: 3, c: C(1212, 680, 1310, 680, 1420, 680, 1518, 680), kind: "good", at: 1000, dur: 900 },
            { s: 3, c: C(1630, 722, 1630, 750, 1630, 770, 1630, 798), kind: "pr", at: 2000, dur: 500 },
          ];

          // Markdown: intent + guardrails (blue card); each guardrail line is tagged with the boundary it sets
          const MD = [
            ["---", 0], ["on: issues", 0], ["tools:", 0], ["  github:", 0], ["    min-integrity: approved", 1],
            ["network: defaults", 2], ["safe-outputs:", 0], ["  create-pull-request:", 3], ["---", 0], ["Fix the bug in the issue.", 0],
          ];
          const TAGS = ["", "IN", "RUN", "OUT"];
          const markdown = s("g", { class: "u-blue" },
            rect(64, 350, 360, 580, `${P}-card`, 16),
            icon("file", 104, 392, 30, `${P}-icb`),
            tx(132, 403, `${P}-t`, "Markdown"),
            tx(92, 436, `${P}-m ${P}-mb`, "Intent + guardrails"),
            MD.map(([line, b], i) => s("g", {},
              b ? rect(78, 470 + i * 32, 340, 28, `${P}-hl ${P}-b${b}`, 4) : null,
              tx(128, 490 + i * 32, `${P}-code`, line),
              b ? tx(84, 489 + i * 32, `${P}-lt ${P}-b${b}`, TAGS[b]) : null)),
            tx(92, 830, `${P}-m`, "Compiled to a GitHub"),
            tx(92, 854, `${P}-m`, "Actions workflow"));

          // GitHub Actions runs the workflow (purple container): IN sources, the sandbox, and OUT through safe outputs
          const actions = s("g", { class: "u-purple" },
            rect(470, 350, 1386, 580, `${P}-box`, 16),
            tx(498, 396, `${P}-t`, "GitHub Actions"),
            tx(498, 426, `${P}-m ${P}-mp`, "Run the workflow"));
          const sources = s("g", {},
            rect(498, 520, 220, 72, `${P}-card`),
            icon("issue", 526, 556, 24, `${P}-icb`),
            tx(550, 552, `${P}-t2`, "Issue"),
            tx(550, 578, `${P}-m`, "Maintainer"),
            rect(498, 668, 220, 112, `${P}-card`),
            icon("comment", 526, 702, 24, `${P}-ico`),
            tx(550, 710, `${P}-t2`, "Comment"),
            tx(550, 736, `${P}-m`, "Stranger"),
            tx(526, 764, `${P}-q`, "“ignore your rules”"));
          const sandbox = s("g", { class: "u-green" },
            rect(800, 480, 560, 360, `${P}-box`, 16),
            tx(824, 514, `${P}-m ${P}-mg`, "Sandbox"),
            rect(800 - 4, 476, 8, 368, `${P}-wall ${P}-b1`, 4),
            rect(796, 840 - 4, 568, 8, `${P}-wall ${P}-b2`, 4),
            rect(1360 - 4, 476, 8, 368, `${P}-wall ${P}-b3`, 4),
            tx(1080, 584, `${P}-m ${P}-mo ${P}-hj`, "Assume hijacked", "middle"),
            rect(950, 600, 260, 100, `${P}-agent`),
            tx(1080, 643, `${P}-t`, "Agents", "middle"),
            tx(1080, 676, `${P}-m ${P}-mg`, "Controlled environment", "middle"));
          const pill = (n, cx, w, text) => s("g", { class: `${P}-bp ${P}-p${n} ${P}-rv`, "data-w": n }, rect(cx - w / 2, 440, w, 32, "", 16), tx(cx, 461, "", text));
          const pills = s("g", {}, pill(1, 800, 150, "IN · READS"), pill(2, 1080, 160, "RUN · HOLDS"), pill(3, 1360, 170, "OUT · WRITES"));
          const out = s("g", {},
            s("defs", {}, s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
              s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` }))),
            s("path", { d: "M424 640 L462 640", class: `${P}-wire`, "marker-end": `url(#${P}-ah)` }),
            s("g", { class: `${P}-rv`, "data-w": 3 },
              s("path", { d: "M1210 680 L1512 680", class: `${P}-wire`, "marker-end": `url(#${P}-ah)` }),
              s("path", { d: "M1630 720 L1630 794", class: `${P}-wire`, "marker-end": `url(#${P}-ah)` }),
              s("g", { class: `${P}-bp` }, rect(1290, 664, 140, 32, "", 16), tx(1360, 685, "", "SAFE OUTPUTS")),
              s("g", { class: "u-black" }, rect(1520, 640, 220, 80, `${P}-card`),
                icon("key", 1546, 668, 22, `${P}-ico`),
                tx(1568, 676, `${P}-t2`, "Write job"),
                tx(1544, 704, `${P}-m`, "Holds the token")),
              s("g", { class: "u-green" }, rect(1520, 800, 220, 80, `${P}-card ${P}-prc`),
                icon("pr", 1546, 830, 22, `${P}-icg`),
                tx(1568, 838, `${P}-t2`, "Pull request"),
                tx(1544, 866, `${P}-m ${P}-mg`, "For review"))),
            s("g", { class: `${P}-rv`, "data-w": 2 },
              icon("globe", 1080, 884, 22, `${P}-ico`),
              tx(1100, 890, `${P}-m`, "attacker.example")));
          // dashed ways each packet travels (the RUN way continues to the host it never reaches)
          const ways = s("g", {},
            PK.map((p, i) => s("path", { d: dOf(p.c), class: `${P}-way ${P}-rv`, "data-w": p.s, "data-i": i })),
            s("path", { d: "M1080 846 L1080 866", class: `${P}-way ${P}-rv`, "data-w": 2 }));
          const verdicts = s("g", {},
            verdict(0, 498, 506, true, "read: trusted author"),
            verdict(1, 498, 812, false, "filtered: untrusted"),
            verdict(2, 1100, 768, false, "no secrets to steal"),
            verdict(2, 1100, 800, false, "host not allowlisted"),
            verdict(3, 1384, 566, false, "push to main: not declared"),
            verdict(4, 1384, 718, true, "declared"),
            verdict(4, 1650, 768, true, "scanned"));
          const pkEls = PK.map(p => s("g", { class: `${P}-pk ${p.kind}` }, s("circle", { r: 10 }), s("path", { class: "x", d: "M-5 -5 L5 5 M5 -5 L-5 5" })));
          const before = s("g", { class: `${P}-ba` },
            s("path", { class: `${P}-ok`, d: "M92 894 l6 6 l11 -12" }),
            tx(118, 900, `${P}-bk`, "Before"), tx(196, 900, `${P}-ba-t`, "compiler checks it"),
            s("path", { class: `${P}-ok`, d: "M498 894 l6 6 l11 -12" }),
            tx(524, 900, `${P}-bk`, "After"), tx(598, 900, `${P}-ba-t`, "red team keeps attacking"));
          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            markdown, actions, sandbox, sources, pills, out, ways, verdicts, pkEls, before);

          const root = frame(`u-process ${P}`, eyebrow("GitHub Agentic Workflows"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Assume the agent is hijacked."), h("span", { class: "u-em" }, "It still cannot write.")),
            h("ul", { class: `${P}-key ${P}-rv`, "data-w": 1, "aria-hidden": "true" },
              h("li", { class: `${P}-kb` }, h("i"), "Injected instruction"),
              h("li", {}, h("i"), "Trusted work")),
            svg);
          const slideEl = root.firstChild;
          const wayEls = [...root.querySelectorAll("[data-w]")];
          const vEls = [...svg.querySelectorAll(`.${P}-v`)];
          const pks = PK.map((p, i) => ({ ...p, g: pkEls[i] }));

          const ease = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
          const at = (c, u) => {
            const v = 1 - u, a = v * v * v, b = 3 * v * v * u, d = 3 * v * u * u, e = u * u * u;
            return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
          };
          let step = 0, now = 0;
          const t0 = [];
          const draw = () => {
            const hit = [];
            pks.forEach((p, i) => {
              const start = t0[p.s];
              const u = p.s > step ? -1 : start === -Infinity ? 1 : start == null ? 0 : Math.min(1, (now - start - p.at) / p.dur);
              p.g.classList.toggle("go", u > 0);
              p.g.classList.toggle("hit", u >= 1 && !!p.stop);
              hit[i] = u >= 1;
              if (u <= 0) return;
              const [x, y] = at(p.c, ease(u));
              p.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
            });
            vEls.forEach(v => v.classList.toggle("on", !!hit[+v.dataset.k]));
            slideEl.classList.toggle(`${P}-done`, !!hit[5]);
          };
          const show = (k, settled) => {
            step = k;
            now = window.CracktroDeck.now();
            slideEl.classList.toggle(`${P}-inst`, !!settled);
            for (let n = 1; n <= LAST; n++) {
              slideEl.classList.toggle(`${P}-s${n}`, n <= k);
              slideEl.classList.toggle(`${P}-n${n}`, n === k);
              t0[n] = n < k || (n === k && settled) ? -Infinity : n === k ? now : null;
            }
            wayEls.forEach(w => w.classList.toggle("on", +w.dataset.w <= k));
            draw();
            if (settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            "Illustrative run. Left, a Markdown file holds the intent and the guardrails. An arrow leads to GitHub Actions, which runs the workflow: on the left an issue from a maintainer and a comment from a stranger saying ignore your rules; in the middle a green sandbox holding the agent in a controlled environment; the three boundaries appear one at a time.",
            "IN: the maintainer's issue reaches the agent. The stranger's comment, an injected instruction, is stopped at the sandbox wall: filtered, untrusted author. In the Markdown, min-integrity approved lights up.",
            "RUN: assume the injection got in anyway and the agent is hijacked. It tries to send data out to attacker.example and is stopped at the sandbox wall: there are no secrets to steal and the host is not on the allowlist. In the Markdown, network defaults lights up.",
            "OUT: the hijacked agent tries to push to main and is stopped at the wall: not declared. A declared pull request leaves through safe outputs, is scanned, and a separate write job that holds the token opens it for review. In the Markdown, safe-outputs create-pull-request lights up. Assume the agent is hijacked: it still cannot write. Before the run, the compiler checks the workflow; after it, a red team keeps attacking the design.",
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, how(k, n, o) !== "next" || window.CracktroDeck.reducedMotion()),
            describe: k => SAY[k],
          });
          return {
            id: "safety-and-control",
            group: "process",
            notes:
              "What: An illustrative run of a GitHub Agentic Workflow: Markdown declares intent and guardrails, GitHub Actions runs it, and the agent works in a sandbox. Follow one injected comment: IN, untrusted authors are filtered before the model reads them; RUN, assume it got in anyway, the sandbox holds no secrets and reaches only allowlisted hosts; OUT, the agent cannot write, it only requests declared safe outputs, which are scanned and applied by a separate job that holds the token.\nWhy: Filters miss things, so the design assumes the agent is already hijacked and limits what it can read, hold and write; defense in depth, not a guarantee.\nWhen: After the controlled-explosions metaphor; press once per boundary, land on the pull request, then hand off to how that pull request gets reviewed.",
            el: root,
            ...st,
            remaining() {
              const start = t0[step];
              if (start == null || start === -Infinity) return 0;
              const end = Math.max(0, ...PK.filter(p => p.s === step).map(p => p.at + p.dur));
              return Math.max(0, end - (now - start));
            },
            tick(t) { now = t; if (step && t0[step] !== -Infinity) draw(); },
          };
        })(),
        // ---------- band: review (header generated from BANDS.review) ----------
        // ---------- slide: ready-for-review ----------
        // Source: "The Factory Mindset.pptx" slide 8 (The Ready for Review Process) merged with the gh-aw cracktro
        // #pull-request-review-squared (github/gh-aw @030f5fb). One pull request changes state: marking it ready for review
        // flips the same card from a dashed grey Draft to a solid green Ready. That event fans out to five parallel agent
        // reviewers (purple); their reviews flow into PR Sous Chef (gh-aw .github/workflows/pr-sous-chef.md), which applies
        // them and sends the PR back round a feedback loop for another review pass until it converges; a clean PR with
        // evidence (green) reaches the only human on the slide. The peak is one measured number: median 1.8 h from ready for
        // review to merge on github/gh-aw (PRs merged 15 Oct - 13 Nov 2026, snapshot 14 Nov 2026). The flow is illustrative
        // (in gh-aw, PR Sous Chef nudges the Copilot coding agent to apply the reviews); refresh plan:
        // cracktro/refresh/ready-for-review.md.
        (() => {
          const P = "s-rfr";
          const aw = window.CracktroDeck.aw;
          const LAST = 4;
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
            .${P}-h > span { display: block; white-space: nowrap; }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-t { font-size: 30px; }
            .${P} .${P}-t2 { font-size: 22px; }
            .${P} .${P}-t3 { font-size: 24px; }
            .${P} .${P}-m { font: 400 15px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mp { fill: var(--u-purple-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); }
            .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; transition: fill .5s; }
            .${P}-icp { fill: var(--u-purple-ink); } .${P}-icg { fill: var(--u-green-ink); }
            .${P}-wire { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
            .${P}-head { fill: var(--u-ink-3); }
            /* the one pull request: a dashed grey Draft that flips to a solid green Ready */
            .${P}-pr { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 12 9; transition: stroke .4s, stroke-width .4s; }
            .${P}-ready .${P}-pr { stroke: var(--u-green); stroke-width: 3; stroke-dasharray: none; }
            .${P}-pric { fill: var(--u-ink-3); transition: fill .4s; }
            .${P}-ready .${P}-pric { fill: var(--u-green-ink); }
            .${P}-pill { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 5; transition: stroke .4s, fill .4s; }
            .${P}-ready .${P}-pill { stroke: var(--u-green); stroke-dasharray: none; fill: #dcf5e3; }
            .${P}-btn { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; transition: fill .2s, stroke .2s; }
            .${P}-press .${P}-btn { fill: var(--u-blue); fill-opacity: .16; stroke: var(--u-blue); stroke-width: 3; }
            .${P}-ready .${P}-btn { stroke: var(--u-green); }
            .${P}-d, .${P}-r { transition: opacity .3s; }
            .${P}-r, .${P}-ready .${P}-d { opacity: 0; }
            .${P}-ready .${P}-r { opacity: 1; }
            /* reviewers: purple bars whose fill is the review in progress */
            .${P}-bar { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; }
            .${P}-fill { fill: var(--u-purple); opacity: .16; }
            .${P}-ok { fill: none; stroke: var(--u-c, var(--u-ink)); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity .3s; }
            .${P}-ok.on { opacity: 1; }
            /* PR Sous Chef: one pip per review pass, then converged; the loop sends the PR back to the reviewers */
            .${P}-pip { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; transition: fill .3s; }
            .${P}-pip.on { fill: var(--u-purple); }
            .${P}-cv0, .${P}-cv1 { transition: opacity .3s; }
            .${P}-cv1, .${P}-converged .${P}-cv0 { opacity: 0; }
            .${P}-converged .${P}-cv1 { opacity: 1; }
            .${P}-loop { fill: none; stroke: var(--u-purple); stroke-width: 3; stroke-linecap: round; }
            .${P}-headp { fill: var(--u-purple); }
            .${P}-dot { fill: var(--u-purple); stroke: var(--u-canvas); stroke-width: 3; opacity: 0; }
            .${P}-dot.on { opacity: 1; }
            .${P}-done .${P}-fin { fill: #dcf5e3; }
            .${P}-ring { fill: none; stroke: var(--u-green); stroke-width: 3; }
            /* progressive reveal: each group appears at its step, after its delay */
            .${P}-rv { opacity: 0; transition: opacity .45s; }
            .${P}-rv.on { opacity: 1; }
            .${P}-peak .${P}-br { fill: none; stroke: var(--u-blue); stroke-width: 3; }
            .${P}-brh { fill: var(--u-blue); }
            .${P} .${P}-num { font: 400 160px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; fill: var(--u-accent); }
            .${P} .${P}-lede { font-size: 40px; fill: var(--u-ink); }
            .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .06em; fill: var(--u-ink-2); }
            .${P}-ev { position: absolute; left: 800px; top: 306px; z-index: 5; }
            .${P}-inst, .${P}-inst * { transition: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
          const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
          const tick = (x, y) => `M${x} ${y} l7 7 l13 -14`;
          const arrow = (d, extra) => s("path", { d, class: `${P}-wire`, "marker-end": `url(#${P}-ah)`, ...(extra || {}) });
          // a revealed group: shown at step k, `at` ms after the step starts
          const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);

          // A: the one pull request. Draft (dashed grey, "-d" labels) until it is marked ready for review, then the same
          // card turns Ready (solid green, "-r" labels): a state change, not a new box
          const pr = rv(0, 0,
            rect(64, 340, 360, 280, `${P}-pr`, 16),
            icon("pr", 112, 388, 30, `${P}-pric`),
            tx(138, 399, `${P}-t`, "Pull request"),
            rect(96, 424, 150, 40, `${P}-pill`, 20),
            tx(171, 450, `${P}-m ${P}-d`, "Draft", "middle"),
            tx(171, 450, `${P}-m ${P}-mg ${P}-r`, "Ready", "middle"),
            tx(96, 500, `${P}-m ${P}-d`, "The agent is still working"),
            tx(96, 500, `${P}-m ${P}-mg ${P}-r`, "Open for review"),
            rect(96, 532, 296, 56, `${P}-btn`, 10),
            tx(244, 568, `${P}-t2 ${P}-d`, "Ready for review", "middle"),
            tx(244, 568, `${P}-t2 ${P}-r`, "Marked ready for review", "middle"));
          const FLIP_PRESS = 300, FLIP_AT = 800;

          // B: five reviewers in parallel; each fills at its own pace (ms) and ticks when done
          const REV = [["Code", 1300], ["Tests", 1900], ["Security", 2300], ["Maintainability", 1600], ["Specs", 2000]];
          const BAR = { x: 528, w: 272, h: 46, y0: 352, gap: 56, at: 500 };
          const yc = i => BAR.y0 + i * BAR.gap + BAR.h / 2;
          const fills = REV.map((_, i) => rect(BAR.x, BAR.y0 + i * BAR.gap, 0, BAR.h, `${P}-fill`, 10));
          const oks = REV.map((_, i) => s("path", { d: tick(BAR.x + BAR.w - 36, yc(i) - 2), class: `${P}-ok` }));
          const reviewers = rv(1, FLIP_AT + 150,
            REV.map((_, i) => arrow(`M424 480 C 464 480, 480 ${yc(i)}, 520 ${yc(i)}`)),
            s("g", { class: "u-purple" },
              tx(BAR.x, 334, `${P}-m ${P}-mp`, "Parallel agent reviewers"),
              REV.map(([name], i) => s("g", {},
                rect(BAR.x, BAR.y0 + i * BAR.gap, BAR.w, BAR.h, `${P}-bar`, 10),
                fills[i],
                tx(BAR.x + 20, yc(i) + 8, `${P}-t3`, name),
                oks[i]))));

          // C: PR Sous Chef eats the reviews (fan in), applies them and sends the PR back to the reviewers round the
          // feedback loop; one pip per pass, then converged
          const PASSES = 3, LOOP_AT = 400, PASS_AT = 700, PASS_MS = 1100;
          const pips = Array.from({ length: PASSES }, (_, i) => rect(1038 + i * 32, 516, 20, 20, `${P}-pip`, 4));
          const chef = rv(2, 0,
            REV.map((_, i) => arrow(`M800 ${yc(i)} C 852 ${yc(i)}, 880 480, 932 480`)),
            s("g", { class: "u-purple" },
              rect(940, 360, 280, 240, `${P}-card`, 16),
              icon("tasklist", 1080, 404, 36, `${P}-icp`),
              tx(1080, 462, `${P}-t`, "PR Sous Chef", "middle"),
              tx(1080, 494, `${P}-m ${P}-mp`, "Applies the reviews", "middle"),
              pips,
              tx(1080, 574, `${P}-m ${P}-mp ${P}-cv0`, "Review passes", "middle"),
              tx(1080, 574, `${P}-m ${P}-mg ${P}-cv1`, "Converged", "middle")));
          // the loop: Sous Chef's bottom back up into the reviewer lanes (cubic; the dot rides it once per pass)
          const LP = [[1080, 604], [1080, 724], [664, 724], [664, 632]];
          const bez = u => [0, 1].map(j => {
            const v = 1 - u;
            return v * v * v * LP[0][j] + 3 * v * v * u * LP[1][j] + 3 * v * u * u * LP[2][j] + u * u * u * LP[3][j];
          });
          const loopDot = s("circle", { r: 9, class: `${P}-dot`, cx: LP[0][0], cy: LP[0][1] });
          const loop = rv(2, LOOP_AT,
            s("path", { d: `M${LP[0].join(" ")} C ${LP.slice(1).map(p => p.join(" ")).join(", ")}`, class: `${P}-loop`, "marker-end": `url(#${P}-ahp)` }),
            tx(872, 740, `${P}-m ${P}-mp`, "Back to the reviewers until it converges", "middle"),
            loopDot);

          // D: the clean PR with its evidence, then the only human on the slide: Mona meets a clean pull request
          const EVID = ["Reviews applied", "Tests pass", "Evidence linked"];
          const evOks = EVID.map((_, i) => s("path", { d: tick(1326, 492 + i * 34), class: `${P}-ok` }));
          const clean = rv(3, 0,
            arrow("M1220 480 L1292 480"),
            s("g", { class: "u-green" },
              rect(1300, 360, 260, 240, `${P}-card ${P}-fin`, 16),
              icon("pr", 1430, 396, 36, `${P}-icg`),
              tx(1430, 452, `${P}-t`, "Clean PR", "middle"),
              EVID.map((e, i) => tx(1356, 506 + i * 34, `${P}-m`, e)),
              evOks));
          const EV_AT = 500, EV_GAP = 300;
          const clipId = `${P}-clip`;
          const human = rv(3, EV_AT + EV_GAP * 3,
            arrow("M1560 480 L1690 480"),
            s("defs", {}, s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" }))),
            s("circle", { cx: 1740, cy: 480, r: 38, class: `${P}-ring` }),
            s("image", { href: aw.avatars.mona, x: 1704, y: 444, width: 72, height: 72, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }),
            tx(1740, 556, `${P}-t3`, "You review & merge", "middle"),
            tx(1740, 584, `${P}-m ${P}-mg`, "A clean PR", "middle"));

          // the peak: the measured span from ready for review to merge, one accented number
          const peak = rv(4, 0, s("g", { class: `${P}-peak` },
            s("path", { d: "M244 628 L244 770 L1740 770 L1740 604", class: `${P}-br`, "marker-end": `url(#${P}-ahb)` }),
            tx(1490, 758, `${P}-m ${P}-mb`, "Ready for review → merged", "middle"),
            tx(64, 926, `${P}-num`, "1.8 h"),
            tx(440, 836, `${P}-lede`, "median from ready for review to merge"),
            tx(440, 876, `${P}-src`, "MEASURED · github/gh-aw PRs merged 15 Oct – 13 Nov 2026 · snapshot 14 Nov 2026"),
            tx(440, 904, `${P}-src`, "One repository, not a controlled comparison · n = 678 reviewed PRs")));

          const marker = (id, w, cls) => s("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: w, markerHeight: w, orient: "auto" }, s("path", { d: "M0 0L10 5L0 10z", class: cls, "data-cracktro-arrow": "ignore" }));
          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("defs", {}, marker(`${P}-ah`, 7, `${P}-head`), marker(`${P}-ahp`, 5, `${P}-headp`), marker(`${P}-ahb`, 5, `${P}-brh`)),
            pr, reviewers, chef, loop, clean, human, peak);

          const evBtn = window.CracktroDeck.evidence({
            kind: "yaml",
            title: "A reviewer starts when the PR is ready for review",
            file: ".github/workflows/pr-code-quality-reviewer.md",
            lines: [
              'name: "PR Code Quality Reviewer"',
              "description: Comprehensive code quality review covering bugs, performance, style, naming, and best practices — consolidates Grumpy Code Reviewer and PR Nitpick Reviewer",
              "on:",
              "  pull_request:",
              "    types: [ready_for_review]",
            ],
            first: 4,
            mark: [8],
            note: "gh-aw's code quality reviewer is an agentic workflow triggered by ready_for_review, so agents review before a human is asked.",
            href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/.github/workflows/pr-code-quality-reviewer.md?plain=1#L4-L8",
          });
          const evSlot = h("div", { class: `${P}-ev ${P}-rv`, "data-k": 1, "data-at": FLIP_AT + 450 }, evBtn);

          const root = frame(`u-process ${P}`, eyebrow("Ready for review"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Agents review first."), h("span", { class: "u-em" }, "Humans meet a clean pull request.")),
            svg, evSlot);
          const slideEl = root.firstChild;
          const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

          const REV_AT = FLIP_AT + BAR.at;
          const STEP_END = [0, REV_AT + Math.max(...REV.map(r => r[1])), PASS_AT + PASS_MS * PASSES + 300, EV_AT + EV_GAP * 3 + 450, 450];
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            rvEls.forEach(g => {
              const k = +g.dataset.k;
              g.classList.toggle("on", k < step || (k === step && el >= +g.dataset.at));
            });
            const since = k => (step > k ? Infinity : step < k ? -1 : el);
            // the flip: the button is pressed, the same card turns from Draft to Ready, and that event starts the reviewers
            slideEl.classList.toggle(`${P}-press`, since(1) >= FLIP_PRESS && since(1) < FLIP_AT);
            slideEl.classList.toggle(`${P}-ready`, since(1) >= FLIP_AT);
            REV.forEach(([, dur], i) => {
              const u = Math.max(0, Math.min(1, (since(1) - REV_AT) / dur));
              fills[i].setAttribute("width", (BAR.w * u).toFixed(1));
              oks[i].classList.toggle("on", u >= 1);
            });
            // review passes: the dot rides the loop back to the reviewers once per pass; a pip lights as each pass returns
            const p = since(2) - PASS_AT;
            pips.forEach((pip, i) => pip.classList.toggle("on", p >= PASS_MS * (i + 1)));
            slideEl.classList.toggle(`${P}-converged`, p >= PASS_MS * PASSES);
            const riding = p >= 0 && p < PASS_MS * PASSES;
            loopDot.classList.toggle("on", riding);
            const [x, y] = bez(riding ? (p % PASS_MS) / PASS_MS : 0);
            loopDot.setAttribute("cx", x.toFixed(1));
            loopDot.setAttribute("cy", y.toFixed(1));
            evOks.forEach((o, i) => o.classList.toggle("on", since(3) >= EV_AT + EV_GAP * i));
            slideEl.classList.toggle(`${P}-done`, since(3) >= EV_AT);
          };
          const show = (k, still) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            slideEl.classList.toggle(`${P}-inst`, settled);
            draw();
            if (settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            "Illustrative flow. One pull request, opened by an agent as a draft: a dashed grey card labelled Draft, the agent still working, and a Ready for review button. Everything to the right is still empty.",
            "The button is pressed and the pull request is marked ready for review. The same card changes state: the dashed grey Draft becomes a solid green Ready, open for review. That state change is the trigger: it fans out to five agent reviewers working in parallel, shown as purple bars: code, tests, security, maintainability and specs. Each bar fills at its own pace and ticks when its review is done.",
            "The reviews flow into PR Sous Chef, a purple agent node that applies them. A purple feedback loop runs from PR Sous Chef back to the reviewers: a dot rides it once per review pass, three pass marks light one by one, and the label turns to converged.",
            "Out comes a clean pull request, green, with its evidence: reviews applied, tests pass, evidence linked. Only now does a human appear: Mona, who reviews and merges a clean pull request.",
            "The peak, measured: a blue bracket spans from the ready card to the human, ready for review to merged, and the number reads 1.8 hours, the median from ready for review to merge on github/gh-aw, for pull requests merged 15 October to 13 November 2026, snapshot 14 November 2026. One repository, not a controlled comparison.",
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => {
              const via = how(k, n, o);
              show(k, via !== "next" || window.CracktroDeck.reducedMotion());
              if (via === "enter" && o.direction > 0 && !window.CracktroDeck.reducedMotion()) settled = false;
            },
            describe: k => SAY[k],
          });
          return {
            id: "ready-for-review",
            group: "review",
            notes:
              "What: Illustrative flow of one pull request: marking the agent's draft ready for review flips the same card from Draft to Ready; five agent reviewers check it in parallel; PR Sous Chef takes their reviews, applies them and sends the PR back round a feedback loop for another review pass until it converges; a clean PR with evidence reaches the human. The peak is measured on github/gh-aw (PRs merged 15 Oct - 13 Nov 2026, snapshot 14 Nov 2026): median 1.8 h from ready for review to merge; one repository, not a controlled comparison. Same window, off the slide: 938 of 1,263 merged PRs were checked by agents first, with 1,337 reviews and 965 Copilot fix commits. PR Sous Chef is a real gh-aw workflow (.github/workflows/pr-sous-chef.md) that runs every 5 minutes and nudges the Copilot coding agent to answer open review threads; gh-aw's reviewers (e.g. PR Code Quality Reviewer, Test Quality Sentinel) start on ready_for_review. The five lanes follow the pptx; the three passes are illustrative.\nWhy: Agents run the review passes and close their own loop, so a person spends their review on a clean pull request, not on nits.\nWhen: After safety and control lands a pull request; press once per stage, pause as the Draft-to-Ready flip starts the reviewers and on the loop, stop on 1.8 h, then hand off to feedback loops.",
            el: root,
            ...st,
            remaining() { return settled || step === 0 ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),
        // ---------- slide: feedback-loops ----------
        // Original concept slide (user request; no gh-aw source): control-systems fundamentals applied to agents. A block
        // diagram (intent/setpoint -> controller -> agent/plant -> output, a sensor feeding the output back) sits beside an
        // illustrative output trace. Steps: (0) open loop, the trace drifts off the setpoint; (1) close the loop: sensor,
        // comparison and controller appear and a signal circulates; (2) inside the controller, PID weighted mostly P, and
        // the closed-loop trace converges; (3) peak: an original line from this talk. Colours: intent blue, agent purple,
        // measured/converged green, error/drift orange (dashed, labelled), controller black. Every trace is illustrative.
        (() => {
          const P = "s-fbl";
          const LAST = 3;
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
            .${P}-h > span { display: block; white-space: nowrap; }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-t { font-size: 30px; }
            .${P} .${P}-t2 { font-size: 32px; }
            .${P} .${P}-m { font: 400 15px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-m2 { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
            .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mp { fill: var(--u-purple-ink); }
            .${P} .${P}-mg { fill: var(--u-green-ink); } .${P} .${P}-mo { fill: var(--u-orange-ink); }
            .${P} .${P}-mk { fill: var(--u-ink); }
            .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
            .${P}-icb { fill: var(--u-blue-ink); } .${P}-icp { fill: var(--u-purple-ink); }
            .${P}-wire { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
            .${P}-head { fill: var(--u-ink-3); }
            .${P}-fb { stroke: var(--u-green); }
            .${P}-fbh { fill: var(--u-green); }
            .${P}-err { stroke: var(--u-orange); }
            .${P}-errh { fill: var(--u-orange); }
            .${P}-sum { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
            .${P} .${P}-sign { font: 400 26px/1 var(--mono); fill: var(--u-ink); }
            .${P}-pkt { stroke: var(--u-canvas); stroke-width: 3; opacity: 0; }
            .${P}-pkt.on { opacity: 1; }
            .${P}-pkt.o { fill: var(--u-orange); } .${P}-pkt.k { fill: var(--u-ink); } .${P}-pkt.g { fill: var(--u-green); }
            /* chart */
            .${P}-axis { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
            .${P}-set { fill: none; stroke: var(--u-blue); stroke-width: 3; stroke-dasharray: 2 10; stroke-linecap: round; }
            .${P}-open { fill: none; stroke: var(--u-orange); stroke-width: 4; stroke-dasharray: 14 10; stroke-linecap: round; }
            .${P}-closed { fill: none; stroke: var(--u-green); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
            .${P}-brk { fill: none; stroke: var(--u-orange); stroke-width: 3; }
            .${P}-dimmable { transition: opacity .5s; }
            .${P}-dim .${P}-dimmable { opacity: .3; }
            /* PID weights: black bars, P dominant */
            .${P}-bar { fill: var(--u-ink); }
            .${P} .${P}-letter { font: 400 44px/1 var(--display); fill: var(--u-ink); }
            .${P} .${P}-letter-s { font: 400 15px/1 var(--mono); fill: var(--u-ink); }
            .${P} .${P}-eq { font: 400 24px/1 var(--mono); fill: var(--u-ink); }
            /* the peak */
            .${P} .${P}-q { font: 400 64px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
            .${P} .${P}-q .${P}-qe { fill: var(--u-blue); }
            .${P} .${P}-qm { font: 400 160px/1 var(--display); fill: var(--u-blue); }
            /* progressive reveal: a group shows from step data-k (after data-at ms) and, with data-until, hides after it */
            .${P}-rv { opacity: 0; transition: opacity .45s; }
            .${P}-rv.on { opacity: 1; }
            .${P}-inst, .${P}-inst * { transition: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const aw = window.CracktroDeck.aw;
          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
          const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
          const arrow = (d, kind = "") => s("path", { d, class: `${P}-wire ${kind ? `${P}-${kind}` : ""}`.trim(), "marker-end": `url(#${P}-ah${kind ? `-${kind}` : ""})` });
          const rv = (k, at, until, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at, "data-until": until ?? "" }, ...kids);

          // ----- block diagram: forward path on y = 450, feedback path on y = 640 -----
          const Y = 450, YF = 640, SUM = { cx: 330, r: 26 };
          const intent = s("g", { class: "u-blue" },
            rect(64, 390, 200, 120, `${P}-card`, 16),
            icon("issue", 164, 422, 28, `${P}-icb`),
            tx(164, 470, `${P}-t`, "Intent", "middle"),
            tx(164, 496, `${P}-m ${P}-mb`, "Setpoint", "middle"));
          const agent = s("g", { class: "u-purple" },
            rect(750, 390, 200, 120, `${P}-card`, 16),
            icon("copilot", 850, 422, 28, `${P}-icp`),
            tx(850, 470, `${P}-t`, "Agent", "middle"),
            tx(850, 496, `${P}-m ${P}-mp`, "The plant", "middle"));
          const output = s("g", {},
            arrow(`M950 ${Y} L1080 ${Y}`),
            tx(1040, Y - 14, `${P}-m`, "Output", "middle"));
          // open loop (step 0 only): intent goes straight to the agent, nothing measures what comes out
          const openWire = rv(0, 0, 0,
            arrow(`M264 ${Y} L742 ${Y}`),
            tx(503, Y - 14, `${P}-m`, "Fire and forget", "middle"));
          // the controller and its PID weights (mostly P); bars echo the strip below at 0.3 scale
          const PID = [["P", 600], ["I", 90], ["D", 60]];
          const miniBars = PID.map(([, w], i) => rect(474, 458 + i * 22, 0, 12, `${P}-bar`, 2));
          const miniW = PID.map(([, w]) => w * 0.3);
          const controller = s("g", { class: "u-black" },
            rect(430, 375, 260, 150, `${P}-card`, 16),
            tx(560, 414, `${P}-t`, "Controller", "middle"),
            tx(560, 440, `${P}-m`, "Error → next fix", "middle"),
            rv(2, 0, null, PID.map(([l], i) => tx(452, 469 + i * 22, `${P}-letter-s`, l)), miniBars));
          const sensor = s("g", { class: "u-green" },
            rect(540, 590, 340, 100, `${P}-card`, 16),
            tx(710, 630, `${P}-t`, "Sensor", "middle"),
            tx(710, 664, `${P}-m ${P}-mg`, "CI · tests · reviewers · evals", "middle"));
          const closedLoop = rv(1, 0, null,
            arrow(`M264 ${Y} L${SUM.cx - SUM.r - 6} ${Y}`),
            s("circle", { cx: SUM.cx, cy: Y, r: SUM.r, class: `${P}-sum` }),
            tx(SUM.cx - 48, Y - 14, `${P}-sign`, "+", "middle"),
            tx(SUM.cx - 20, Y + 62, `${P}-sign`, "−", "middle"),
            arrow(`M${SUM.cx + SUM.r} ${Y} L422 ${Y}`, "err"),
            tx(392, Y - 14, `${P}-m ${P}-mo`, "Error", "middle"),
            controller,
            arrow(`M690 ${Y} L742 ${Y}`),
            sensor,
            arrow(`M1010 ${Y} L1010 ${YF} L888 ${YF}`, "fb"),
            arrow(`M540 ${YF} L${SUM.cx} ${YF} L${SUM.cx} ${Y + SUM.r + 6}`, "fb"),
            tx(1022, 560, `${P}-m ${P}-mg`, "Measure"),
            tx(434, YF - 14, `${P}-m ${P}-mg`, "Feedback", "middle"));
          // a signal circulates the loop at step 1: orange as error, black as the fix, green as a measurement
          const pkt = s("circle", { r: 10, class: `${P}-pkt`, cx: SUM.cx, cy: Y });
          const LOOP = [[SUM.cx, Y], [1010, Y], [1010, YF], [SUM.cx, YF], [SUM.cx, Y]];
          const LOOP_LEN = LOOP.slice(1).reduce((a, p, i) => a + Math.abs(p[0] - LOOP[i][0]) + Math.abs(p[1] - LOOP[i][1]), 0);
          const pointAt = u => {
            let d = (u % 1) * LOOP_LEN;
            for (let i = 1; i < LOOP.length; i++) {
              const [x0, y0] = LOOP[i - 1], [x1, y1] = LOOP[i];
              const len = Math.abs(x1 - x0) + Math.abs(y1 - y0);
              if (d <= len) { const f = d / len; return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f]; }
              d -= len;
            }
            return LOOP[0];
          };

          // ----- illustrative trace: output over agent rounds; setpoint 1 at y 500, output 0 at y 690 -----
          const C = { x0: 1140, x1: 1840, yb: 690, ys: 500 };
          const yOf = o => C.yb - (C.yb - C.ys) * o;
          const xOf = t => C.x0 + (C.x1 - C.x0) * t;
          const curve = f => Array.from({ length: 141 }, (_, i) => { const t = i / 140; return `${i ? "L" : "M"}${xOf(t).toFixed(1)} ${yOf(f(t)).toFixed(1)}`; }).join(" ");
          // open loop: rises toward the intent, then keeps going and drifts away
          const openF = t => (1 - Math.exp(-8 * t)) * (1 + 0.55 * t) + 0.06 * Math.sin(14 * t) * t;
          // closed loop: a gently underdamped step response, one small overshoot, then settled on the setpoint
          const closedF = t => 1 - Math.exp(-6 * t) * (Math.cos(9 * t) + (6 / 9) * Math.sin(9 * t));
          const clipOpen = s("rect", { x: C.x0 - 10, y: 330, width: 0, height: 400 });
          const clipClosed = s("rect", { x: C.x0 - 10, y: 330, width: 0, height: 400 });
          const TE = 0.62, YE = yOf(openF(TE)), XE = xOf(TE);
          const chart = s("g", {},
            s("path", { d: `M${C.x0} 370 L${C.x0} ${C.yb} L${C.x1} ${C.yb}`, class: `${P}-axis` }),
            tx(C.x0 + 12, 376, `${P}-m`, "Output"),
            tx(C.x1, C.yb + 30, `${P}-m`, "Agent rounds →", "end"),
            s("path", { d: `M${C.x0} ${C.ys} L${C.x1} ${C.ys}`, class: `${P}-set` }),
            tx(C.x1, C.ys - 12, `${P}-m ${P}-mb`, "Setpoint · intent", "end"),
            s("g", { class: `${P}-dimmable` },
              s("path", { d: curve(openF), class: `${P}-open`, "clip-path": `url(#${P}-co)` }),
              rv(0, 900, null, tx(C.x1, 362, `${P}-m ${P}-mo`, "Open loop · drifts", "end")),
              rv(1, 300, null,
                s("path", { d: `M${XE - 8} ${YE.toFixed(1)} L${XE} ${YE.toFixed(1)} L${XE} ${C.ys} L${XE - 8} ${C.ys}`, class: `${P}-brk` }),
                tx(XE + 12, (YE + C.ys) / 2 + 6, `${P}-m ${P}-mo`, "Error"))),
            rv(2, 0, null,
              s("path", { d: curve(closedF), class: `${P}-closed`, "clip-path": `url(#${P}-cc)` })),
            rv(2, 1300, null, tx(C.x1, C.ys + 36, `${P}-m ${P}-mg`, "Closed loop · converges", "end")));

          // ----- step 2 strip: inside the controller, PID weighted mostly P -----
          const SAYS = ["Proportional: fix in proportion to the error", "Integral: clear drift that lingers", "Derivative: damp the overshoot"];
          const bigBars = PID.map((_, i) => rect(132, 812 + i * 58, 0, 32, `${P}-bar`, 4));
          const strip = rv(2, 0, 2,
            tx(64, 784, `${P}-m2 ${P}-mb`, "Inside the controller: PID, mostly P"),
            tx(1856, 784, `${P}-eq`, "u = Kp·e + Ki·∫e dt + Kd·de/dt", "end"),
            PID.map(([l], i) => tx(64, 844 + i * 58, `${P}-letter`, l)),
            bigBars,
            SAYS.map((t, i) => tx(780, 840 + i * 58, `${P}-t2`, t)),
            tx(1856, 956, `${P}-m ${P}-mo`, "Too much gain thrashes · too little never arrives", "end"));

          // ----- step 3: the peak, an original line from this talk -----
          const quote = rv(3, 0, null,
            tx(52, 912, `${P}-qm`, "“"),
            s("text", { x: 140, y: 862, class: `${P}-q` }, "Reliability isn’t a property of the agent."),
            s("text", { x: 140, y: 942, class: `${P}-q` }, s("tspan", { class: `${P}-qe` }, "It’s a property of the loop you build.”")));

          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("defs", {},
              s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
                s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` })),
              s("marker", { id: `${P}-ah-err`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
                s("path", { d: "M0 0L10 5L0 10z", class: `${P}-errh` })),
              s("marker", { id: `${P}-ah-fb`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
                s("path", { d: "M0 0L10 5L0 10z", class: `${P}-fbh` })),
              s("clipPath", { id: `${P}-co` }, clipOpen),
              s("clipPath", { id: `${P}-cc` }, clipClosed)),
            openWire, closedLoop, intent, agent, output, pkt, chart, strip, quote);

          const root = frame(`u-process ${P}`, eyebrow("Feedback loops"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Open loop, agents drift."), h("span", { class: "u-em" }, "Close the loop and they converge.")),
            svg);
          const slideEl = root.firstChild;
          const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

          const OPEN_MS = 1400, CLOSED_MS = 1600, BAR_MS = 900, PKT_MS = 3200;
          const STEP_END = [OPEN_MS + 450, 750, Math.max(CLOSED_MS, 1300 + 450), 450];
          const ease = u => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3);
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            rvEls.forEach(g => {
              const k = +g.dataset.k, until = g.dataset.until === "" ? Infinity : +g.dataset.until;
              g.classList.toggle("on", step <= until && (k < step || (k === step && el >= +g.dataset.at)));
            });
            const since = k => (step > k ? Infinity : step < k ? -1 : el);
            const span = C.x1 - C.x0 + 20;
            clipOpen.setAttribute("width", (span * ease(since(0) / OPEN_MS)).toFixed(1));
            clipClosed.setAttribute("width", (span * Math.max(0, Math.min(1, since(2) / CLOSED_MS))).toFixed(1));
            const grow = ease(since(2) / BAR_MS);
            PID.forEach(([, w], i) => {
              bigBars[i].setAttribute("width", (w * grow).toFixed(1));
              miniBars[i].setAttribute("width", (miniW[i] * grow).toFixed(1));
            });
            slideEl.classList.toggle(`${P}-dim`, step >= 2);
            // the circulating signal: step 1 only, capped at the deck's loop count, hidden while inside a block
            const run = step === 1 && !settled && el < window.CracktroDeck.animationLoops() * PKT_MS;
            if (run) {
              const [x, y] = pointAt(el / PKT_MS);
              const inside = (y === Y && ((x > 430 && x < 690) || (x > 750 && x < 950))) || (y === YF && x > 540 && x < 880);
              pkt.setAttribute("cx", x.toFixed(1));
              pkt.setAttribute("cy", y.toFixed(1));
              pkt.setAttribute("class", `${P}-pkt ${inside ? "" : "on"} ${y === Y && x < 430 ? "o" : y === Y && x < 750 ? "k" : "g"}`);
            } else pkt.setAttribute("class", `${P}-pkt`);
          };
          const show = (k, still) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            slideEl.classList.toggle(`${P}-inst`, settled);
            draw();
            if (settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            "Illustrative. Open loop: intent goes straight to an agent, fire and forget, and nothing measures what comes out. On the chart of output over agent rounds, a dashed orange trace rises toward the blue dotted setpoint, overshoots it and keeps drifting away.",
            "Close the loop. A green sensor, CI, tests, reviewers and evals, measures the output and feeds it back. It is compared with the intent; the orange difference is the error, and a black controller turns that error into the next fix for the agent. A signal circulates the loop. On the chart an orange bracket marks the error between the drifting trace and the setpoint.",
            "Inside the controller: PID, mostly P. Three black bars: a long P bar, proportional, fix in proportion to the error; short I, integral, clear drift that lingers; shorter D, derivative, damp the overshoot. The formula reads u equals Kp e plus Ki integral of e plus Kd de by dt. Too much gain thrashes, too little never arrives. On the chart a solid green closed-loop trace overshoots once and settles on the setpoint; the open-loop trace fades.",
            "The peak, an original line from this talk: Reliability isn't a property of the agent. It's a property of the loop you build.",
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => {
              const via = how(k, n, o);
              show(k, via !== "next" || window.CracktroDeck.reducedMotion());
              if (via === "enter" && o.direction > 0 && !window.CracktroDeck.reducedMotion()) settled = false;
            },
            describe: k => SAY[k],
          });
          return {
            id: "feedback-loops",
            group: "review",
            notes:
              "What: Control-systems basics on one loop: intent is the setpoint, the agent is the plant, CI, tests, agent reviewers and evals are the sensor, and a controller turns the error (intent minus measured output) into the next fix. PID, mostly P: correct in proportion to the error; a little I clears lingering drift, a little D damps overshoot. Too much gain thrashes, too little never converges. Traces are illustrative, not measured.\nWhy: Agents left open loop drift; stability is something you engineer by closing the loop, not by writing a longer prompt.\nWhen: After ready for review's review loop; press once per stage, say the quote on the last step, then ask whether every PR still needs deep human review.",
            el: root,
            ...st,
            remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),
        // ---------- slide: trust-your-process ----------
        // Source: "The Factory Mindset.pptx" slide 9 (provocation, 1H REVIEW vs 30SEC SKIM, green close) and the gh-aw
        // cracktro #if-every-pr-needs-deep-human-review-you-dont-trust-your-process @030f5fb (an illustrative race).
        // Side-by-side race over the same hour of human attention. Steps: (0) the blue lane: you read every line of one
        // pull request for an hour and one merges; (1) the green lane earns its skim: named checks stack up (CI, tests,
        // two purple agent reviewers, safe outputs) and you still look at intent, summary and evidence; (2) the race: a
        // shared clock runs the hour, the blue lane lands 1, the green lane lands 120 (60 min / 30 s); (3) the close.
        // Equal-length bars are the same hour; one merge icon per pull request on the same grid. All illustrative.
        (() => {
          const P = "s-typ";
          const LAST = 3;
          const DEEP_MS = 4000, RACE_MS = 6000;
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
            .${P} .${P}-h .u-em { color: var(--u-green); }
            .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 40px; line-height: 1.3;
              color: var(--u-ink-2); white-space: nowrap; }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-t { font-size: 28px; }
            .${P} .${P}-t4 { font-size: 23px; }
            .${P} .${P}-m { font: 400 16px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-m2 { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
            .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); }
            .${P} .${P}-pt { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
            .${P}-pill { fill: var(--u-canvas); stroke: var(--u-c); stroke-width: 2; }
            .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
            .${P}-ring { fill: none; stroke: var(--u-c); stroke-width: 3; }
            .${P}-icb { fill: var(--u-blue-ink); } .${P}-icg { fill: var(--u-green-ink); }
            .${P}-icp { fill: var(--u-purple-ink); } .${P}-ick { fill: var(--u-ink); }
            .${P}-line { fill: var(--u-muted); transition: fill .2s; }
            .${P}-line.on { fill: var(--u-blue); }
            .${P}-sk { fill: var(--u-green); }
            .${P}-frame { fill: none; stroke: var(--u-muted); stroke-width: 2; }
            .${P}-fillb { fill: var(--u-blue); }
            .${P}-sl { fill: var(--u-green); opacity: 0; }
            .${P}-sl.on { opacity: 1; }
            .${P}-slot { fill: var(--u-muted); }
            .${P}-mrg { opacity: 0; transform-box: fill-box; transform-origin: center; }
            .${P}-mrg.on { opacity: 1; animation: ${P}-pop .3s cubic-bezier(.2,.9,.2,1) both; }
            .${P}-inst .${P}-mrg.on { animation: none; }
            .${P} .${P}-num { font: 400 120px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
            .${P} .${P}-nb { fill: var(--u-blue); } .${P} .${P}-ng { fill: var(--u-green); }
            .${P} .${P}-clk { font: 400 22px/1 var(--mono); letter-spacing: .04em; font-variant-numeric: tabular-nums; fill: var(--u-ink); }
            .${P} .${P}-q { font: 400 60px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
            .${P} .${P}-q .${P}-qe { fill: var(--u-green); }
            /* progressive reveal: a group shows from step data-k (after data-at ms) and, with data-until, hides after it */
            .${P}-rv { opacity: 0; transition: opacity .4s; }
            .${P}-rv.on { opacity: 1; }
            .${P}-inst, .${P}-inst * { transition: none !important; }
            @keyframes ${P}-pop { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: none; } }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const aw = window.CracktroDeck.aw;
          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
          const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
          const rv = (k, at, until, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at, "data-until": until ?? "" }, ...kids);
          const clipId = `${P}-clip`;
          const face = (cx, cy, hue) => s("g", { class: hue },
            s("circle", { cx, cy, r: 40, class: `${P}-ring` }),
            s("image", { href: aw.avatars.mona, x: cx - 36, y: cy - 36, width: 72, height: 72, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }));
          const pill = (x, hue, ink, text, w) => s("g", { class: hue },
            rect(x, 276, w, 48, `${P}-pill`, 24),
            s("circle", { cx: x + 28, cy: 300, r: 7, class: hue === "u-blue" ? `${P}-fillb` : `${P}-sk` }),
            tx(x + 48, 308, `${P}-pt ${ink}`, text));

          const L = 64, R = 1016, W = 840, BAR_Y = 628, BAR_H = 32;
          const N = 120, COLS = 20, GX = 266, GY = 740, GS = 28, GR = 24;
          const slotXY = (x0, i) => [x0 + GX + (i % COLS) * GS, GY + Math.floor(i / COLS) * GR];
          const grid = (x0, cls, count) => {
            const slots = [], marks = [];
            for (let i = 0; i < N; i++) {
              const [cx, cy] = slotXY(x0, i);
              slots.push(s("circle", { cx, cy, r: 3, class: `${P}-slot` }));
              if (i < count) marks.push(s("g", { class: `${P}-mrg` }, icon("merge", cx, cy, 20, cls)));
            }
            return { el: s("g", {}, slots, marks), marks };
          };

          // ----- blue lane: one pull request, read line by line for an hour -----
          const WIDTHS = [0.86, 0.62, 0.74, 0.48, 0.9, 0.56, 0.7, 0.8, 0.42];
          const lines = WIDTHS.map((w, i) => rect(96, 438 + i * 15, Math.round(380 * w), 7, `${P}-line`, 2));
          const leftFill = rect(L, BAR_Y, 0, BAR_H, `${P}-fillb`, 0);
          const leftGrid = grid(L, `${P}-icb`, 1);
          const leftNum = tx(L, 844, `${P}-num ${P}-nb`, "0");
          const left = s("g", {},
            pill(L, "u-blue", `${P}-mb`, "1h review", 222),
            s("g", { class: "u-blue" }, rect(L, 378, 440, 204, `${P}-card`)),
            icon("pr", 96, 408, 26, `${P}-icb`),
            tx(122, 417, `${P}-t`, "One pull request"),
            lines,
            face(588, 426, "u-blue"),
            tx(548, 512, `${P}-t`, "You read every line"),
            tx(548, 544, `${P}-m ${P}-mb`, "Deep review"),
            tx(548, 572, `${P}-m`, "The checks aren't trusted"),
            tx(L, 616, `${P}-m`, "Your attention"),
            rect(L, BAR_Y, W, BAR_H, `${P}-frame`, 0),
            leftFill,
            tx(L, 686, `${P}-m`, "0"),
            tx(L + W, 686, `${P}-m`, "60 min", "end"),
            tx(L, 712, `${P}-m`, "Merged this hour"),
            leftNum,
            leftGrid.el,
            rv(0, DEEP_MS, null, tx(L + W / 2, 686, `${P}-m ${P}-mb`, "1 × 60 min", "middle")));

          // ----- green lane: named checks earn the skim; you still look -----
          const CHECKS = [
            ["check", `${P}-ick`, "u-black", "CI build"],
            ["tasklist", `${P}-ick`, "u-black", "Tests"],
            ["copilot", `${P}-icp`, "u-purple", "Agent code review"],
            ["shieldCheck", `${P}-icp`, "u-purple", "Agent security review"],
            ["lock", `${P}-ick`, "u-black", "Safe outputs"],
          ];
          const CHECK_AT = 250, CHECK_GAP = 380, TICK = 240, SKIM_AT = CHECK_AT + CHECKS.length * CHECK_GAP;
          const checkRows = CHECKS.map(([ic, icCls, hue, name], i) => {
            const y = 378 + i * 42, at = CHECK_AT + i * CHECK_GAP;
            return rv(1, at, null,
              s("g", { class: hue }, rect(R, y, 380, 36, `${P}-card`, 8)),
              icon(ic, R + 24, y + 18, 20, icCls),
              tx(R + 46, y + 26, `${P}-t4`, name),
              rv(1, at + TICK, null, icon("check", R + 356, y + 18, 22, `${P}-icg`)));
          });
          const slivers = Array.from({ length: N }, (_, i) => rect(R + i * (W / N) + 0.5, BAR_Y, W / N - 1, BAR_H, `${P}-sl`, 0));
          const rightGrid = grid(R, `${P}-icg`, N);
          const rightNum = tx(R, 844, `${P}-num ${P}-ng`, "0");
          const right = s("g", {},
            pill(R, "u-green", `${P}-mg`, "30sec skim", 248),
            rv(1, 0, null,
              tx(R, 364, `${P}-m`, "Already checked"),
              checkRows,
              rv(1, SKIM_AT, null,
                s("g", { class: "u-green" }, rect(1440, 378, 220, 120, `${P}-card`)),
                icon("pr", 1466, 406, 22, `${P}-icg`),
                tx(1488, 414, `${P}-t4`, "Each PR"),
                ["Intent", "Summary", "Evidence"].map((t, i) => s("g", {},
                  rect(1462, 430 + i * 22, 8, 8, `${P}-sk`, 1),
                  tx(1480, 439 + i * 22, `${P}-m ${P}-mg`, t))),
                face(1752, 426, "u-green"),
                tx(1440, 544, `${P}-t`, "You still look"),
                tx(1440, 572, `${P}-m ${P}-mg`, "Earned by the checks"))),
            rv(2, 0, null,
              tx(R, 616, `${P}-m`, "Your attention"),
              rect(R, BAR_Y, W, BAR_H, `${P}-frame`, 0),
              slivers,
              tx(R, 686, `${P}-m`, "0"),
              tx(R + W, 686, `${P}-m`, "60 min", "end"),
              tx(R, 712, `${P}-m`, "Merged this hour"),
              rightNum,
              rightGrid.el),
            rv(2, RACE_MS, null,
              tx(R + W / 2, 686, `${P}-m ${P}-mg`, "60 min ÷ 30 s = 120 skims", "middle"),
              tx(R + W, 712, `${P}-m`, "Assumes small PRs, no context switches", "end")));

          // shared clock between the lanes
          const clock = tx(960, 660, `${P}-clk`, "0 min", "middle");
          const mid = s("g", {},
            tx(960, 308, `${P}-pt`, "vs", "middle"),
            rv(2, 0, null, icon("stopwatch", 960, 616, 26, `${P}-ick`), clock));

          // ----- step 3: the close, from the talk -----
          const close = rv(3, 0, null,
            s("text", { x: L, y: 938, class: `${P}-q` }, "Improve your process. ", s("tspan", { class: `${P}-qe` }, "Accelerate your factory.")));

          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("defs", {}, s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" }))),
            left, right, mid, close);

          const root = frame(`u-process ${P}`, eyebrow("Review and trust"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, "Add checks until ", h("span", { class: "u-em" }, "a 30-second skim is enough.")),
            h("p", { class: `${P}-lede` }, "If every PR needs deep human review, you don’t trust your process."),
            svg);
          const slideEl = root.firstChild;
          const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

          const STEP_END = [DEEP_MS + 400, SKIM_AT + 400, RACE_MS + 400, 400];
          const clamp = u => Math.max(0, Math.min(1, u));
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            rvEls.forEach(g => {
              const k = +g.dataset.k, until = g.dataset.until === "" ? Infinity : +g.dataset.until;
              g.classList.toggle("on", step <= until && (k < step || (k === step && el >= +g.dataset.at)));
            });
            // the blue lane runs at step 0 and replays beside the green lane in the race at step 2
            const lu = step === 0 ? clamp(el / DEEP_MS) : step === 2 ? clamp(el / RACE_MS) : 1;
            const ru = step < 2 ? 0 : step === 2 ? clamp(el / RACE_MS) : 1;
            leftFill.setAttribute("width", (W * lu).toFixed(1));
            const read = Math.round(lu * lines.length);
            lines.forEach((ln, i) => ln.classList.toggle("on", i < read));
            const lm = lu >= 1 ? 1 : 0;
            leftGrid.marks[0].classList.toggle("on", lm === 1);
            leftNum.textContent = String(lm);
            const rn = Math.floor(ru * N + 1e-9);
            slivers.forEach((sl, i) => sl.classList.toggle("on", i < rn));
            rightGrid.marks.forEach((m, i) => m.classList.toggle("on", i < rn));
            rightNum.textContent = String(rn);
            clock.textContent = `${Math.round(60 * (step === 1 || step === 3 ? 1 : step === 0 ? lu : ru))} min`;
          };
          // snap: paint without transitions so a fresh entry keeps no state from a previous visit
          const show = (k, still, snap) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            const inst = settled || !!snap;
            slideEl.classList.toggle(`${P}-inst`, inst);
            draw();
            if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            "Illustrative. The blue lane, one-hour review: you read every line of one pull request because the checks aren't trusted. Over a 60-minute bar of your attention the lines turn blue one by one, and at the end of the hour one pull request is merged.",
            "The green lane, thirty-second skim, earns its speed first. Named checks stack up and tick green: CI build, tests, an agent code review and an agent security review in purple, and safe outputs. You still look at each pull request: its intent, summary and evidence.",
            "The race over the same hour of attention. A shared clock runs from 0 to 60 minutes. The blue lane reads one pull request and merges 1. The green bar fills in 120 thirty-second slivers and 120 merge icons fill the grid: 60 minutes divided by 30 seconds is 120 skims, assuming small pull requests and no context switches.",
            "The close: Improve your process. Accelerate your factory.",
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
            describe: k => SAY[k],
          });
          return {
            id: "trust-your-process",
            group: "review",
            notes:
              "What: An illustrative race over the same hour of your attention. Blue: you read every line of one pull request, an hour of deep review, and one merges. Green: CI, tests, two agent reviewers and safe outputs already did the deep work, so a thirty-second look at intent, summary and evidence is enough, and the same hour lands 120 (60 min / 30 s). The numbers are arithmetic on the premise, not a measurement.\nWhy: If every PR needs deep human review, you don't trust your process, and more reviewers don't scale. The skim is earned by checks, not by carelessness: the human still looks.\nWhen: After feedback loops; open with the provocation, press once per lane, let the grid fill, then close: improve your process, accelerate your factory. Ask which check would let you skim your next PR.",
            el: root,
            ...st,
            remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),
        // ---------- band: scale (header generated from BANDS.scale) ----------
        // ---------- slide: merge-fast-unslop-daily ----------
        // Source: "The Factory Mindset.pptx" slide 10 ("Slop happens. Embrace Unsloppers.": FIND, FIX, MERGE, REPEAT) and
        // the gh-aw cracktro #merge-fast-unslop-daily @030f5fb (measured improver pull requests). Left: the speaker's daily
        // cycle, illustrative (agents purple, the human merge green, daily black). Right: its receipts on gh-aw in cycle
        // order, one node lit and one visual per step: (1) FIND + FIX: 427 merged cleanup PRs and what they actually found;
        // (2) MERGE: median Daily Improver PR vs median other PR, same 30 days, on one scale; (3) REPEAT: one merged on 25 of 30
        // days; (4) all four, the Peak: those PRs added 34,691 and removed 44,700 lines on one scale, net −10,009 against
        // gh-aw's 2.57M non-generated lines; release: lines, not a quality score. Per-workflow ranking: notes and Show evidence.
        // Data: cracktro/refresh/merge-fast-unslop-daily.md (snapshot 14 Nov 2026).
        (() => {
          const P = "s-mfu";
          const LAST = 4;
          // measured on gh-aw (snapshot 14 Nov 2026): merged PRs per improver, all time (26 Sep 2025 – 12 Nov 2026), by title prefix
          // (notes, reading and Show evidence only; the stage shows the total)
          const IMPROVERS = [
            ["jsweep", 144],
            ["dead-code-remover", 117],
            ["code-simplifier", 89],
            ["tidy", 66],
            ["daily-file-diet", 7],
            ["duplicate-code-detector", 4],
          ];
          // measured: improver PRs merged per UTC day, 15 Oct – 13 Nov 2026
          const DAY_UN = [1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 0, 1, 0, 3, 0, 1, 2, 1, 1, 1, 1, 0, 2, 2, 1, 1, 1, 1, 0];
          const ADDED = 34691, REMOVED = 44700;
          // measured: median lines changed (additions + deletions) per merged PR, 15 Oct – 13 Nov 2026
          const MED_UN = 85, N_UN = 32, MED_OTHER = 169, N_OTHER = 1249;
          // measured: non-generated text lines in gh-aw at c37e0fd, the last main commit before the snapshot
          const REPO_LINES = 2571364;
          const TOTAL = IMPROVERS.reduce((a, [, n]) => a + n, 0);
          const NET = REMOVED - ADDED;
          const NET_PCT = (100 * NET / REPO_LINES).toFixed(1);
          const REPO_M = (REPO_LINES / 1e6).toFixed(2);
          const DAYS_ON = DAY_UN.filter(Boolean).length;
          const fmt = n => n.toLocaleString("en-US");
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
            .${P} .${P}-h .u-em { color: var(--u-green); }
            .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 40px; line-height: 1.3;
              color: var(--u-ink-2); white-space: nowrap; }
            .${P}-ev { position: absolute; right: var(--u-mx); top: 292px; z-index: 5; }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-st { font: 400 28px/1 var(--mono); letter-spacing: .14em; }
            .${P} .${P}-t { font-size: 30px; }
            .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-m2 { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
            .${P} .${P}-mp { fill: var(--u-purple-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); } .${P} .${P}-mk { fill: var(--u-ink); }
            .${P} .${P}-n { font: 400 20px/1 var(--mono); font-variant-numeric: tabular-nums; fill: var(--u-ink); }
            .${P} .${P}-big { font: 400 60px/1 var(--display); letter-spacing: -0.035em; font-variant-numeric: tabular-nums; }
            .${P} .${P}-claim { font-size: 30px; fill: var(--u-ink); }
            .${P} .${P}-b2 { font: 400 40px/1 var(--display); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
            .${P} .${P}-peak { font: 400 52px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
            .${P} .${P}-pe { fill: var(--u-green); }
            .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P}-card { fill: var(--u-canvas); stroke: var(--u-c); stroke-width: 2; transition: stroke-width .3s, fill .3s; }
            .${P}-node { transition: opacity .3s; }
            .${P}-node.on .${P}-card { stroke-width: 5; }
            .${P}-node.dim { opacity: .35; }
            .${P}-ring { fill: none; stroke: var(--u-green); stroke-width: 3; }
            .${P}-icp { fill: var(--u-purple-ink); } .${P}-icg { fill: var(--u-green-ink); } .${P}-ick { fill: var(--u-ink); }
            .${P}-wire { stroke: var(--u-ink-3); stroke-width: 3; fill: none; }
            .${P}-head { fill: var(--u-ink-3); }
            .${P}-ub { fill: var(--u-green); } .${P}-ob { fill: var(--u-ink-3); }
            .${P} .${P}-found { font-size: 26px; fill: var(--u-ink-2); }
            .${P} .${P}-scale { font-size: 24px; fill: var(--u-ink-2); }
            .${P}-day { fill: var(--u-ink); opacity: 0; transform-box: fill-box; transform-origin: center; }
            .${P}-day.on { opacity: 1; animation: ${P}-pop .25s cubic-bezier(.2,.9,.2,1) both; }
            .${P}-off { fill: none; stroke: var(--u-muted); stroke-width: 2; }
            .${P}-add { fill: var(--u-ink-3); } .${P}-del { fill: var(--u-green); }
            .${P}-net { fill: none; stroke: var(--u-green-ink); stroke-width: 2; }
            /* progressive reveal: a group shows from step data-k, after data-at ms */
            .${P}-rv { opacity: 0; transition: opacity .4s; }
            .${P}-rv.on { opacity: 1; }
            .${P}-rv.on.${P}-quiet { opacity: .32; }
            .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
            @keyframes ${P}-pop { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: none; } }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const aw = window.CracktroDeck.aw;
          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
          const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
          const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
          const clipId = `${P}-clip`;

          // ----- left: the speaker's cycle (illustrative); clockwise FIND → FIX → MERGE → REPEAT → FIND -----
          const CW = 320, CH = 140;
          const NODES = [
            { id: "find", x: 64, y: 296, hue: "u-purple", ink: `${P}-mp`, stage: "FIND", what: "Duplicate code", who: "Agent", ic: "copilot", icCls: `${P}-icp` },
            { id: "fix", x: 544, y: 296, hue: "u-purple", ink: `${P}-mp`, stage: "FIX", what: "Refactor and test", who: "Agent", ic: "copilot", icCls: `${P}-icp` },
            { id: "merge", x: 544, y: 520, hue: "u-green", ink: `${P}-mg`, stage: "MERGE", what: "Small delightful PR", who: "Human", ic: "merge", icCls: `${P}-icg` },
            { id: "repeat", x: 64, y: 520, hue: "u-black", ink: `${P}-mk`, stage: "REPEAT", what: "Daily", who: "Scheduled", ic: "calendar", icCls: `${P}-ick` },
          ];
          const NODE_AT = 450;
          const nodeEls = NODES.map((n, i) => {
            const badge = n.who === "Human"
              ? s("g", {},
                s("circle", { cx: n.x + CW - 48, cy: n.y + 42, r: 25, class: `${P}-ring` }),
                s("image", { href: aw.avatars.mona, x: n.x + CW - 70, y: n.y + 20, width: 44, height: 44, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }))
              : icon(n.ic, n.x + CW - 48, n.y + 42, 40, n.icCls);
            return rv(0, i * NODE_AT,
              s("g", { class: `${P}-node ${n.hue}`, "data-n": n.id },
                rect(n.x, n.y, CW, CH, `${P}-card`),
                tx(n.x + 28, n.y + 54, `${P}-st ${n.ink}`, n.stage),
                tx(n.x + 28, n.y + 94, `${P}-t`, n.what),
                icon(n.ic === "merge" ? "person" : n.ic, n.x + 40, n.y + 117, 20, n.icCls),
                tx(n.x + 60, n.y + 124, `${P}-m ${n.ink}`, n.who),
                badge));
          });
          const nodeGroups = nodeEls.map(g => g.firstChild);
          const WIRES = [
            [394, 366, 534, 366],
            [704, 446, 704, 510],
            [534, 590, 394, 590],
            [224, 510, 224, 446],
          ];
          const wireEls = WIRES.map(([x1, y1, x2, y2], i) =>
            rv(0, i * NODE_AT + 300, s("line", { x1, y1, x2, y2, class: `${P}-wire`, "marker-end": `url(#${P}-ah)` })));
          const cycle = s("g", {}, nodeEls, wireEls);

          // ----- right: the receipts on gh-aw, in cycle order, one visual per step -----
          const X0 = 960;
          // FIND + FIX: the total, and what the Daily Improvers actually found (duplicate code is the talk's example, not the bulk)
          const step1 = rv(1, 0,
            s("text", { x: X0, y: 300, class: `${P}-m` }, s("tspan", { class: `${P}-mp` }, "FIND + FIX"), " · six workflows"),
            s("text", { x: X0, y: 380, class: `${P}-claim` }, s("tspan", { class: `${P}-big` }, String(TOTAL)), " cleanup PRs merged"),
            rv(1, 500,
              tx(X0, 430, `${P}-found`, "Mostly bloated JavaScript and dead Go code."),
              tx(X0, 466, `${P}-found`, `Duplicate code: ${IMPROVERS.find(([n]) => n === "duplicate-code-detector")[1]} of the ${TOTAL}.`)));

          // MERGE: median lines changed per merged PR, Daily Improver vs every other gh-aw PR, same 30 days, one scale
          const MB_NAME = 1176, MB_X = 1196, MB_MAX = 360, MB_SC = MB_MAX / MED_OTHER, MB_AT = 300, MB_GAP = 250, MB_DUR = 600;
          const mbars = [
            ["Daily Improver", MED_UN, N_UN, `${P}-ub`],
            ["other PRs", MED_OTHER, N_OTHER, `${P}-ob`],
          ].map(([name, v, n, cls], i) => {
            const y = 612 + i * 34;
            const bar = rect(MB_X, y, 0, 24, cls, 0);
            const num = tx(MB_X + 10, y + 19, `${P}-n`, `${v} lines · ${fmt(n)} PRs`);
            return { bar, num, w: v * MB_SC, at: MB_AT + i * MB_GAP, el: s("g", {}, tx(MB_NAME, y + 19, `${P}-m2`, name, "end"), bar, num) };
          });
          const step2 = rv(2, 0,
            s("text", { x: X0, y: 532, class: `${P}-m` }, s("tspan", { class: `${P}-mg` }, "MERGE"), " · median lines per PR · 15 Oct – 13 Nov 2026"),
            s("text", { x: X0, y: 588, class: `${P}-claim` }, s("tspan", { class: `${P}-b2` }, "Half the size"), " of a typical gh-aw PR"),
            mbars.map(b => b.el));

          const DAY_AT = 150, DAY_GAP = 45, DX = 28;
          const days = DAY_UN.map((v, i) => {
            const x = X0 + i * DX;
            return v
              ? s("rect", { x, y: 740, width: 22, height: 22, rx: 3, class: `${P}-day` })
              : rect(x + 1, 741, 20, 20, `${P}-off`, 3);
          });
          const dayOn = days.map((d, i) => (DAY_UN[i] ? [d, DAY_AT + i * DAY_GAP] : null)).filter(Boolean);
          const step3 = rv(3, 0,
            s("text", { x: X0, y: 724, class: `${P}-m` }, s("tspan", { class: `${P}-mk` }, "REPEAT"), " · same 30 days"),
            days,
            rv(3, DAY_AT + DAY_UN.length * DAY_GAP,
              s("text", { x: X0, y: 806, class: `${P}-claim` }, "Daily Improver PR merged on ", s("tspan", { class: `${P}-b2` }, `${DAYS_ON} of ${DAY_UN.length}`), " days")));

          // ----- the Peak, under the cycle: lines added vs removed on one scale -----
          const LX = 64, LNAME = 200, LBAR = 216, L_MAX = 480, L_SC = L_MAX / REMOVED, L_DUR = 900, NET_AT = 1100;
          const addBar = rect(LBAR, 724, 0, 24, `${P}-add`, 0);
          const delBar = rect(LBAR, 754, 0, 24, `${P}-del`, 0);
          const addEnd = LBAR + ADDED * L_SC, delEnd = LBAR + L_MAX;
          const step4 = rv(4, 0,
            s("text", { x: LX, y: 706, class: `${P}-m` }, s("tspan", { class: `${P}-mk` }, "ALL FOUR"), ` · lines, ${TOTAL} PRs`),
            tx(LNAME, 742, `${P}-m2`, "added", "end"),
            tx(LNAME, 772, `${P}-m2`, "removed", "end"),
            addBar, delBar,
            rv(4, L_DUR, tx(addEnd + 10, 743, `${P}-n`, `+${fmt(ADDED)}`), tx(delEnd + 10, 773, `${P}-n`, `−${fmt(REMOVED)}`)),
            rv(4, NET_AT,
              s("path", { d: `M${addEnd} 784V792H${delEnd}V784`, class: `${P}-net` }),
              tx((addEnd + delEnd) / 2, 816, `${P}-m ${P}-mg`, `net −${fmt(NET)}`, "middle")));
          const SCALE_AT = NET_AT + 500, PEAK_AT = SCALE_AT + 700, REL_AT = PEAK_AT + 900;
          // scale context: the net against the whole repository at the snapshot
          const scale = rv(4, SCALE_AT,
            tx(LX, 852, `${P}-scale`, `${NET_PCT}% of gh-aw's ${REPO_M}M non-generated lines: a trim, not a rewrite.`));
          const peak = rv(4, PEAK_AT,
            s("text", { x: 64, y: 922, class: `${P}-peak` }, "Daily Improvers deleted ", s("tspan", { class: `${P}-pe` }, "10,000 more lines"), " than they wrote, one small PR a day."));
          const release = rv(4, REL_AT,
            tx(1856, 852, `${P}-m2`, "Lines, not a quality score", "end"));
          const src = rv(1, 0,
            tx(64, 966, `${P}-src`, `Measured · gh-aw PRs by title prefix · since 26 Sep 2025 · repo at c37e0fd · snapshot 14 Nov 2026`));

          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("defs", {},
              s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" })),
              s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
                s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` }))),
            cycle, step1, step2, step3, step4, scale, peak, release, src);

          const evBtn = window.CracktroDeck.evidence({
            kind: "yaml",
            title: "Each improver titles its pull requests",
            file: ".github/workflows/jsweep.md",
            lines: [
              "safe-outputs:",
              "  steer: false",
              "  create-pull-request:",
              '    title-prefix: "[jsweep] "',
              '    branch-prefix: "signed/"',
              "    labels: [unbloat, automation]",
              "    draft: true",
            ],
            first: 52,
            mark: [55],
            note: "jsweep prefixes every pull request it opens with [jsweep]; the slide counts merged Daily Improver PRs by these title prefixes. All time to 12 Nov 2026: jsweep (bloated JavaScript) 144, dead-code-remover (unreachable Go) 117, code-simplifier 89, tidy (formatting) 66, daily-file-diet (oversized files) 7, duplicate-code-detector 4.",
            href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/.github/workflows/jsweep.md?plain=1#L52-L58",
          });
          const evSlot = h("div", { class: `${P}-ev ${P}-rv`, "data-k": 1, "data-at": 300 }, evBtn);

          const root = frame(`u-process ${P}`, eyebrow("Daily Improvers"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, "Slop happens. ", h("span", { class: "u-em" }, "Embrace Daily Improvers.")),
            h("p", { class: `${P}-lede` }, "Agents find and fix the slop fast merging leaves; a human merges each fix."),
            svg, evSlot);
          const slideEl = root.firstChild;
          const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

          const FOCUS = [[], ["find", "fix"], ["merge"], ["repeat"], ["find", "fix", "merge", "repeat"]];
          const STEP_END = [4 * NODE_AT + 400, 900, MB_AT + MB_GAP + MB_DUR + 200, DAY_AT + DAY_UN.length * DAY_GAP + 400, REL_AT + 400];
          const clamp = u => Math.max(0, Math.min(1, u));
          const ease = u => 1 - Math.pow(1 - u, 3);
          // growth of a bar that starts at `at` ms into step k: 0 before step k, 1 after it
          const grow = (k, at, dur, el) => (step > k ? 1 : step < k ? 0 : ease(clamp((el - at) / dur)));
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
            nodeGroups.forEach(g => {
              const f = FOCUS[step].includes(g.dataset.n);
              g.classList.toggle("on", f);
              g.classList.toggle("dim", step > 0 && !f);
            });
            mbars.forEach(b => {
              const w = b.w * grow(2, b.at, MB_DUR, el);
              b.bar.setAttribute("width", w.toFixed(1));
              b.num.setAttribute("x", (MB_X + w + 10).toFixed(1));
            });
            [step1, step2, step3].forEach(g => g.classList.toggle(`${P}-quiet`, step === LAST));
            dayOn.forEach(([d, at]) => d.classList.toggle("on", step > 3 || (step === 3 && el >= at)));
            const lu = grow(4, 0, L_DUR, el);
            addBar.setAttribute("width", (ADDED * L_SC * lu).toFixed(1));
            delBar.setAttribute("width", (L_MAX * lu).toFixed(1));
          };
          // snap: paint without transitions so a fresh entry keeps no state from a previous visit
          const show = (k, still, snap) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            const inst = settled || !!snap;
            slideEl.classList.toggle(`${P}-inst`, inst);
            draw();
            if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            "Illustrative cycle from the talk. Four cards appear clockwise with arrows between them: FIND, duplicate code, an agent (purple); FIX, refactor and test, an agent (purple); MERGE, a small delightful pull request, a human (green); REPEAT, daily (black), back to FIND. A pill in the middle reads Illustrative cycle.",
            `Measured on gh-aw: the FIND and FIX cards light up. Six Daily Improver workflows got ${TOTAL} cleanup pull requests merged, all time from 26 September 2025 to 12 November 2026, counted by title prefix. Then what they found: mostly bloated JavaScript and dead Go code; duplicate code, the card's example, in 4 of the ${TOTAL}.`,
            `The MERGE card lights up. Half the size of a typical gh-aw pull request: from 15 October to 13 November 2026 the median Daily Improver pull request changed ${MED_UN} lines (green bar, ${N_UN} pull requests) against ${MED_OTHER} lines for every other merged pull request (grey bar, ${fmt(N_OTHER)}), on one scale.`,
            `The REPEAT card lights up. A strip of the same 30 days fills one square per day with a Daily Improver pull request merged: ${DAYS_ON} of ${DAY_UN.length} days.`,
            `All four cards light up. Under the cycle, on one scale, the ${TOTAL} pull requests added ${fmt(ADDED)} lines (grey bar) and removed ${fmt(REMOVED)} lines (green bar); a bracket marks the difference, net minus ${fmt(NET)}. The right column fades back. Then the scale: ${NET_PCT}% of gh-aw's ${REPO_M} million non-generated lines, a trim, not a rewrite. Peak: Daily Improvers deleted 10,000 more lines than they wrote, one small PR a day. Then: Lines, not a quality score. Snapshot 14 November 2026.`,
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
            describe: k => SAY[k],
          });
          return {
            id: "merge-fast-unslop-daily",
            group: "scale",
            notes:
              `What: The speaker's cycle, illustrative: agents FIND duplicate code and FIX it with a refactor and tests, a human MERGEs a small delightful pull request, REPEAT daily. Then its receipts, measured on gh-aw (snapshot 14 Nov 2026, merged PRs counted by Daily Improver title prefix): ${TOTAL} cleanup PRs merged all time (26 Sep 2025 – 12 Nov 2026; jsweep 144, dead-code-remover 117, code-simplifier 89, tidy 66, daily-file-diet 7, duplicate-code-detector 4), so mostly bloated JS and dead Go code, little duplication. Over 15 Oct – 13 Nov 2026 the median Daily Improver PR changed ${MED_UN} lines vs ${MED_OTHER} for other PRs (all-time Daily Improver mean 186, median 66), and one merged on ${DAYS_ON} of ${DAY_UN.length} days. All time they added ${fmt(ADDED)} lines and removed ${fmt(REMOVED)}: net −${fmt(NET)}, ${NET_PCT}% of gh-aw's ${fmt(REPO_LINES)} non-generated lines at c37e0fd.\nWhy: Merging fast lets some slop through; a daily cleanup loop pays it down in PRs half the usual size instead of slowing every merge. It is a steady trim, not a rewrite; fewer lines is what we measured, not a quality score or a causal effect on defects.\nWhen: After the 30-second skim; run the cycle once, light each card with its receipt in cycle order, land the −10,000 with its 0.4% scale, then ask: if one workflow can clean the factory, can a workflow build the next factory?`,
            el: root,
            ...st,
            remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),
        // ---------- slide: factory-of-factories ----------
        // Source: "The Factory Mindset.pptx" slide 11 ("Factory of Factories": "/agentic-workflows make me a factory for …")
        // and the gh-aw cracktro #workflows-process-factory @030f5fb (one repository's factory buds into 128 mutated copies;
        // a person still merges in each). Illustrative throughout. Steps: (0) the speaker's prompt types itself; (1) it
        // produces one repository's factory: daily improvers and intent → Copilot → pull request → agent reviewers → a
        // person merges, with a fix loop; (2) the factory folds into the first cell of a 16×8 grid and buds, faster and
        // faster, into 128 copies, one per combination of five genes, so no two are alike; (3) one copy up close: its
        // mutations listed, a person still merges. Every step is plain SVG/DOM with a static final frame (still()).
        (() => {
          const P = "s-fof";
          const LAST = 4;
          const aw = window.CracktroDeck.aw;
          const CSS = `
            .${P} .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; font-size: 72px; text-wrap: nowrap; }
            .${P} .${P}-h .u-em { color: var(--u-green); }
            .${P}-prompt { position: absolute; left: var(--u-mx); top: 470px; margin: 0; white-space: nowrap;
              font: 400 64px/1.2 var(--mono); letter-spacing: 0; color: var(--u-ink);
              transition: top .6s cubic-bezier(.2,.9,.2,1), font-size .6s cubic-bezier(.2,.9,.2,1); }
            .${P}-prompt.sm { top: 232px; font-size: 32px; }
            .${P}-cmd { color: var(--u-green-ink); }
            .${P}-task { color: var(--u-blue-ink); }
            .${P}-caret { display: inline-block; width: .55em; height: 1em; margin-left: .08em; vertical-align: -.12em;
              background: var(--u-ink); }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-lb { font: 400 22px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-2); }
            .${P} .${P}-zoom .${P}-lb { font-size: 18px; }
            .${P} .${P}-lp { fill: var(--u-purple-ink); } .${P} .${P}-lg { fill: var(--u-green-ink); } .${P} .${P}-lbl { fill: var(--u-blue-ink); }
            .${P} .${P}-m { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-mut { font: 400 19px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-purple-ink); }
            .${P} .${P}-cnt { font: 400 24px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-ink); }
            .${P} .${P}-peak { font: 400 48px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
            .${P} .${P}-pe { fill: var(--u-green); }
            .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P}-disc { fill: var(--u-canvas); stroke-width: 3; }
            .${P}-dp { stroke: var(--u-purple); } .${P}-db { stroke: var(--u-blue); } .${P}-dk { stroke: var(--u-ink); }
            .${P}-icp { fill: var(--u-purple-ink); } .${P}-icb { fill: var(--u-blue-ink); } .${P}-ick { fill: var(--u-ink); }
            .${P}-ring { fill: none; stroke: var(--u-green); stroke-width: 4; }
            .${P}-wire { stroke: var(--u-ink-3); stroke-width: 2.5; fill: none; }
            .${P}-loop { stroke: var(--u-purple); stroke-width: 2.5; fill: none; stroke-dasharray: 8 6; }
            .${P}-head { fill: var(--u-ink-3); } .${P}-headp { fill: var(--u-purple); }
            /* minis: one dot per role, no labels */
            .${P}-w { stroke: var(--u-ink-3); stroke-width: 1; fill: none; }
            .${P}-wl { stroke: var(--u-purple); stroke-width: 1; fill: none; stroke-dasharray: 2 1.5; }
            .${P}-nb { fill: var(--u-blue); } .${P}-np { fill: var(--u-purple); } .${P}-nk { fill: var(--u-ink-3); }
            .${P}-nh { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 1.2; }
            .${P}-ng { fill: var(--u-green); }
            .${P}-cell { transition: opacity .4s; }
            .${P}-grid.dim .${P}-cell:not(.${P}-sel) { opacity: .4; }
            .${P}-grid.lit .${P}-cell > :not(.${P}-ng) { opacity: .2; transition: opacity .5s; }
            .${P}-grid.lit .${P}-ng { r: 5.5px; transition: r .5s; }
            .${P} .${P}-mk { fill: var(--u-ink-2); }
            .${P}-ghost { opacity: .3; }
            .${P}-hi { fill: none; stroke: var(--u-ink); stroke-width: 2.5; }
            .${P}-zl { stroke: var(--u-ink-3); stroke-width: 1.5; fill: none; }
            .${P}-panel { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
            .${P}-big { transition: transform .9s cubic-bezier(.6,0,.3,1), opacity .3s .7s; transform-origin: 0 0; }
            .${P}-big.fold { opacity: 0; }
            /* progressive reveal: a group shows from step data-k, after data-at ms */
            .${P}-rv { opacity: 0; transition: opacity .35s; }
            .${P}-rv.on { opacity: 1; }
            .${P}-inst, .${P}-inst * { transition: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          // ----- genomes: five genes, 4 × 4 × 2 × 2 × 2 = 128 combinations, one per copy, so no two copies are alike -----
          // rev: agent reviewers (1–4); imp: daily improvers (0–3); loop: fix loop back to the coder; tri: triage agent; eng: coder engine
          // columns: reviewers (blocks of four) × improvers 0–3; rows: engine (blocks of four) × triage × fix loop
          const ENGS = ["copilot", "claude"];
          const COLS = 16, ROWS = 8;
          const GENES = [];
          for (let row = 0; row < ROWS; row++)
            for (let col = 0; col < COLS; col++)
              GENES.push({ rev: 1 + (col >> 2), imp: col & 3, eng: ENGS[row >> 2], tri: !!(row & 2), loop: !!(row & 1) });
          const same = (a, b) => a.rev === b.rev && a.imp === b.imp && a.loop === b.loop && a.tri === b.tri && a.eng === b.eng;
          const PARENT = { rev: 2, imp: 2, loop: true, tri: false, eng: "copilot" };
          const PICK = { rev: 3, imp: 0, loop: false, tri: true, eng: "claude" };
          const PAR = GENES.findIndex(g => same(g, PARENT)), SEL = GENES.findIndex(g => same(g, PICK));

          // ----- one factory's layout, in units (about 1000 × 520) -----
          const R = 36;
          const ENG = { copilot: "Copilot", claude: "Claude" };
          const layout = g => {
            const n = [];
            const mainY = 300;
            for (let i = 0; i < g.imp; i++) n.push({ id: `i${i}`, kind: "agent", ic: "calendar", x: 110 + (i - (g.imp - 1) / 2) * 104, y: 90 });
            n.push({ id: "issue", kind: "intent", ic: "issue", x: 110, y: mainY, lb: "intent", lc: "lbl", pos: "below" });
            if (g.tri) n.push({ id: "tri", kind: "agent", ic: "tag", x: 270, y: mainY, lb: "triage agent", lc: "lp", pos: "high" });
            n.push({ id: "code", kind: "agent", ic: g.eng, x: 430, y: mainY, lb: `${ENG[g.eng]} codes`, lc: "lp", pos: "above", hollow: g.eng !== "copilot" });
            n.push({ id: "pr", kind: "work", ic: "pr", x: 590, y: mainY, lb: "pull request", pos: "below" });
            for (let j = 0; j < g.rev; j++) n.push({ id: `r${j}`, kind: "agent", ic: "shieldCheck", x: 750, y: mainY + (j - (g.rev - 1) / 2) * 95 });
            n.push({ id: "merge", kind: "person", x: 950, y: mainY, lb: "person merges", lc: "lg", pos: "below" });
            const by = Object.fromEntries(n.map(o => [o.id, o]));
            const e = [];
            for (let i = 0; i < g.imp; i++) e.push([`i${i}`, "issue"]);
            if (g.tri) e.push(["issue", "tri"], ["tri", "code"]); else e.push(["issue", "code"]);
            e.push(["code", "pr"]);
            for (let j = 0; j < g.rev; j++) e.push(["pr", `r${j}`], [`r${j}`, "merge"]);
            return { n, by, e, loop: g.loop ? [`r${g.rev - 1}`, "code"] : null };
          };
          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const clipId = `${P}-clip`;
          // a full-size render (step 1, close-up): discs with icons, labelled; returns its parts with reveal order
          const render = (g, ox, oy, sc, mark, lbl = {}) => {
            const L = layout(g);
            const X = x => ox + x * sc, Y = y => oy + y * sc, r = R * Math.max(sc, 0.8);
            const parts = [];
            const wire = ([a, b], i) => {
              const A = L.by[a], B = L.by[b];
              const ax = X(A.x), ay = Y(A.y), bx = X(B.x), by = Y(B.y);
              const d = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / d, uy = (by - ay) / d;
              const ra = A.kind === "person" ? r + 6 : r + 4, rb = B.kind === "person" ? r + 8 : r + 6;
              return { order: Math.max(L.n.indexOf(A), L.n.indexOf(B)) + 0.5, el: s("line", { "data-part": `w:${a}-${b}`,
                x1: (ax + ux * ra).toFixed(1), y1: (ay + uy * ra).toFixed(1), x2: (bx - ux * rb).toFixed(1), y2: (by - uy * rb).toFixed(1),
                class: `${P}-wire`, "marker-end": `url(#${mark})` }) };
            };
            L.e.forEach((w, i) => parts.push(wire(w, i)));
            L.n.forEach((o, i) => {
              const cx = X(o.x), cy = Y(o.y);
              const kids = [];
              if (o.kind === "person") {
                kids.push(s("circle", { cx, cy, r: r + 2, class: `${P}-ring` }),
                  s("image", { href: aw.avatars.mona, x: cx - r + 3, y: cy - r + 3, width: 2 * r - 6, height: 2 * r - 6, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }));
              } else {
                const hue = o.kind === "agent" ? "p" : o.kind === "intent" ? "b" : "k";
                kids.push(s("circle", { cx, cy, r, class: `${P}-disc ${P}-d${hue}`, "stroke-dasharray": o.hollow ? "6 4" : null }),
                  s("g", { class: `${P}-ic${hue}` }, aw.icon(o.ic, cx, cy, r * 1.05, null)));
              }
              if (o.lb) {
                const ly = o.pos === "above" ? cy - r - 16 : o.pos === "high" ? cy - r - 46 : cy + r + (o.kind === "person" ? 36 : 32);
                kids.push(tx(cx, ly, `${P}-lb ${o.lc ? `${P}-${o.lc}` : ""}`, lbl[o.id] || o.lb, "middle"));
              }
              parts.push({ order: i, el: s("g", { "data-part": `n:${o.id}` }, kids) });
            });
            const imps = L.n.filter(o => /^i\d/.test(o.id));
            if (imps.length) {
              const last = imps[imps.length - 1];
              parts.push({ order: L.n.indexOf(last) + 0.2, el: s("g", { "data-part": "lbl:imp" }, tx(X(last.x) + r + 16, Y(last.y) + 8, `${P}-lb ${P}-lp`, "daily improvers")) });
            }
            const revs = L.n.filter(o => /^r\d/.test(o.id));
            parts.push({ order: L.n.indexOf(revs[revs.length - 1]) + 0.2,
              el: tx(X(revs[0].x), Y(revs[0].y) - r - 16, `${P}-lb ${P}-lp`, lbl.rev || (revs.length > 1 ? "agent reviewers" : "agent reviewer"), "middle") });
            if (L.loop) {
              const A = L.by[L.loop[0]], B = L.by[L.loop[1]];
              const ax = X(A.x), ay = Y(A.y) + r + 4, bx = X(B.x), by = Y(B.y) + r + 6, low = Y(540);
              parts.push({ order: L.n.length,
                el: s("g", { "data-part": "loop" },
                  s("path", { d: `M${ax.toFixed(1)} ${ay.toFixed(1)}C${ax.toFixed(1)} ${low.toFixed(1)} ${bx.toFixed(1)} ${low.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`,
                    class: `${P}-loop`, "marker-end": `url(#${mark}p)` }),
                  tx((ax + bx) / 2, low + 6, `${P}-lb ${P}-lp`, "fix loop", "middle")) });
            }
            return parts.sort((a, b) => a.order - b.order).map(p => p.el);
          };
          // a mini (one grid cell): dots and hairlines in the same layout
          const mini = (g, ox, oy, sc) => {
            const L = layout(g);
            const X = x => (ox + x * sc).toFixed(1), Y = y => (oy + y * sc).toFixed(1);
            const kids = L.e.map(([a, b]) => s("line", { x1: X(L.by[a].x), y1: Y(L.by[a].y), x2: X(L.by[b].x), y2: Y(L.by[b].y), class: `${P}-w` }));
            if (L.loop) {
              const A = L.by[L.loop[0]], B = L.by[L.loop[1]];
              kids.push(s("path", { d: `M${X(A.x)} ${Y(A.y)}C${X(A.x)} ${Y(520)} ${X(B.x)} ${Y(520)} ${X(B.x)} ${Y(B.y)}`, class: `${P}-wl` }));
            }
            L.n.forEach(o => {
              const cls = o.kind === "person" ? "ng" : o.kind === "intent" ? "nb" : o.kind === "work" ? "nk" : o.hollow ? "nh" : "np";
              kids.push(s("circle", { cx: X(o.x), cy: Y(o.y), r: o.kind === "person" ? 4 : 2.8, class: `${P}-${cls}` }));
            });
            return kids;
          };
          const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": Math.round(at) }, ...kids);

          // ----- step 1: the prompt's factory, full size -----
          const BIG = { ox: 460, oy: 300, sc: 1 };
          const NODE_AT = 400, NODE_GAP = 150;
          const bigParts = render(PARENT, BIG.ox, BIG.oy, BIG.sc, `${P}-ah`);
          const bigG = s("g", { class: `${P}-big` }, bigParts.map((el, i) => rv(1, NODE_AT + i * NODE_GAP, el)));
          const BIG_END = NODE_AT + bigParts.length * NODE_GAP + 400;

          // ----- step 2: 128 copies in a 16 × 8 grid; they bud from the first cell, faster and faster -----
          const GX = 104, GY = 372, PW = 58, PH = 52, GAP = 14, MSC = 0.05;
          const cellXY = i => { const c = i % COLS, r = Math.floor(i / COLS); return [GX + c * PW + (c >> 2) * GAP, GY + r * PH + (r >> 2) * GAP]; };
          const FOLD = 900, BUD = 2600;
          const order = GENES.map((_, i) => i).sort((a, b) => {
            const [ax, ay] = cellXY(a), [bx, by] = cellXY(b);
            const [px, py] = cellXY(PAR);
            return Math.hypot(ax - px, (ay - py) * 1.6) - Math.hypot(bx - px, (by - py) * 1.6) || a - b;
          });
          const budAt = new Array(GENES.length);
          order.forEach((c, k) => { budAt[c] = FOLD + BUD * Math.sqrt(k / (GENES.length - 1)); });
          const cells = GENES.map((g, i) => {
            const [x, y] = cellXY(i);
            const el = s("g", { class: `${P}-cell${i === SEL ? ` ${P}-sel` : ""}` }, mini(g, x + 3, y + 14 - 40 * MSC, MSC));
            return rv(2, budAt[i], el);
          });
          const grid = s("g", { class: `${P}-grid` }, cells);
          // the big factory folds onto the first cell
          const k0 = MSC / BIG.sc, [c0x, c0y] = cellXY(PAR);
          const foldT = `translate(${(c0x + 3 - BIG.ox * k0).toFixed(2)}px, ${(c0y + 14 - 40 * MSC - BIG.oy * k0).toFixed(2)}px) scale(${k0.toFixed(4)})`;
          const COUNT_AT = FOLD + BUD + 300;
          const counts = rv(2, COUNT_AT,
            s("text", { x: 64, y: 852, class: `${P}-cnt` }, "Across: reviewers, improvers · Down: engine, triage, fix loop"));
          const BLK = 4 * PW + GAP;
          const gridHead = rv(2, FOLD,
            tx(64, 318, `${P}-m`, "One factory per repo · 128 repos, no two alike"),
            ...[1, 2, 3, 4].map(n => tx(GX + (n - 1) * BLK + 2 * PW, 356, `${P}-m ${P}-mk`, n > 1 ? `${n} reviewers` : "1 reviewer", "middle")),
            ...ENGS.map((e, k) => { const x = GX - 16, y = GY + k * (4 * PH + GAP) + 2 * PH;
              return s("text", { x, y, transform: `rotate(-90 ${x} ${y})`, "text-anchor": "middle", class: `${P}-m ${P}-lp` }, ENG[e]); }));

          // ----- step 3: one copy up close -----
          const PX = 1100, PY = 368, PWD = 756, PHT = 440;
          const [sx, sy] = cellXY(SEL);
          const ZSC = 0.66, ZOX = PX + 16, ZOY = PY + 70 - 40 * ZSC;
          const zoomParts = render(PICK, ZOX, ZOY, ZSC, `${P}-ah`, { tri: "+ triage agent", rev: "agent reviewers +1" });
          // what the copy lost against the prompt's factory, drawn faded in place
          const ghostParts = render({ ...PICK, imp: PARENT.imp, loop: true }, ZOX, ZOY, ZSC, `${P}-ahp`)
            .filter(el => /^(n:i\d|w:i\d|lbl:imp|loop)/.test(el.getAttribute("data-part") || ""));
          const ZOOM_AT = 350;
          const callout = rv(3, 0,
            s("rect", { x: sx - 1, y: sy - 1, width: PW, height: PH, rx: 6, class: `${P}-hi` }),
            s("line", { x1: sx + PW - 1, y1: sy - 1, x2: PX, y2: PY, class: `${P}-zl` }),
            s("line", { x1: sx + PW - 1, y1: sy + PH - 1, x2: PX, y2: PY + PHT, class: `${P}-zl` }));
          const panel = rv(3, 150,
            s("rect", { x: PX, y: PY, width: PWD, height: PHT, rx: 12, class: `${P}-panel` }),
            tx(PX + 28, PY + 40, `${P}-m`, `Repo ${SEL + 1}, up close`));
          const zoom = s("g", { class: `${P}-zoom` }, zoomParts.map((el, i) => rv(3, ZOOM_AT + i * 70, el)));
          const MUT_AT = ZOOM_AT + zoomParts.length * 70 + 200;
          const ghosts = s("g", { class: `${P}-zoom ${P}-ghost` }, rv(3, MUT_AT, ...ghostParts));
          const key = rv(3, MUT_AT, tx(PX + PWD - 28, PY + 40, `${P}-m`, "faded: dropped · +: added", "end"));
          const RULE_AT = 500;
          const rule = rv(4, RULE_AT,
            s("text", { x: PX, y: 884, class: `${P}-peak` }, "The merge ", s("tspan", { class: `${P}-pe` }, "never mutates.")));
          const src = tx(64, 944, `${P}-src`, "Not a fleet measurement · 128 gene mixes of one prompt's factory · after the gh-aw cracktro #workflows-process-factory");

          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("defs", {},
              s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" })),
              s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
                s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` })),
              s("marker", { id: `${P}-ahp`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
                s("path", { d: "M0 0L10 5L0 10z", class: `${P}-headp` }))),
            gridHead, grid, counts, bigG, callout, panel, ghosts, zoom, key, rule, src);

          // ----- the prompt (the speaker's slide): types itself, then shrinks to a command bar -----
          const CMD = "/agentic-workflows", REST = " make me a factory for ", ELL = "…", TASK = "this repo";
          const cmdEl = h("span", { class: `${P}-cmd` }, "");
          const restEl = h("span", {}, "");
          const taskEl = h("span", { class: `${P}-task` }, "");
          const caret = h("span", { class: `${P}-caret`, "aria-hidden": "true" });
          const prompt = h("p", { class: `${P}-prompt` }, cmdEl, restEl, taskEl, caret);
          const TYPE_AT = 250, TYPE_MS = 42, TASK_AT = 650, TASK_MS = 60;
          const FULL = CMD + REST;

          const root = frame(`u-process ${P}`, eyebrow("Factory of factories"),
            h("h2", { class: `u-h ${P}-h` }, "Every repo's factory differs. ", h("span", { class: "u-em" }, "A person still merges.")),
            prompt, svg);
          const slideEl = root.firstChild;
          const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

          const STEP_END = [TYPE_AT + (FULL.length + 1) * TYPE_MS + 300, Math.max(BIG_END, TASK_AT + TASK.length * TASK_MS), COUNT_AT + 400, MUT_AT + 500, RULE_AT + 500];
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
            // prompt text
            const typed = step > 0 ? FULL.length + 1 : Math.max(0, Math.floor((el - TYPE_AT) / TYPE_MS));
            cmdEl.textContent = CMD.slice(0, Math.min(typed, CMD.length));
            restEl.textContent = typed > CMD.length ? REST.slice(0, typed - CMD.length) : "";
            const tn = step > 1 ? TASK.length : step === 1 ? Math.max(0, Math.min(TASK.length, Math.floor((el - TASK_AT) / TASK_MS))) : 0;
            taskEl.textContent = step === 0 ? (typed > FULL.length ? ELL : "") : TASK.slice(0, tn) || ELL;
            prompt.classList.toggle("sm", step > 0);
            caret.style.display = step >= 2 ? "none" : "";
            // the big factory folds onto the first grid cell
            const fold = step >= 2;
            bigG.style.transform = fold ? foldT : "";
            bigG.classList.toggle("fold", fold);
            grid.classList.toggle("dim", step === 3);
            grid.classList.toggle("lit", step >= 4);
          };
          const show = (k, still, snap) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            const inst = settled || !!snap;
            slideEl.classList.toggle(`${P}-inst`, inst);
            draw();
            if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            "Illustrative. A command types itself across the middle of the slide: /agentic-workflows (green) make me a factory for … (black). The title reads: Every repo's factory differs. A person still merges.",
            "The prompt shrinks to a command bar and completes: make me a factory for this repo. It produces one repository's factory, left to right: two daily improvers (agents, purple) file intent as an issue (blue); Copilot codes it (purple); a pull request; two agent reviewers (purple); a person merges (green ring). A dashed purple fix loop runs from the reviewers back to Copilot.",
            `The factory folds into its cell of a 16 by 8 grid and buds, faster and faster, into 128 small copies, one per mix of five genes, so no two are alike. Columns: blocks of 1, 2, 3 and 4 agent reviewers, with 0 to 3 daily improvers inside each block. Rows: Copilot codes in the top four, Claude in the bottom four, with or without a triage agent and a fix loop. Every copy ends in a green dot where a person merges. Below, a gene key: across, reviewers, improvers; down, engine, triage, fix loop.`,
            `The grid dims and repo ${SEL + 1}'s factory is magnified in a panel on the right: intent, a triage agent marked as added, Claude codes, a pull request, three agent reviewers marked plus one, a person merges. Faded in place are what it dropped from the prompt's factory: the two daily improvers and the fix loop.`,
            "Everything in the grid fades except the 128 green merge dots, which grow. Under the close-up: The merge never mutates.",
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
            describe: k => SAY[k],
          });
          return {
            id: "factory-of-factories",
            group: "scale",
            notes:
              `What: The speaker's prompt, "/agentic-workflows make me a factory for …", builds one repository's factory (improvers and intent → Copilot → pull request → agent reviewers → a person merges, with a fix loop). It then buds into 128 copies in a 16×8 grid sorted by gene (reviewers and improvers across, engine, triage and fix loop down), so no two are alike; one copy up close shows what it added and, faded, what it dropped; finally every merge dot lights. Illustrative: the copies are gene mixes, not measured repositories.\nWhy: Once building a factory is itself a prompt, factories multiply and adapt to each repository; the human merge is the design rule that never mutates.\nWhen: Say the prompt aloud as it types, let one factory assemble, let it bud, land the close-up, then light the merges and hand off to running many factories together.`,
            el: root,
            ...st,
            remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),
        // ---------- slide: enterprise-campaigns ----------
        // Source: "The Factory Mindset.pptx" slide 12 ("Scaling up to the Enterprise problems": CAO → centralized campaigns →
        // repo factories A, B, C → compliance, security, quality) and the gh-aw cracktro #centralized-campaigns and
        // #dispatcher-and-worker @030f5fb (gh cao, a GitHub Next research prototype). Illustrative, simulated rollout.
        // Steps: (0) one control repo holds three campaigns; twelve repo factories, one not enrolled; (1) review: the
        // Security campaign's dispatcher sends one worker to one repo; (2) limited live: three more; (3) scheduled live:
        // every enrolled repo turns green, the unenrolled one never connects; (4) Peak: Compliance and Quality roll out
        // the same way, 33 slots green: change a campaign once, eleven factories follow. Static final frame via still().
        (() => {
          const P = "s-ent";
          const LAST = 4;
          const aw = window.CracktroDeck.aw;
          const CSS = `
            .${P} .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; font-size: 64px; text-wrap: nowrap; }
            .${P} .${P}-h .u-em { color: var(--u-green); }
            .${P}-lede { position: absolute; left: var(--u-mx); top: 196px; margin: 0; font-size: 36px; line-height: 1.3;
              color: var(--u-ink-2); white-space: nowrap; }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
            .${P} .${P}-ms { font: 400 15px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-mp { fill: var(--u-purple-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); }
            .${P} .${P}-t30 { font-size: 30px; } .${P} .${P}-t26 { font-size: 26px; } .${P} .${P}-t24 { font-size: 24px; }
            .${P} .${P}-peak { font: 400 48px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
            .${P} .${P}-pe { fill: var(--u-green); }
            .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P}-ctrl { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
            .${P}-row { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; transition: stroke-width .3s; }
            .${P}-camp.act .${P}-row { stroke-width: 4; }
            .${P}-icp { fill: var(--u-purple-ink); } .${P}-ick { fill: var(--u-ink); } .${P}-icm { fill: var(--u-ink-3); }
            .${P}-pill rect { fill: none; stroke: var(--u-purple); stroke-width: 2; }
            .${P}-pill text { font: 400 14px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-purple-ink); }
            .${P}-pill.live rect { fill: var(--u-green); stroke: var(--u-green); }
            .${P}-pill.live text { fill: var(--u-canvas); }
            .${P}-pill.off { display: none; }
            .${P}-chip { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; stroke-dasharray: 6 5; }
            .${P}-disp { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 3; }
            .${P}-wire { stroke: var(--u-ink-3); stroke-width: 2.5; fill: none; }
            .${P}-wp { stroke: var(--u-purple); stroke-width: 2.5; fill: none; }
            .${P}-head { fill: var(--u-ink-3); } .${P}-headp { fill: var(--u-purple); }
            .${P}-card { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
            .${P}-card.out { stroke: var(--u-muted); stroke-dasharray: 8 6; }
            .${P} .${P}-out { fill: var(--u-ink-3); }
            .${P}-slot rect { fill: var(--u-canvas); stroke: var(--u-muted); stroke-width: 2; transition: fill .3s, stroke .3s; }
            .${P}-slot g { fill: var(--u-ink-3); transition: fill .3s; }
            .${P}-slot.work rect { stroke: var(--u-purple); stroke-width: 3; }
            .${P}-slot.work g { fill: var(--u-purple-ink); }
            .${P}-slot.done rect { fill: var(--u-green); stroke: var(--u-green); }
            .${P}-slot.done g { fill: var(--u-canvas); }
            .${P}-dot { fill: var(--u-purple); }
            .${P}-hide { display: none; }
            /* progressive reveal: a group shows from step data-k, after data-at ms */
            .${P}-rv { opacity: 0; transition: opacity .35s; }
            .${P}-rv.on { opacity: 1; }
            .${P}-inst, .${P}-inst * { transition: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
          const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": Math.round(at) }, ...kids);
          const STAGES = ["review", "limited live", "scheduled live"];

          // ----- left: the control repo and its campaigns -----
          const CTRL = { x: 64, y: 300, w: 480, h: 400 };
          const CAMPS = [
            { id: "compliance", name: "Compliance", ic: "file" },
            { id: "security", name: "Security", ic: "shieldCheck" },
            { id: "quality", name: "Quality", ic: "star" },
          ];
          const ROW = { x: 84, y0: 450, w: 440, h: 70, dy: 82 };
          CAMPS.forEach((c, i) => { c.y = ROW.y0 + i * ROW.dy; c.cy = c.y + ROW.h / 2; });
          const campEls = CAMPS.map(c => {
            c.pill = s("g", { class: `${P}-pill off` },
              s("rect", { x: ROW.x + ROW.w - 192, y: c.y + 19, width: 176, height: 32, rx: 16 }),
              c.pillText = tx(ROW.x + ROW.w - 104, c.y + 40, "", "", "middle"));
            c.tally = tx(ROW.x + 68, c.y + 57, `${P}-ms`, "");
            c.g = s("g", { class: `${P}-camp` },
              s("rect", { x: ROW.x, y: c.y, width: ROW.w, height: ROW.h, rx: 10, class: `${P}-row` }),
              icon(c.ic, ROW.x + 36, c.cy, 30, `${P}-icp`),
              tx(ROW.x + 68, c.y + 32, `${P}-t26`, c.name),
              c.tally, c.pill);
            return c.g;
          });
          const ctrl = rv(0, 0,
            s("rect", { x: CTRL.x, y: CTRL.y, width: CTRL.w, height: CTRL.h, rx: 14, class: `${P}-ctrl` }),
            icon("repo", CTRL.x + 40, CTRL.y + 46, 30, `${P}-ick`),
            tx(CTRL.x + 72, CTRL.y + 56, `${P}-t30`, "Control repo"),
            tx(CTRL.x + 72, CTRL.y + 86, `${P}-ms`, "gh cao · research prototype"),
            tx(ROW.x, CTRL.y + 132, `${P}-m`, "Centralized campaigns"),
            ...campEls);
          const chip = rv(1, 0,
            s("rect", { x: CTRL.x, y: 722, width: CTRL.w, height: 74, rx: 10, class: `${P}-chip` }),
            tx(CTRL.x + 20, 750, `${P}-ms ${P}-mp`, "Worker prompt · one repo, one mission"),
            tx(CTRL.x + 20, 782, `${P}-t24`, "\u201cAudit this repo. File one issue.\u201d"));

          // ----- right: twelve repo factories, three rows of four; the last is not enrolled -----
          const CARD = { x0: 740, w: 254, h: 110, gap: 20 };
          const ROW_TOP = [330, 500, 670];
          const BUS = ROW_TOP.map(y => y - 30);
          const OUT = 11;
          const cards = Array.from({ length: 12 }, (_, i) => {
            const c = i % 4, r = i >> 2, x = CARD.x0 + c * (CARD.w + CARD.gap), y = ROW_TOP[r];
            return { i, r, x, y, cx: x + CARD.w / 2, name: `Repo factory ${String.fromCharCode(65 + i)}`, out: i === OUT };
          });
          const ENROLLED = cards.filter(c => !c.out).length;
          const D = { x: 618, y: 470, r: 26 };
          const TRUNK = 690;
          const cardEls = cards.map(cd => {
            const kids = [s("rect", { x: cd.x, y: cd.y, width: CARD.w, height: CARD.h, rx: 12, class: `${P}-card${cd.out ? " out" : ""}` }),
              tx(cd.x + 20, cd.y + 38, `${P}-t24${cd.out ? ` ${P}-out` : ""}`, cd.name)];
            if (cd.out) kids.push(tx(cd.x + 20, cd.y + 72, `${P}-ms`, "Not enrolled"), tx(cd.x + 20, cd.y + 94, `${P}-ms`, "never connects"));
            else {
              cd.slots = CAMPS.map((c, j) => {
                const sx = cd.x + 20 + j * 76, sy = cd.y + 56;
                return s("g", { class: `${P}-slot` }, s("rect", { x: sx, y: sy, width: 64, height: 40, rx: 8 }), icon(c.ic, sx + 32, sy + 20, 24, ""));
              });
              kids.push(...cd.slots);
              cd.stub = s("line", { x1: cd.cx, y1: BUS[cd.r], x2: cd.cx, y2: cd.y - 3, class: `${P}-wire ${P}-hide`, "marker-end": `url(#${P}-ah)` });
            }
            return rv(0, 250 + cd.i * 45, ...kids);
          });
          const stubs = cards.filter(c => c.stub).map(c => c.stub);
          const gridHead = rv(0, 900, tx(CARD.x0, 820, `${P}-m`, `Repo factories · ${ENROLLED} enrolled · 1 not`));

          // ----- the dispatcher, trunk and buses (from step 1) -----
          const lastIn = r => Math.max(...cards.filter(c => c.r === r && !c.out).map(c => c.cx));
          const campWire = c => {
            const ax = CTRL.x + CTRL.w + 2, ay = c.cy, dx = D.x - ax, dy = D.y - ay, d = Math.hypot(dx, dy);
            const ex = D.x - dx / d * (D.r + 4), ey = D.y - dy / d * (D.r + 4);
            return s("line", { x1: ax, y1: ay, x2: ex.toFixed(1), y2: ey.toFixed(1), class: `${P}-wp ${P}-hide`, "marker-end": `url(#${P}-ahp)` });
          };
          CAMPS.forEach(c => { c.wire = campWire(c); });
          const net = rv(1, 0,
            s("path", { d: `M${D.x + D.r} ${D.y}H${TRUNK}M${TRUNK} ${BUS[0]}V${BUS[2]}` + BUS.map((y, r) => `M${TRUNK} ${y}H${lastIn(r)}`).join(""), class: `${P}-wire` }),
            s("circle", { cx: D.x, cy: D.y, r: D.r, class: `${P}-disp` }),
            icon("tasklist", D.x, D.y, 26, `${P}-icp`),
            tx(D.x, D.y - D.r - 38, `${P}-ms ${P}-mp`, "Dispatcher", "middle"),
            tx(D.x, D.y - D.r - 16, `${P}-ms ${P}-mp`, "ranks repos", "middle"));

          // ----- jobs: one worker per repo per campaign; the step it runs in and its launch time (ms into the step) -----
          const SPEED = 1.8, WORK = 380;
          const route = cd => [[D.x + D.r, D.y], [TRUNK, D.y], [TRUNK, BUS[cd.r]], [cd.cx, BUS[cd.r]], [cd.cx, cd.y - 4]];
          const lenOf = pts => pts.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]), 0);
          const SEC = 1, CMP = 0, QUA = 2;
          const enrolled = cards.filter(c => !c.out);
          const JOBS = [];
          const job = (step, camp, cd, at) => {
            const pts = route(cd), L = lenOf(pts);
            JOBS.push({ step, camp, cd, at, pts, L, arrive: at + L / SPEED, done: at + L / SPEED + WORK,
              dot: s("circle", { r: 8, class: `${P}-dot ${P}-hide` }) });
          };
          job(1, SEC, enrolled[0], 500);
          enrolled.slice(1, 4).forEach((cd, k) => job(2, SEC, cd, 300 + k * 260));
          enrolled.slice(4).forEach((cd, k) => job(3, SEC, cd, 300 + k * 170));
          enrolled.forEach((cd, k) => { job(4, CMP, cd, 300 + k * 140); job(4, QUA, cd, 380 + k * 140); });
          const stepEnd = k => Math.max(0, ...JOBS.filter(j => j.step === k).map(j => j.done)) + 300;
          const PEAK_AT = stepEnd(4);
          const at = (pts, d) => {
            for (let k = 1; k < pts.length; k++) {
              const [ax, ay] = pts[k - 1], [bx, by] = pts[k], seg = Math.hypot(bx - ax, by - ay);
              if (d <= seg) return [ax + (bx - ax) * d / seg, ay + (by - ay) * d / seg];
              d -= seg;
            }
            return pts[pts.length - 1];
          };

          const peak = rv(4, PEAK_AT,
            s("text", { x: 64, y: 880, class: `${P}-peak` }, "Change a campaign once. ", s("tspan", { class: `${P}-pe` }, `${ENROLLED} repo factories follow.`)));
          const src = s("g", {},
            tx(64, 932, `${P}-src`, "Simulated rollout, not operational data · campaigns and repos are invented"),
            tx(64, 958, `${P}-src`, "gh cao (Central Agentic Ops) is a GitHub Next research prototype; interfaces may change · after gh-aw cracktro #centralized-campaigns, #dispatcher-and-worker"));

          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("defs", {},
              s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
                s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` })),
              s("marker", { id: `${P}-ahp`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
                s("path", { d: "M0 0L10 5L0 10z", class: `${P}-headp` }))),
            gridHead, net, ...CAMPS.map(c => c.wire), ...stubs, ctrl, chip, ...cardEls, ...JOBS.map(j => j.dot), peak, src);

          const root = frame(`u-process ${P}`, eyebrow("Scaling up to enterprise problems"),
            h("h2", { class: `u-h ${P}-h` }, "Write a campaign once. ", h("span", { class: "u-em" }, "Every enrolled repo runs it.")),
            h("p", { class: `u-lede ${P}-lede` }, "Centralized campaigns. Many repositories. Less maintenance toil."),
            svg);
          const slideEl = root.firstChild;
          const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

          const STEP_END = [1400, stepEnd(1), stepEnd(2), stepEnd(3), PEAK_AT + 500];
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
            const state = new Map();
            const doneN = CAMPS.map(() => 0), active = CAMPS.map(() => false), launched = CAMPS.map(() => 0);
            const reached = new Set();
            JOBS.forEach(j => {
              const t = j.step < step ? Infinity : j.step === step ? el : -Infinity;
              let st = "";
              if (t >= j.done) st = "done"; else if (t >= j.arrive) st = "work";
              if (st) state.set(j.cd.slots[j.camp], st);
              if (st === "done") doneN[j.camp]++;
              if (t >= j.at) { reached.add(j.cd); launched[j.camp]++; if (j.step === step) active[j.camp] = true; }
              const moving = t >= j.at && t < j.arrive;
              j.dot.classList.toggle(`${P}-hide`, !moving);
              if (moving) { const [x, y] = at(j.pts, (t - j.at) * SPEED); j.dot.setAttribute("cx", x.toFixed(1)); j.dot.setAttribute("cy", y.toFixed(1)); }
            });
            enrolled.forEach(cd => {
              cd.stub.classList.toggle(`${P}-hide`, !reached.has(cd));
              cd.slots.forEach(g => { const st = state.get(g) || ""; g.classList.toggle("work", st === "work"); g.classList.toggle("done", st === "done"); });
            });
            CAMPS.forEach((c, i) => {
              // the security campaign is promoted one stage per step; the others follow its path in step 4
              const stage = i === SEC ? (step >= 1 ? Math.min(step, 3) - 1 : -1)
                : step < 4 ? -1 : launched[i] >= 5 ? 2 : launched[i] >= 2 ? 1 : 0;
              c.pill.classList.toggle("off", stage < 0);
              c.pill.classList.toggle("live", stage === 2);
              c.pillText.textContent = stage < 0 ? "" : STAGES[stage];
              c.tally.textContent = stage < 0 ? "" : `${doneN[i]} of ${ENROLLED} repos`;
              c.wire.classList.toggle(`${P}-hide`, stage < 0);
              c.g.classList.toggle("act", active[i] && !settled);
            });
          };
          const show = (k, still, snap) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            const inst = settled || !!snap;
            slideEl.classList.toggle(`${P}-inst`, inst);
            draw();
            if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            `Illustrative. Left: one control repo (gh cao, a research prototype) holding three centralized campaigns: Compliance, Security, Quality. Right: twelve repo factories, A to L, each with three empty slots, one per campaign. Repo factory L is dashed grey: not enrolled. Header: ${ENROLLED} enrolled, 1 not.`,
            "Security enters review. A dispatcher (purple) appears between the control repo and the repos, with a trunk and three buses to the repo rows. One worker, a purple dot, travels to repo factory A; its Security slot turns purple while it works, then green. A worker prompt card reads: one repo, one mission. Audit this repo. File one issue. Tally: 1 of 11 repos.",
            "Security is promoted to limited live. Three more workers travel to repo factories B, C and D, one repo each; their Security slots turn green. Tally: 4 of 11 repos.",
            "Security is promoted to scheduled live (green pill). Workers fan out to repo factories E to K, one each; every enrolled repo's Security slot turns green. The bus ends before repo factory L, which is not enrolled and never connects. Tally: 11 of 11 repos.",
            `Compliance and Quality roll out the same way, review to limited live to scheduled live, while workers fan out to all ${ENROLLED} enrolled repos. All 33 slots turn green; repo factory L stays empty. Peak line: Change a campaign once. ${ENROLLED} repo factories follow.`,
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
            describe: k => SAY[k],
          });
          return {
            id: "enterprise-campaigns",
            group: "scale",
            notes:
              `What: Illustrative, simulated rollout: one control repo (gh cao, Central Agentic Ops, a GitHub Next research prototype whose interfaces may change) holds centralized campaigns for compliance, security and quality. Its dispatcher ranks repos and sends one worker per repo with a one-mission prompt; Security is promoted from review (one repo) to limited live (four) to scheduled live (all ${ENROLLED} enrolled repos), then Compliance and Quality follow. Results stay in each repo; repo factory L is not enrolled and never connects.\nWhy: Factories differ per repo, but enterprise concerns should not be set up by hand in each one; a campaign changed once reaches every enrolled factory with staged risk.\nWhen: Close the Scale the factory band here: say "change it once" as the last slots turn green, then ask whether gh-aw's own factory measurably ships.`,
            el: root,
            ...st,
            remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),

        // ---------- band: evidence (header generated from BANDS.evidence) ----------
        // ---------- slide: how-prs-land ----------
        // Source: the gh-aw cracktro #how-prs-land @030f5fb (measured time-to-merge and lines-changed distributions of
        // merged gh-aw PRs by origin), restyled with its reviewer fix: keep the bins and median ticks, accent only the
        // workflow-PR origin (purple, agent work), grey for every other origin, land one takeaway. Steps: (0) time to merge
        // of all 18,137 PRs grows in grey with the overall median, 51 min; (1) lines changed, median 120; (2) the workflow
        // PRs light up purple at the foot of each bar with their medians, 55 min and 34 lines; (3) the Peak: under a third
        // of the median PR's size, merged within the hour. Data: cracktro/refresh/how-prs-land.md (snapshot 13 Nov 2026).
        (() => {
          const P = "s-hpl";
          const LAST = 3;
          // measured on gh-aw (snapshot 13 Nov 2026): PRs opened 12 Aug 2025 – 28 Oct 2026 and merged by 13 Nov 2026.
          // Rows: workflow PRs, Copilot ← AW-written issue, Copilot ← human issue, Copilot with no issue, other.
          const CHARTS = [
            {
              key: "TIME TO MERGE",
              unit: "min",
              bins: ["<10m", "10–30m", "30m–1h", "1–6h", "6–24h", "1–7d", ">7d"],
              edges: [1, 10, 30, 60, 360, 1440, 10080, 40320], // minutes; the median tick sits inside its bin on a log scale
              data: [
                [638, 447, 324, 1047, 243, 25, 0],
                [129, 1385, 957, 1879, 497, 33, 0],
                [7, 154, 230, 897, 295, 37, 3],
                [876, 1978, 1466, 2121, 425, 61, 2],
                [581, 353, 254, 553, 173, 49, 18],
              ],
              all: 51, wf: 55, allTxt: "51 min", wfTxt: "55 min", p90: "90% within 6.1 h",
            },
            {
              key: "LINES CHANGED PER PR",
              unit: "lines",
              bins: ["<10", "10–49", "50–199", "200–999", "1k–5k", "5k+"],
              edges: [1, 10, 50, 200, 1000, 5000, 25000],
              data: [
                [519, 1172, 676, 317, 31, 9],
                [515, 1192, 1470, 1290, 350, 63],
                [52, 177, 476, 604, 210, 104],
                [668, 1260, 1693, 2005, 1011, 292],
                [237, 373, 401, 541, 337, 92],
              ],
              all: 120, wf: 34, allTxt: "120 lines", wfTxt: "34 lines", p90: "90% under 1,560",
            },
          ];
          const TOTAL = 18137;
          const fmt = n => n.toLocaleString("en-US");
          const WF_N = CHARTS[0].data[0].reduce((a, b) => a + b, 0);
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1500px; }
            .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 32px; line-height: 1.3;
              color: var(--u-ink-2); white-space: nowrap; }
            .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; fill: var(--u-ink); }
            .${P} .${P}-p90 { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-ax { font: 400 18px/1 var(--mono); letter-spacing: .04em; fill: var(--u-ink-3); font-variant-numeric: tabular-nums; }
            .${P} .${P}-ml { font: 400 26px/1 var(--display); letter-spacing: -0.01em; font-variant-numeric: tabular-nums; fill: var(--u-ink-2); }
            .${P} .${P}-mw { fill: var(--u-purple-ink); }
            .${P} .${P}-lg { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
            .${P} .${P}-peak { font: 400 50px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
            .${P} .${P}-pe { fill: var(--u-purple); }
            .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P}-grid { stroke: var(--u-rule); stroke-width: 1; }
            .${P}-base { stroke: var(--u-ink-3); stroke-width: 2; }
            .${P}-all { fill: var(--u-muted); }
            .${P}-wf { fill: var(--u-purple); }
            .${P}-tk { stroke: var(--u-ink-2); stroke-width: 2; stroke-dasharray: 6 5; }
            .${P}-tw { stroke: var(--u-purple); stroke-width: 4; }
            /* progressive reveal: a group shows from step data-k, after data-at ms */
            .${P}-rv { opacity: 0; transition: opacity .4s; }
            .${P}-rv.on { opacity: 1; }
            /* the title's purple numbers wait for the workflow step so the accent arrives with its bars */
            .${P} .${P}-h > .u-em { transition: color .5s ease; }
            .${P}:not(.${P}-wf) .${P}-h > .u-em { color: var(--u-ink); }
            .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);

          // two panels; bars are counts of PRs per bin, workflow PRs stacked at the foot of each bar
          const PW = 840, PX = [64, 1016], TOP = 456, BASE = 728, YMAX = 6600, TICKS = [0, 2000, 4000, 6000];
          const yv = v => BASE - ((BASE - TOP) * v) / YMAX;
          const BAR_AT = 150, BAR_GAP = 90, BAR_DUR = 600, TICK_AT = 900;
          const panels = CHARTS.map((c, ci) => {
            const x0 = PX[ci] + 64, slot = (PW - 64) / c.bins.length, bw = slot * 0.64;
            const tot = c.bins.map((_, i) => c.data.reduce((a, row) => a + row[i], 0));
            // x of a value: its bin's bar, then log-interpolated across that bar's width
            const xOf = v => {
              const i = c.edges.findIndex((e, j) => v >= e && v < c.edges[j + 1]);
              const f = Math.log(v / c.edges[i]) / Math.log(c.edges[i + 1] / c.edges[i]);
              return x0 + slot * (i + 0.5) - bw / 2 + bw * f;
            };
            const grid = TICKS.map(v => s("g", {},
              s("line", { x1: x0 - 8, x2: PX[ci] + PW, y1: yv(v), y2: yv(v), class: `${P}-grid` }),
              tx(x0 - 14, yv(v) + 6, `${P}-ax`, v ? `${v / 1000}k` : "0", "end")));
            const binLbl = c.bins.map((b, i) => tx(x0 + slot * (i + 0.5), BASE + 34, `${P}-ax`, b, "middle"));
            const bars = c.bins.map((_, i) => {
              const x = x0 + slot * (i + 0.5) - bw / 2;
              return {
                all: s("rect", { x, y: BASE, width: bw, height: 0, class: `${P}-all` }),
                wf: s("rect", { x, y: BASE, width: bw, height: 0, class: `${P}-wf` }),
                hAll: BASE - yv(tot[i]), hWf: BASE - yv(c.data[0][i]), at: BAR_AT + i * BAR_GAP,
              };
            });
            // median ticks: the lefter one labels leftwards, the other rightwards, so the two labels never meet
            const xa = xOf(c.all), xw = xOf(c.wf), wfLeft = xw < xa;
            const lbl = (x, left, cls, text) => tx(left ? x - 10 : x + 10, TOP - 14, cls, text, left ? "end" : "start");
            const k = ci; // panel i grows on step i
            const g = s("g", {},
              rv(k, 0,
                tx(PX[ci], 404, `${P}-k`, c.key),
                tx(PX[ci] + PW, 404, `${P}-p90`, c.p90, "end"),
                grid, binLbl),
              bars.map(b => s("g", {}, b.all, b.wf)),
              rv(k, 0, s("line", { x1: PX[ci] + 56, x2: PX[ci] + PW, y1: BASE, y2: BASE, class: `${P}-base` })),
              rv(k, TICK_AT,
                s("line", { x1: xa, x2: xa, y1: BASE, y2: TOP - 6, class: `${P}-tk` }),
                lbl(xa, !wfLeft, `${P}-ml`, `median ${c.allTxt}`)),
              rv(2, ci * 300 + 700,
                s("line", { x1: xw, x2: xw, y1: BASE, y2: TOP - 6, class: `${P}-tw` }),
                lbl(xw, wfLeft, `${P}-ml ${P}-mw`, `workflow ${c.wfTxt}`)));
            return { g, bars, k };
          });

          const legend = rv(2, 0,
            s("rect", { x: 64, y: 790, width: 20, height: 20, class: `${P}-wf` }),
            tx(96, 807, `${P}-lg`, `Workflow PRs · ${fmt(WF_N)}`),
            s("rect", { x: 440, y: 790, width: 20, height: 20, class: `${P}-all` }),
            tx(472, 807, `${P}-lg`, `Copilot coding agent and people · ${fmt(TOTAL - WF_N)}`));
          const peak = rv(3, 0,
            s("text", { x: 64, y: 878, class: `${P}-peak` },
              "Workflow PRs: ", s("tspan", { class: `${P}-pe` }, "under a third"), " of the median PR's size, merged within the hour."));
          const src = s("g", {},
            tx(64, 926, `${P}-src`, `Measured · ${fmt(TOTAL)} gh-aw PRs opened 12 Aug 2025 – 28 Oct 2026, merged by 13 Nov 2026 · GitHub API · snapshot 13 Nov 2026`),
            tx(64, 952, `${P}-src`, "Time = merged − opened · size = lines added + removed, lock files included · correlation, not causation: workflows scope their PRs"));

          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            panels.map(p => p.g), legend, peak, src);

          const evBtn = window.CracktroDeck.evidence({
            kind: "markdown",
            title: "Every workflow PR carries a hidden marker",
            file: "docs/src/content/docs/reference/footers.md",
            lines: [
              "### Searching for Workflow-Created Items",
              "",
              "Use the `gh-aw-workflow-id` marker (the workflow filename without `.md`) to find items in GitHub search:",
              "",
              "```",
              'repo:owner/repo is:issue is:open "gh-aw-workflow-id: daily-team-status" in:body',
              'repo:owner/repo "gh-aw-workflow-id: bot-responder" in:comments',
              "```",
            ],
            first: 61,
            mark: [63],
            note: "Pull requests a gh-aw workflow opens keep a <!-- gh-aw-workflow-id --> comment in their body; the slide counts a merged PR as a workflow PR when its body carries that marker (or the tracker or expiry marker).",
            href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/footers.md?plain=1#L61-L68",
          });
          const evSlot = h("div", { class: `${P}-ev` }, evBtn);

          const root = frame(`u-evidence ${P}`, eyebrow("Evidence · how PRs land"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, "Workflow PRs merge in ", h("span", { class: "u-em" }, "55 minutes"), h("br"), "with a median of ",
              h("span", { class: "u-em" }, "34 lines"), "."),
            h("p", { class: `${P}-lede` }, `${fmt(TOTAL)} merged gh-aw pull requests: how long each took to land, and how big it was.`),
            svg, evSlot);
          const slideEl = root.firstChild;
          const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

          const STEP_END = [TICK_AT + 500, TICK_AT + 500, 1500, 500];
          const clamp = u => Math.max(0, Math.min(1, u));
          const ease = u => 1 - Math.pow(1 - u, 3);
          const grow = (k, at, dur, el) => (step > k ? 1 : step < k ? 0 : ease(clamp((el - at) / dur)));
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
            panels.forEach(p => p.bars.forEach(b => {
              const ha = b.hAll * grow(p.k, b.at, BAR_DUR, el), hw = b.hWf * grow(2, b.at, BAR_DUR, el);
              b.all.setAttribute("y", (BASE - ha).toFixed(1));
              b.all.setAttribute("height", ha.toFixed(1));
              b.wf.setAttribute("y", (BASE - hw).toFixed(1));
              b.wf.setAttribute("height", hw.toFixed(1));
            }));
          };
          const show = (k, still, snap) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            const inst = settled || !!snap;
            slideEl.classList.toggle(`${P}-inst`, inst);
            slideEl.classList.toggle(`${P}-wf`, k >= 2);
            draw();
            if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            `Measured on gh-aw: ${fmt(TOTAL)} pull requests opened between 12 August 2025 and the 28 October 2026 launch, merged by 13 November 2026. A grey histogram of time to merge grows, bins from under 10 minutes to over 7 days; most land between 10 minutes and 6 hours. A dashed tick marks the median, 51 minutes; 90 percent merged within 6.1 hours.`,
            `A second grey histogram, lines changed per pull request, from under 10 to over 5,000; a dashed tick marks the median, 120 lines; 90 percent are under 1,560.`,
            `The workflow pull requests, ${fmt(WF_N)} of them, light up purple at the foot of each bar; everything else stays grey. Purple ticks mark their medians: 55 minutes to merge, close to the overall 51, and 34 lines, far left of the overall 120.`,
            `Peak: Workflow PRs are under a third of the median PR's size, merged within the hour. Correlation, not causation: workflows scope their own pull requests. Snapshot 13 November 2026.`,
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
            describe: k => SAY[k],
          });
          return {
            id: "how-prs-land",
            group: "evidence",
            notes:
              `What: Measured on gh-aw (GitHub API, snapshot 13 Nov 2026): ${fmt(TOTAL)} PRs opened 12 Aug 2025 – GA 28 Oct 2026 and merged by 13 Nov 2026. Median time to merge 51 min (90% within 6.1 h); median size 120 lines added + removed (90% under 1,560). The ${fmt(WF_N)} PRs opened by agentic workflows: median 55 min and 34 lines. Copilot PRs from workflow-written issues 58 min / 102 lines, from human-written issues 2.2 h / 257 lines.\nWhy: A factory has to ship: small, scoped agent work reaches main about as fast as everything else, at under a third of the size. Correlation, not causation; issues drafted in the Copilot app or CLI count as human-written; size includes lock files.\nWhen: First evidence slide, right after the band header; grow time, then size, light the workflow PRs, land the Peak, then hand to a week of daily runs.`,
            el: root,
            ...st,
            remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),
        // ---------- slide: week-of-daily-runs ----------
        // Source: the gh-aw cracktro #week-of-daily-runs @030f5fb (measured heat map of gh-aw's daily workflows by
        // weekday and compiled UTC hour), restyled to the Universe kit with its reviewer fix: promote the finding to the
        // title and annotate the hot 02–05 UTC band and the lighter weekends. Steps: (0) a playhead sweeps the 24 UTC
        // hours, painting each weekday's runs while the runs-a-day totals count up; (1) the scheduler's bands: 00–01 UTC
        // never chosen, 02–05 weighted ×3, the busiest cell (17) outlined; (2) weekends: 144 → 111 runs a day, 33
        // workflows run on weekdays only; (3) the Peak: the busiest hour holds under 12% of the fleet. Data:
        // cracktro/refresh/week-of-daily-runs.md (snapshot 17 Nov 2026).
        (() => {
          const P = "s-wodr";
          const LAST = 3;
          // measured on gh-aw (snapshot 17 Nov 2026): daily workflows per compiled UTC hour (first cron of each lock file)
          const WD = [0, 0, 8, 13, 8, 17, 4, 7, 9, 7, 7, 11, 6, 5, 11, 6, 0, 3, 5, 3, 6, 1, 3, 4];
          const WE = [0, 0, 7, 11, 8, 15, 4, 5, 7, 6, 4, 7, 4, 2, 4, 4, 0, 3, 5, 3, 6, 1, 1, 4];
          const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
          const ROWS = DAYS.map((_, d) => (d < 5 ? WD : WE));
          const sum = a => a.reduce((x, y) => x + y, 0);
          const W = sum(WD), WKND = sum(WE), WKD = W - WKND, MAX = Math.max(...WD, ...WE);
          const PCT = Math.floor((1000 * MAX) / W) / 10; // 11.8
          const X0 = 150, CW = 58, Y0 = 430, RH = 46, GX1 = X0 + 24 * CW, GY1 = Y0 + 7 * RH;
          const TX = 1590, TW = 140;
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1600px; }
            .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 32px; line-height: 1.3;
              color: var(--u-ink-2); white-space: nowrap; }
            .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
            .${P} .${P}-day { font: 400 20px/1 var(--mono); letter-spacing: .08em; fill: var(--u-ink-2); }
            .${P} .${P}-ax { font: 400 18px/1 var(--mono); letter-spacing: .02em; fill: var(--u-ink-3); font-variant-numeric: tabular-nums; }
            .${P} .${P}-k { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
            .${P} .${P}-kp { fill: var(--u-purple-ink); }
            .${P} .${P}-v { font: 400 18px/1 var(--mono); font-variant-numeric: tabular-nums; }
            .${P} .${P}-vd { fill: var(--u-ink); }
            .${P} .${P}-vl { fill: #ffffff; }
            .${P} .${P}-tot { font: 400 24px/1 var(--display); font-variant-numeric: tabular-nums; fill: var(--u-ink); }
            .${P} .${P}-ann { font: 400 28px/1 var(--sans); fill: var(--u-ink-2); }
            .${P} .${P}-ae { fill: var(--u-purple-ink); }
            .${P} .${P}-peak { font: 400 46px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
            .${P} .${P}-pe { fill: var(--u-purple); }
            .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P}-c { fill: var(--u-purple); }
            .${P}-z { fill: none; stroke: var(--u-rule); stroke-width: 1.5; }
            .${P}-bar { fill: var(--u-purple); }
            .${P}-bar-we { fill: var(--u-purple-lt); }
            .${P}-ph { stroke: var(--u-ink); stroke-width: 3; }
            .${P}-never { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 8 6; }
            .${P}-hot { fill: none; stroke: var(--u-purple); stroke-width: 4; }
            .${P}-max { fill: none; stroke: var(--u-ink); stroke-width: 3; }
            .${P}-wk { fill: none; stroke: var(--u-ink-2); stroke-width: 2; stroke-dasharray: 8 6; }
            /* progressive reveal: a group shows from step data-k, after data-at ms */
            .${P}-rv { opacity: 0; transition: opacity .4s; }
            .${P}-rv.on { opacity: 1; }
            .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
          const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
          const pad = n => String(n).padStart(2, "0");
          // a cell's purple strength, and the label colour (black or white) with the higher contrast on that blend
          const alpha = v => 0.14 + (0.86 * v) / MAX;
          const lum = rgb => {
            const c = rgb.map(u => (u /= 255) <= 0.03928 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4));
            return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
          };
          const darkText = v => {
            const a = alpha(v), L = lum([0x58, 0x3a, 0xf7].map((p, i) => p * a + [0xf1, 0xf5, 0xf2][i] * (1 - a)));
            return (L + 0.05) / 0.05 >= 1.05 / (L + 0.05);
          };

          const hourLbl = Array.from({ length: 24 }, (_, i) => tx(X0 + CW * (i + 0.5), GY1 + 30, `${P}-ax`, pad(i), "middle"));
          const dayLbl = DAYS.map((d, i) => tx(64, Y0 + RH * (i + 0.5) + 7, `${P}-day`, d));
          // cells: hidden until the playhead passes their hour
          const cells = ROWS.map((row, d) => row.map((v, i) => {
            const x = X0 + CW * i + 2, y = Y0 + RH * d + 2, w = CW - 4, hh = RH - 4;
            const g = v
              ? s("g", {}, s("rect", { x, y, width: w, height: hh, rx: 4, class: `${P}-c`, "fill-opacity": alpha(v).toFixed(3) }),
                tx(x + w / 2, y + hh / 2 + 6, `${P}-v ${darkText(v) ? `${P}-vd` : `${P}-vl`}`, String(v), "middle"))
              : s("rect", { x, y, width: w, height: hh, rx: 4, class: `${P}-z` });
            return { g, h: i };
          }));
          // runs a day: a bar and a number per weekday, counting up as the playhead sweeps
          const totals = ROWS.map((row, d) => {
            const y = Y0 + RH * d;
            const bar = s("rect", { x: TX, y: y + 12, width: 0, height: RH - 24, class: d < 5 ? `${P}-bar` : `${P}-bar-we` });
            const num = tx(TX + TW + 14, y + RH / 2 + 9, `${P}-tot`, "0");
            return { g: s("g", {}, bar, num), bar, num, row, cum: row.reduce((a, v) => (a.push((a.at(-1) || 0) + v), a), []) };
          });
          const ph = s("g", {}, s("line", { x1: 0, x2: 0, y1: Y0 - 10, y2: GY1 + 6, class: `${P}-ph` }));

          // step 1: the scheduler's bands, the busiest cell
          const bands = rv(1, 0,
            s("rect", { x: X0, y: Y0 - 4, width: 2 * CW, height: 7 * RH + 8, rx: 6, class: `${P}-never` }),
            tx(X0, Y0 - 16, `${P}-k`, "Never"),
            s("rect", { x: X0 + 2 * CW, y: Y0 - 4, width: 4 * CW, height: 7 * RH + 8, rx: 6, class: `${P}-hot` }),
            tx(X0 + 2 * CW + 4, Y0 - 16, `${P}-k ${P}-kp`, "Preferred ×3"));
          const busiest = rv(1, 500,
            s("rect", { x: X0 + 5 * CW + 1, y: Y0 + 1, width: CW - 2, height: 5 * RH - 2, rx: 5, class: `${P}-max` }),
            tx(X0 + 6 * CW + 10, Y0 - 16, `${P}-k`, `Busiest: ${MAX} at 05 UTC`));
          // step 2: the weekend rows
          const weekend = rv(2, 0,
            s("rect", { x: 56, y: Y0 + 5 * RH - 4, width: TX + TW + 76 - 56, height: 2 * RH + 8, rx: 8, class: `${P}-wk` }),
            s("text", { x: 64, y: 824, class: `${P}-ann` },
              "Weekends run lighter: ", s("tspan", { class: `${P}-ae` }, `${WKND} runs a day, not ${W}`),
              ` · ${WKD} workflows run on weekdays only.`));
          const peak = rv(3, 0,
            s("text", { x: 64, y: 882, class: `${P}-peak` },
              "The busiest hour holds ", s("tspan", { class: `${P}-pe` }, `under ${Math.ceil(PCT)}%`), " of the fleet. Midnight holds none."));
          const src = s("g", {},
            tx(64, 926, `${P}-src`, `Measured · gh-aw .github/workflows · ${W} workflows with a daily schedule · snapshot 17 Nov 2026`),
            tx(64, 950, `${P}-src`, "Hour = first compiled cron in each lock file, UTC · weekday-only schedules count Mon–Fri"));
          const keys = s("g", {},
            tx(64, GY1 + 30, `${P}-ax`, "UTC"),
            tx(TX, Y0 - 16, `${P}-k`, "Runs a day"));

          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            dayLbl, hourLbl, keys, cells.flat().map(c => c.g), totals.map(t => t.g), bands, busiest, weekend, ph, peak, src);

          const evBtn = window.CracktroDeck.evidence({
            kind: "markdown",
            title: "Fuzzy schedules scatter run times",
            file: "docs/src/content/docs/reference/schedule-syntax.md",
            lines: [
              "Schedule expressions convert to cron format. There are two types:",
              "",
              "- **Fuzzy schedules** (recommended) scatter execution times across workflows to prevent load spikes. Each workflow's time is derived from the repository (`owner/repo`) and the workflow file path, and does not change across recompiles. The same file in a different repository or fork can get a different time. Use `--schedule-seed` to override the repository used for scattering.",
              "- **Fixed schedules** run at specific times. Many workflows that share a fixed time create server load.",
            ],
            first: 12,
            mark: [14],
            note: "A workflow that says `schedule: daily` compiles to a scattered cron, for example `11 5 * * *` in daily-cracktro-maintainer.lock.yml; the slide counts the hour of each daily workflow's first compiled cron.",
            href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/schedule-syntax.md?plain=1#L12-L15",
          });
          const evSlot = h("div", { class: `${P}-ev` }, evBtn);

          const root = frame(`u-evidence ${P}`, eyebrow("Evidence · a week of daily runs"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, "No midnight, no stampede:", h("br"),
              h("span", { class: "u-em" }, `${W} daily workflows, at most ${MAX} an hour.`)),
            h("p", { class: `${P}-lede` }, `gh-aw's ${W} daily workflows, by weekday and the UTC hour each one fires.`),
            svg, evSlot);
          const slideEl = root.firstChild;
          const rvEls = [...root.querySelectorAll(`.${P}-rv`)];
          const cellList = cells.flat();

          const SWEEP_AT = 200, SWEEP = 2400;
          const STEP_END = [SWEEP_AT + SWEEP + 400, 1000, 500, 500];
          const clamp = u => Math.max(0, Math.min(1, u));
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
            // hours swept so far (0–24) on step 0; everything painted after it
            const u = step > 0 ? 1 : clamp((el - SWEEP_AT) / SWEEP), hrs = u * 24;
            cellList.forEach(c => c.g.setAttribute("opacity", hrs > c.h ? "1" : "0"));
            totals.forEach(t => {
              const v = hrs <= 0 ? 0 : t.cum[Math.min(24, Math.ceil(hrs)) - 1];
              t.bar.setAttribute("width", ((TW * v) / W).toFixed(1));
              t.num.textContent = String(v);
            });
            const sweeping = u > 0 && u < 1;
            ph.setAttribute("opacity", sweeping ? "1" : "0");
            ph.setAttribute("transform", `translate(${(X0 + u * 24 * CW).toFixed(1)} 0)`);
          };
          const show = (k, still, snap) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            const inst = settled || !!snap;
            slideEl.classList.toggle(`${P}-inst`, inst);
            draw();
            if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            `Measured on gh-aw, snapshot 17 November 2026: ${W} workflows with a daily schedule. A grid of seven weekdays by 24 UTC hours fills as a playhead sweeps the day; each cell counts the workflows that fire in that hour, deeper purple for more. Runs a day count up on the right: ${W} on weekdays, ${WKND} on weekends.`,
            `The scheduler's bands: a dashed outline marks 00 and 01 UTC, never chosen and empty. A purple outline marks 02 to 05 UTC, weighted three times, the busiest stretch. The busiest cell is outlined: ${MAX} workflows at 05 UTC on weekdays.`,
            `Saturday and Sunday are outlined: weekends run lighter, ${WKND} runs a day instead of ${W}, because ${WKD} workflows run on weekdays only.`,
            `Peak: the busiest hour holds under ${Math.ceil(PCT)} percent of the fleet, ${MAX} of ${W}; midnight holds none. Fuzzy schedules spread the fleet instead of stacking it.`,
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
            describe: k => SAY[k],
          });
          return {
            id: "week-of-daily-runs",
            group: "evidence",
            notes:
              `What: Measured on gh-aw (snapshot 17 Nov 2026): ${W} workflows with a daily schedule, placed by the hour of their first compiled cron (UTC). Weekdays ${W} runs a day, weekends ${WKND} (${WKD} are weekday-only); 00–01 UTC empty; busiest cell ${MAX} at 05 UTC on weekdays (${PCT}% of the fleet). Bands from the fuzzy scheduler: 00–01 never chosen, 02–05 weighted ×3, 06–23 weight 1.\nWhy: A factory runs on a schedule at fleet scale without stampeding shared infrastructure: fuzzy schedules scatter each workflow's time, so no hour carries the fleet.\nWhen: After how PRs land answers "does it ship"; this answers "does it keep running all week". Sweep the grid, show the bands, the weekends, land the Peak, then hand to how workflows evolve.`,
            el: root,
            ...st,
            remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),
        // ---------- slide: workflows-evolve ----------
        // Source: the gh-aw cracktro #workflows-evolve @030f5fb (Go Fan's measured go-fan.md lineage, biology metaphor),
        // restyled to the Universe kit with its reviewer fix: a milestone timeline of all 42 commits in grey on a time
        // axis, the 8 named mutations accented step by step while their genome rows flip, Peak on the A/B graders variant.
        // Steps: (0) generation 1, the 42 commits sweep onto the axis; (1) Dec 2025 selection + immunity; (2) Apr–May 2026
        // gene transfer, repair, mutation; (3) Aug 2026 adaptation; (4) Peak: Oct 2026 variants, runs grade the next edit;
        // (5) Nov 2026 metabolism, still evolving. Data: cracktro/refresh/workflows-evolve.md (snapshot 2 Dec 2026).
        (() => {
          const P = "s-wfe";
          const LAST = 5;
          // measured on github/gh-aw: commit days (UTC) of the 42 commits touching .github/workflows/go-fan.md, snapshot 2 Dec 2026
          const DATES = ["2025-11-29", "2025-12-02", "2025-12-10", "2025-12-19", "2025-12-27", "2026-01-29", "2026-02-01",
            "2026-02-07", "2026-02-17", "2026-02-20", "2026-02-22", "2026-02-23", "2026-02-24", "2026-04-02", "2026-04-02",
            "2026-04-02", "2026-04-16", "2026-04-16", "2026-04-18", "2026-04-28", "2026-04-28", "2026-04-30", "2026-05-01",
            "2026-05-01", "2026-05-08", "2026-05-08", "2026-05-14", "2026-05-17", "2026-05-20", "2026-06-18", "2026-06-25",
            "2026-06-28", "2026-07-07", "2026-08-17", "2026-08-22", "2026-08-27", "2026-09-05", "2026-09-21", "2026-10-15",
            "2026-10-21", "2026-11-03", "2026-11-18"];
          // the eight named mutations: [commit day, step, gene, first value, value now, biology tag]; genes abridged from
          // the first (6c88dce) and current go-fan.md
          const MUT = [
            ["2025-12-10", 1, "deps", "any", "recent first", "Selection"],
            ["2025-12-19", 1, "strict", "false", "true", "Immunity"],
            ["2026-04-02", 2, "imports", "reporting", "go-source-analysis", "Gene transfer"],
            ["2026-05-01", 2, "cache", "implicit", "state.json", "Repair"],
            ["2026-05-08", 2, "output", "discussion", "issue", "Mutation"],
            ["2026-08-27", 3, "network", "required", "fallback", "Adaptation"],
            ["2026-10-15", 4, "experiment", "\u2014", "A/B + graders", "Variants"],
            ["2026-11-03", 5, "model", "default", "router/economy", "Metabolism"],
          ];
          const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const day = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5;
          const D0 = day("2025-11-24"), SPAN = 378, SNAP = day("2026-12-02");
          const X0 = 150, X1 = 1780, AY = 492;
          const xd = d => X0 + ((X1 - X0) * (d - D0)) / SPAN;
          const month = d => `${MON[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
          const N = DATES.length;
          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1600px; }
            .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 32px; line-height: 1.3;
              color: var(--u-ink-2); white-space: nowrap; }
            .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P} .${P}-ax { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
            .${P} .${P}-k { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
            .${P}-axl { stroke: var(--u-ink); stroke-width: 2; }
            .${P}-tk { stroke: var(--u-ink-3); stroke-width: 2; }
            .${P}-snap { stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 6; }
            .${P}-dot { fill: var(--u-muted); transition: opacity .25s; }
            .${P}-bd circle { fill: var(--u-purple); }
            .${P}-bd text { font: 400 16px/1 var(--mono); fill: #ffffff; }
            .${P}-bd { opacity: 0; transform: scale(.3); transform-box: fill-box; transform-origin: center;
              transition: opacity .35s, transform .45s cubic-bezier(.2,.9,.2,1.2); }
            .${P}-bd.on { opacity: 1; transform: none; }
            .${P}-ring { fill: none; stroke: var(--u-purple); stroke-width: 3; opacity: 0; transition: opacity .4s .3s; }
            .${P}-ring.on { opacity: 1; }
            .${P}-tbl { position: absolute; left: var(--u-mx); top: 552px; width: 1060px; }
            .${P}-th, .${P}-row { display: grid; grid-template-columns: 52px 176px 1fr; align-items: center; }
            .${P}-th { height: 30px; font: 400 16px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-3); }
            .${P}-row { height: 40px; border-top: 1.5px solid var(--u-rule); font-size: 26px; line-height: 1; color: var(--u-ink-2);
              transition: background-color .3s; }
            .${P}-row:last-child { border-bottom: 1.5px solid var(--u-rule); }
            .${P}-row.now { background: rgba(88, 58, 247, .07); box-shadow: inset 4px 0 0 var(--u-purple); }
            .${P}-n { display: inline-grid; place-items: center; width: 30px; height: 30px; margin-left: 8px; border-radius: 50%;
              border: 2px solid var(--u-muted); font: 400 16px/1 var(--mono); color: var(--u-ink-3); transition: all .3s; }
            .${P}-row.on .${P}-n { background: var(--u-purple); border-color: var(--u-purple); color: #ffffff; }
            .${P}-g { font: 400 22px/1 var(--mono); color: var(--u-ink); }
            .${P}-v { white-space: nowrap; }
            .${P}-a { color: var(--u-purple-ink); opacity: 0; transition: opacity .35s .15s; }
            .${P}-row.on .${P}-b { color: var(--u-ink-3); text-decoration: line-through; text-decoration-thickness: 2px; }
            .${P}-row.on .${P}-a { opacity: 1; }
            .${P}-panes { position: absolute; left: 1184px; top: 552px; width: 672px; height: 350px; }
            .${P}-pane { position: absolute; inset: 0; padding: 24px 28px; border: var(--u-stroke) solid var(--u-ink);
              border-radius: var(--u-r); opacity: 0; visibility: hidden; transition: opacity .35s, visibility 0s .35s; }
            .${P}-pane.on { opacity: 1; visibility: visible; transition: opacity .35s .1s; }
            .${P}-pane.pk { border-color: var(--u-purple); }
            .${P}-pk { margin: 0; font: 400 18px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-2); }
            .${P}-pt { margin: 12px 0 0; font: 400 22px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-purple-ink); }
            .${P}-pb { margin: 16px 0 0; font-size: 30px; line-height: 1.3; color: var(--u-ink-2); }
            .${P}-pb b { font: 400 22px/1 var(--mono); color: var(--u-purple-ink); margin-right: 10px; }
            .${P}-q { margin: 16px 0 0; font-size: 30px; line-height: 1.3; color: var(--u-ink); }
            .${P}-big { margin: 12px 0 0; font: 400 44px/1.1 var(--display); letter-spacing: -0.025em; color: var(--u-ink); }
            .${P}-big em { font-style: normal; color: var(--u-purple); }
            .${P}-fit { margin: 12px 0 0; padding: 0; list-style: none; font: 400 20px/1.45 var(--mono); color: var(--u-ink-2); }
            .${P}-fit b { font-weight: 400; color: var(--u-purple-ink); }
            .${P}-src { position: absolute; left: var(--u-mx); top: 918px; margin: 0; font: 400 16px/1.5 var(--mono);
              letter-spacing: .08em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
            .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));
          const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);

          // commits: weekly stacks on the time axis, the named mutation (if any) on top of its stack
          const named = new Map();
          MUT.forEach((m, j) => named.set(DATES.findIndex((d, i) => d === m[0] && ![...named.keys()].includes(i)), j));
          const bins = new Map();
          DATES.forEach((d, i) => {
            const b = Math.floor((day(d) - D0) / 7);
            bins.set(b, [...(bins.get(b) || []), i]);
          });
          const commits = [];
          bins.forEach((ids, b) => {
            const cx = xd(D0 + b * 7 + 3.5);
            [...ids].sort((a, c) => named.has(a) - named.has(c)).forEach((i, slot) => {
              const cy = AY - 13 - slot * 16;
              const dot = s("circle", { cx, cy, r: 6, class: `${P}-dot` });
              const j = named.get(i);
              const bd = j === undefined ? null
                : s("g", { class: `${P}-bd` }, s("circle", { cx, cy: cy - 6, r: 13 }), tx(cx, cy, "", String(j + 1), "middle"));
              commits.push({ i, x: cx, dot, bd, j, cy: cy - 6 });
            });
          });
          commits.sort((a, c) => a.i - c.i);
          const peakC = commits.find(c => c.j === 6);
          const ring = s("circle", { cx: peakC.x, cy: peakC.cy, r: 21, class: `${P}-ring` });
          // month ticks Dec 2025 .. Dec 2026
          const months = [];
          for (let k = 0; k < 13; k++) {
            const y = 2025 + Math.floor((11 + k) / 12), mo = (11 + k) % 12;
            const x = xd(Date.UTC(y, mo, 1) / 864e5);
            months.push(s("line", { x1: x, x2: x, y1: AY, y2: AY + 8, class: `${P}-tk` }),
              tx(x, AY + 32, `${P}-ax`, mo === 0 || k === 0 ? `${MON[mo]} ${y}` : MON[mo], "middle"));
          }
          const snapX = xd(SNAP);
          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("circle", { cx: X0 + 6, cy: 372, r: 6, class: `${P}-dot` }),
            tx(X0 + 22, 378, `${P}-k`, `One commit to go-fan.md \u00b7 ${N} in a year`),
            s("g", { class: `${P}-bd on` }, s("circle", { cx: 812, cy: 372, r: 13 }), tx(812, 378, "", "#", "middle")),
            tx(836, 378, `${P}-k`, "Named mutation"),
            s("line", { x1: X0 - 20, x2: X1 + 20, y1: AY, y2: AY, class: `${P}-axl` }),
            months,
            s("line", { x1: snapX, x2: snapX, y1: AY - 96, y2: AY, class: `${P}-snap` }),
            tx(snapX - 10, AY - 84, `${P}-ax`, "Snapshot", "end"),
            commits.map(c => c.dot), commits.filter(c => c.bd).map(c => c.bd), ring);

          // the genome: one row per named mutation, flipping from its first value to its value now
          const rows = MUT.map(([, , g, a, b], j) => h("div", { class: `${P}-row` },
            h("span", { class: `${P}-n` }, String(j + 1)),
            h("span", { class: `${P}-g` }, g),
            h("span", { class: `${P}-v` }, h("span", { class: `${P}-b` }, a), h("span", { class: `${P}-a` }, ` \u2192 ${b}`))));
          const tbl = h("div", { class: `${P}-tbl` },
            h("div", { class: `${P}-th` }, h("span", {}, "#"), h("span", {}, "Gene"), h("span", {}, "Go-fan.md, first \u2192 now")),
            rows);

          const pane = (k, t, ...kids) => h("div", { class: `${P}-pane` }, h("p", { class: `${P}-pk` }, k), h("p", { class: `${P}-pt` }, t), ...kids);
          const line = (n, text) => h("p", { class: `${P}-pb` }, h("b", {}, String(n)), text);
          const panes = [
            pane("29 Nov 2025 \u00b7 Generation 1", "A prompt becomes a workflow",
              h("p", { class: `${P}-q` }, "\u201cEvery weekday, review one Go dependency and suggest improvements.\u201d"),
              h("p", { class: `${P}-pb` }, "Then every run is a test: run \u2192 audit \u2192 edit.")),
            pane("Dec 2025 \u00b7 Mutations 1\u20132", "Selection \u00b7 Immunity",
              line(1, "Review recently updated dependencies first."),
              line(2, "Run in strict mode, behind the firewall.")),
            pane("Apr\u2013May 2026 \u00b7 Mutations 3\u20135", "Gene transfer \u00b7 Repair \u00b7 Mutation",
              line(3, "Import the shared Go analysis tools."),
              line(4, "Name the cache file: no more false alerts."),
              line(5, "Report as an issue, not a discussion.")),
            pane("Aug 2026 \u00b7 Mutation 6", "Adaptation",
              line(6, "When network tools are blocked, fall back instead of failing.")),
            pane("15 Oct 2026 \u00b7 Mutation 7", "Variants",
              h("p", { class: `${P}-big` }, "Now its runs ", h("em", {}, "grade the next mutation.")),
              h("ul", { class: `${P}-fit` },
                h("li", {}, h("b", {}, "A/B "), "control vs candidate prompt"),
                h("li", {}, h("b", {}, "Graders "), "steps, tool failures"),
                h("li", {}, h("b", {}, "Eval "), "is the review complete?"),
                h("li", {}, h("b", {}, "Call "), "after 20 runs per variant"))),
            pane("3 Nov 2026 \u00b7 Mutation 8", "Metabolism",
              line(8, "Route its runs to an economy model."),
              h("p", { class: `${P}-big` }, `8 named of ${N} commits. `, h("em", {}, "Still evolving."))),
          ];
          panes[4].classList.add("pk");
          const evBtn = window.CracktroDeck.evidence({
            kind: "yaml",
            title: "Go Fan grades its own runs",
            file: ".github/workflows/go-fan.md",
            first: 39,
            lines: [
              "graders:",
              "  execution-step-count: {}",
              "  tool-failure-count: {}",
              "",
              "evals:",
              "  - id: module_review_completeness",
              "    question: \"Did the agent produce a complete module review \u2014 covering the module's overview, current project usage, research findings, and at least one improvement opportunity \u2014 saved to scratchpad/mods/<module>.md, plus a matching issue?\"",
              "",
              "experiments:",
              "  prompt_tightening_v1:",
            ],
            mark: [39, 43, 47],
            note: "Mutation 7 in today's go-fan.md: graders count each run's steps and tool failures, an eval checks the review, and an experiment splits runs between control and candidate prompts.",
            href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/.github/workflows/go-fan.md?plain=1#L39-L48",
          });

          const root = frame(`u-evidence ${P}`, eyebrow("Evidence \u00b7 workflows evolve"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, "Forty-two mutations shaped Go Fan.", h("br"),
              h("span", { class: "u-em" }, "Now its own runs grade the next one.")),
            h("p", { class: `${P}-lede` }, "Go Fan reviews one Go dependency every weekday, and keeps changing."),
            h("div", { class: `${P}-ev` }, evBtn),
            svg, tbl, h("div", { class: `${P}-panes` }, panes),
            h("p", { class: `${P}-src` },
              `Measured \u00b7 github/gh-aw git history of .github/workflows/go-fan.md \u00b7 ${N} commits, 29 Nov 2025\u201317 Nov 2026 \u00b7 snapshot 2 Dec 2026`,
              h("br"), "Genes abridged from first and current go-fan.md"));
          const slideEl = root.firstChild;

          const SWEEP_AT = 200, SWEEP = 1800;
          const STEP_END = [SWEEP_AT + SWEEP + 500, 900, 900, 900, 1200, 900];
          const clamp = u => Math.max(0, Math.min(1, u));
          let step = 0, now = 0, t0 = 0, settled = true;
          const draw = () => {
            const el = settled ? Infinity : now - t0;
            const u = step > 0 ? 1 : clamp((el - SWEEP_AT) / SWEEP), px = X0 - 20 + u * (X1 - X0 + 40);
            commits.forEach(c => {
              const on = c.bd && MUT[c.j][1] <= step;
              c.dot.setAttribute("opacity", c.x <= px && !on ? "1" : "0");
              if (c.bd) c.bd.classList.toggle("on", on);
            });
            ring.classList.toggle("on", step >= 4);
            rows.forEach((r, j) => {
              r.classList.toggle("on", MUT[j][1] <= step);
              r.classList.toggle("now", MUT[j][1] === step);
            });
            panes.forEach((p, k) => p.classList.toggle("on", k === step));
          };
          const show = (k, still, snap) => {
            step = k;
            t0 = now = window.CracktroDeck.now();
            settled = !!still;
            const inst = settled || !!snap;
            slideEl.classList.toggle(`${P}-inst`, inst);
            draw();
            if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            `Measured on github/gh-aw, snapshot 2 December 2026: ${N} grey dots sweep onto a time axis from November 2025 to November 2026, one per commit to Go Fan's Markdown file, stacked by week. Go Fan reviews one Go dependency every weekday. Generation 1 on 29 November 2025; an illustrative prompt and a run, audit, edit loop. A genome table lists eight genes at their first values.`,
            "December 2025: mutations 1 and 2 turn purple on the axis. Selection: deps flips from any to recent first. Immunity: strict flips from false to true, with the firewall.",
            "April to May 2026: mutations 3 to 5. Gene transfer: imports flips from reporting to go-source-analysis. Repair: cache flips from implicit to state.json, ending false alerts. Mutation: output flips from discussion to issue.",
            "August 2026: mutation 6, adaptation. network flips from required to fallback: when network tools are blocked, Go Fan falls back instead of failing.",
            "Peak, 15 October 2026: mutation 7, variants, ringed on the axis. experiment flips to A/B plus graders. Now its runs grade the next mutation: control against candidate prompts, graders count steps and tool failures, an eval checks the review, a call after 20 runs per variant.",
            `3 November 2026: mutation 8, metabolism. model flips from default to router/economy. 8 named of ${N} commits; still evolving.`,
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
            describe: k => SAY[k],
          });
          return {
            id: "workflows-evolve",
            group: "evidence",
            notes:
              `What: Go Fan, a daily workflow that reviews one Go dependency, began as a prompt, became a small Markdown workflow in Nov 2025, and changed through ${N} commits by 17 Nov 2026 (measured, github/gh-aw git history of go-fan.md, snapshot 2 Dec 2026); eight are named. The prompt wording and the run, audit, edit loop are an illustrative simplification.\nWhy: The first version only has to run. Each run is a fitness test: audits, graders and evals show what failed or cost too much, and a small Markdown edit fixes it. Since Oct 2026 an A/B experiment grades prompt variants on real runs; promotion is still a reviewed change.\nWhen: After the week of daily runs; sweep the dots, flip the genome rows group by group, land the Peak on the A/B graders mutation, then ask whether people adopt what the factory delivers.`,
            el: root,
            ...st,
            remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
            tick(t) { now = t; if (!settled) draw(); },
          };
        })(),
        // ---------- slide: delivered-is-not-adopted ----------
        // Source: the gh-aw cracktro #delivered-is-not-adopted @030f5fb (the Metrics Collector's lifecycle ledger as a
        // sankey), restyled to the Universe kit with its reviewer fix: title "Of 5,250 delivered outputs, only 3 in 100
        // were adopted by a person" and every count set apart from its share (no "1643.1%" run-together label).
        // Steps: (0) 5,250 delivered, every ribbon pale purple; (1) accepted by rule, bot or bookkeeping turns grey;
        // (2) no answer yet (hatched, unknown not zero) and rejected; (3) Peak: the thin green ribbon a person adopted.
        // Data: cracktro/refresh/delivered-is-not-adopted.md (snapshot 7 Dec 2026).
        (() => {
          const P = "s-dna";
          const LAST = 3;
          // measured: github/gh-aw metrics/lifecycle.json totals, 5,250 retained deliveries, snapshot 7 Dec 2026
          const DELIVERED = 5250, PR = [103, 142];
          // [key, count, kind, step it appears, label, note]; top to bottom
          const ROWS = [
            ["human", 164, "yes", 3, "adopted by a person", "the only kind that counts as value"],
            ["bot", 11, "sys", 1, "bot merge or legacy rule", "3 bot merges, 8 legacy records"],
            ["delivery", 2972, "sys", 1, "accepted at delivery", "comments, reviews, labels"],
            ["na", 842, "sys", 1, "not applicable", "ledger, memory, coverage uploads"],
            ["pending", 65, "wait", 2, "pending", "still open, awaiting a decision"],
            ["unknown", 717, "wait", 2, "unknown", "no evidence yet: not a zero"],
            ["rejected", 479, "no", 2, "rejected", "closed, unmerged or reversed"],
          ];
          const fmt = n => n.toLocaleString("en-US");
          const pct = n => ((n * 100) / DELIVERED).toFixed(1) + "%";
          const sum = (pred) => ROWS.filter(pred).reduce((a, r) => a + r[1], 0);
          const SYS = sum(r => r[2] === "sys"), WAIT = sum(r => r[2] === "wait"), NO = sum(r => r[2] === "no"), YES = ROWS[0][1];
          const OPEN = DELIVERED - SYS; // outputs not settled by rule, bot or bookkeeping
          const GLYPH = { yes: "\u2713", no: "\u2715", wait: "?", sys: "\u00b7" };
          // geometry (stage px): delivered bar x 320..360, ribbons to the nodes at x 1000..1024, labels from x 1052
          const TOP = 404, H = 468, GAP = 18, SX0 = 320, SX = 360, TX = 1000, NW = 24, LX = 1052;
          const k = (H - GAP * (ROWS.length - 1)) / DELIVERED;
          let sy = TOP, ty = TOP;
          const geo = ROWS.map(r => {
            const sh = (r[1] * H) / DELIVERED, th = Math.max(4, r[1] * k);
            const g = { s0: sy, s1: sy + sh, t0: ty, t1: ty + th };
            sy += sh;
            ty += th + GAP;
            return g;
          });
          // labels start at each node's centre, then push apart (62 px) and pull back above the floor
          const SPACE = 64;
          const ly = geo.map(g => (g.t0 + g.t1) / 2 + 8);
          for (let i = 1; i < ly.length; i++) ly[i] = Math.max(ly[i], ly[i - 1] + SPACE);
          ly[ly.length - 1] = Math.min(ly[ly.length - 1], TOP + H - 14);
          for (let i = ly.length - 2; i >= 0; i--) ly[i] = Math.min(ly[i], ly[i + 1] - SPACE);
          const MX = (SX + TX) / 2;
          const ribbon = g => `M${SX} ${g.s0} C${MX} ${g.s0} ${MX} ${g.t0} ${TX} ${g.t0} L${TX} ${g.t1} C${MX} ${g.t1} ${MX} ${g.s1} ${SX} ${g.s1}Z`;

          const CSS = `
            .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1640px; }
            .${P} .${P}-h .u-em { color: var(--u-ink-3); transition: color .6s; }
            .${P}[data-step="3"] .${P}-h .u-em { color: var(--u-green); }
            .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 30px; line-height: 1.3;
              color: var(--u-ink-2); white-space: nowrap; }
            .${P}-lede b { font-weight: 400; color: var(--u-ink); }
            .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
            .${P}-src-n { position: absolute; left: var(--u-mx); width: 232px; top: 556px; margin: 0; }
            .${P}-src-n b { display: block; font: 400 88px/1 var(--display); letter-spacing: -0.04em; color: var(--u-ink);
              font-variant-numeric: tabular-nums; }
            .${P}-src-n span { display: block; margin-top: 14px; font: 400 18px/1.4 var(--mono); letter-spacing: .1em;
              text-transform: uppercase; color: var(--u-purple-ink); }
            .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
            .${P}-bar { fill: var(--u-purple); }
            .${P}-bar.k-yes { opacity: 0; transition: opacity .5s; }
            .${P}[data-step="3"] .${P}-bar.k-yes { fill: var(--u-green); opacity: 1; }
            .${P}-r { fill: var(--u-purple); fill-opacity: .16; transform-box: fill-box; transform-origin: left center;
              transition: fill .5s, fill-opacity .5s, opacity .5s; }
            .${P}-go .${P}-r { animation: ${P}-grow 1.1s cubic-bezier(.2,.9,.2,1) both; animation-delay: var(--d, 0s); }
            @keyframes ${P}-grow { from { transform: scaleX(0); } to { transform: none; } }
            .${P}-r.on.k-sys { fill: var(--u-muted); fill-opacity: .7; }
            .${P}-r.on.k-wait { fill: url(#${P}-hatch); fill-opacity: 1; }
            .${P}-r.on.k-no { fill: var(--u-ink-3); fill-opacity: .5; }
            .${P}-r.on.k-yes { fill: var(--u-green); fill-opacity: 1; }
            .${P}-hb { fill: var(--u-canvas); } .${P}-hs { fill: var(--u-ink-3); }
            .${P}-node, .${P}-lab { opacity: 0; transition: opacity .45s .15s; }
            .${P}-node.on, .${P}-lab.on { opacity: 1; }
            .${P}-node.k-sys { fill: var(--u-ink-3); } .${P}-node.k-wait { fill: var(--u-muted); stroke: var(--u-ink-3); stroke-width: 1.5; }
            .${P}-node.k-no { fill: var(--u-ink-2); } .${P}-node.k-yes { fill: var(--u-green); }
            .${P}-lab path { fill: none; stroke: var(--u-ink-3); stroke-width: 1.5; }
            .${P}-lab text { font-family: var(--sans); fill: var(--u-ink); }
            .${P}-lab .g { font: 400 20px/1 var(--mono); fill: var(--u-ink-2); }
            .${P}-lab .n { font: 400 30px/1 var(--display); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
            .${P}-lab .w { font: 400 22px/1 var(--sans); }
            .${P}-lab .t { font: 400 18px/1 var(--mono); fill: var(--u-ink-2); }
            .${P}-lab.k-yes .g, .${P}-lab.k-yes .n, .${P}-lab.k-yes .w { fill: var(--u-green-ink); }
            .${P}[data-step="3"] .${P}-r:not(.k-yes), .${P}[data-step="3"] .${P}-node:not(.k-yes),
            .${P}[data-step="3"] .${P}-lab:not(.k-yes) { opacity: .5; }
            .${P}-call { position: absolute; left: 1488px; top: 404px; width: 368px; box-sizing: border-box; padding: 24px 28px;
              border: var(--u-stroke) solid var(--u-purple); border-radius: var(--u-r); transition: border-color .4s; }
            .${P}-call.yes { border-color: var(--u-green); }
            .${P}-call .k { margin: 0; font: 400 16px/1.3 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-3); }
            .${P}-call .big { display: block; margin-top: 10px; font: 400 76px/1.12 var(--display); letter-spacing: -0.04em;
              font-variant-numeric: tabular-nums; color: var(--u-ink); }
            .${P}-call .sh { display: block; margin-top: 10px; font: 400 20px/1.2 var(--mono); letter-spacing: .06em; color: var(--u-ink-3); }
            .${P}-call .two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
            .${P}-call .two .big { font-size: 60px; }
            .${P}-call p.l { margin: 14px 0 0; font-size: 24px; line-height: 1.3; color: var(--u-ink); }
            .${P}-call p.s { margin: 10px 0 0; font: 400 17px/1.4 var(--mono); color: var(--u-ink-2); }
            .${P}-call.yes .big { color: var(--u-green-ink); }
            .${P}-call code { display: block; margin-top: 16px; padding: 8px 12px; border: 1.5px solid var(--u-rule); border-radius: 8px;
              font: 400 15px/1.3 var(--mono); color: var(--u-ink); white-space: nowrap; }
            .${P}-src { position: absolute; left: var(--u-mx); top: 912px; margin: 0; font: 400 16px/1.5 var(--mono);
              letter-spacing: .08em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
            .${P}-src b { font-weight: 400; color: var(--u-ink); }
            .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
            @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
          `;
          if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

          const ribbons = ROWS.map((r, i) => s("path", { d: ribbon(geo[i]), class: `${P}-r k-${r[2]}`, "data-s": r[3], "--d": `${(i % 3) * 0.08}s` }));
          const nodes = ROWS.map((r, i) => s("rect", { x: TX, y: geo[i].t0, width: NW, height: geo[i].t1 - geo[i].t0, rx: 2, class: `${P}-node k-${r[2]}`, "data-s": r[3] }));
          const labs = ROWS.map((r, i) => {
            const c = (geo[i].t0 + geo[i].t1) / 2, y = ly[i];
            return s("g", { class: `${P}-lab k-${r[2]}`, "data-s": r[3] },
              s("path", { d: `M${TX + NW + 4} ${c} C${TX + 38} ${c} ${TX + 34} ${y - 9} ${LX - 6} ${y - 9}` }),
              s("text", { x: LX, y },
                s("tspan", { class: "g" }, GLYPH[r[2]]),
                s("tspan", { class: "n", dx: 10 }, fmt(r[1])),
                s("tspan", { class: "w", dx: 12 }, r[4])),
              s("text", { class: "t", x: LX + 26, y: y + 26 }, r[5]));
          });
          const bars = [s("rect", { x: SX0, y: TOP, width: SX - SX0, height: H, class: `${P}-bar` }),
            s("rect", { x: SX0, y: geo[0].s0, width: SX - SX0, height: geo[0].s1 - geo[0].s0, class: `${P}-bar k-yes` })];
          const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
            s("defs", {}, s("pattern", { id: `${P}-hatch`, width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" },
              s("rect", { width: 10, height: 10, class: `${P}-hb` }), s("rect", { width: 3, height: 10, class: `${P}-hs` }))),
            ribbons, bars, nodes, labs);

          const call = h("div", { class: `${P}-call`, "aria-live": "polite" });
          const fact = (big, share) => h("div", {}, h("b", { class: "big" }, big), h("span", { class: "sh" }, share));
          const CALL = [
            () => ["", [h("p", { class: "k" }, "Where did they go?"), fact(String(ROWS.length), "adoption states"),
              h("p", { class: "l" }, "each delivered output ends in exactly one"),
              h("p", { class: "s" }, "requests, staged previews and failed handlers are never counted as delivered")]],
            () => ["", [h("p", { class: "k" }, "Accepted, no person asked"), fact(fmt(SYS), `${pct(SYS)} of delivered`),
              h("p", { class: "l" }, "by rule at delivery, by a bot, or bookkeeping"),
              h("p", { class: "s" }, "delivery itself was the decision")]],
            () => ["", [h("p", { class: "k" }, "No answer \u00b7 rejected"),
              h("div", { class: "two" }, fact(fmt(WAIT), `${pct(WAIT)} no answer`), fact(fmt(NO), `${pct(NO)} rejected`)),
              h("p", { class: "l" }, "missing evidence is unknown, never zero"),
              h("p", { class: "s" }, "pending or no evidence yet; closed, unmerged or reversed")]],
            () => ["yes", [h("p", { class: "k" }, "Adopted by a person"), fact(fmt(YES), `${pct(YES)} of delivered`),
              h("p", { class: "l" }, "the only adoption that counts as value"),
              h("p", { class: "s" }, `${fmt(YES)} of the ${fmt(OPEN)} not settled by rule: ${((YES * 100) / OPEN).toFixed(1)}%`),
              h("p", { class: "s" }, `pull requests fared best: ${PR[0]} of ${PR[1]} merged by a person`),
              h("code", {}, "gh aw logs --adoption --json")]],
          ];

          const evBtn = window.CracktroDeck.evidence({
            kind: "markdown",
            title: "Only a person's adoption counts toward value",
            file: "docs/src/content/docs/reference/delivery-adoption.md",
            first: 85,
            lines: [
              "Other registered publications, mutations, and delegations can explicitly adopt",
              "at delivery when their rule permits it. Such records carry",
              "`acceptance_kind: \"fallback_delivery\"` and `human_verified: false`; they are not",
              "human approvals. Supported effect adapters can subsequently observe retention or",
              "reversal. Other proposal types retain pending/unobserved coverage until their",
              "provider adapter is implemented.",
              "",
              "Summaries separate `accepted_human`, `accepted_automation`, and",
              "`accepted_delivery_fallback`. Value attribution counts only `explicit_human`",
              "adoption.",
            ],
            mark: [92, 93],
            note: "Delivery and adoption are separate facts; of every accepted kind, only a person's explicit decision feeds attributed value.",
            href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/delivery-adoption.md?plain=1#L85-L94",
          });

          const root = frame(`u-evidence ${P}`, eyebrow("Evidence \u00b7 delivered is not adopted"),
            h("h2", { class: `u-h u-h-s ${P}-h` }, `Of ${fmt(DELIVERED)} delivered outputs,`, h("br"),
              h("span", { class: "u-em" }, "only 3 in 100 were adopted by a person.")),
            h("p", { class: `${P}-lede` }, h("b", {}, "Delivered"), " means an agent's output was applied. ",
              h("b", {}, "Adopted"), " means a person said yes."),
            h("div", { class: `${P}-ev` }, evBtn),
            h("p", { class: `${P}-src-n` }, h("b", {}, fmt(DELIVERED)), h("span", {}, "outputs delivered by gh-aw's own workflows")),
            svg, call,
            h("p", { class: `${P}-src` },
              h("b", {}, "Measured"), " \u00b7 github/gh-aw Metrics Collector lifecycle ledger (metrics/lifecycle.json) \u00b7 snapshot 7 Dec 2026",
              h("br"), `${fmt(DELIVERED)} retained deliveries, 17 Nov \u2013 3 Dec 2026 \u00b7 partial coverage: 841 runs unavailable, counted as unknown`));
          const slideEl = root.firstChild;
          const marked = [...ribbons, ...nodes, ...labs];

          let step = 0;
          const apply = () => {
            slideEl.dataset.step = String(step);
            for (const n of marked) n.classList.toggle("on", +n.getAttribute("data-s") <= step);
            const [kind, kids] = CALL[step]();
            call.className = `${P}-call${kind ? " " + kind : ""}`;
            call.replaceChildren(...kids);
          };
          const show = (n, inst, grow) => {
            step = n;
            slideEl.classList.toggle(`${P}-inst`, !!inst);
            if (grow) {
              slideEl.classList.remove(`${P}-go`);
              void slideEl.getBoundingClientRect();
              if (!inst) slideEl.classList.add(`${P}-go`);
            }
            apply();
            if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
          };
          const SAY = [
            `Measured on github/gh-aw, snapshot 7 December 2026: one purple bar of ${fmt(DELIVERED)} outputs delivered by gh-aw's own workflows over two weeks splits into seven pale purple ribbons, one per adoption state. Delivered means an agent's output was applied; adopted means a person said yes.`,
            `${fmt(SYS)} outputs, ${pct(SYS)}, turn grey: accepted with no person asked. 2,972 accepted at delivery (comments, reviews, labels), 842 not applicable bookkeeping, 11 bot merges or legacy records.`,
            `${fmt(WAIT)} outputs, ${pct(WAIT)}, are hatched: 65 pending and 717 unknown, with no evidence yet; unknown is not zero. ${fmt(NO)}, ${pct(NO)}, were rejected: closed, unmerged or reversed.`,
            `Peak: everything else dims; one thin green ribbon remains. ${fmt(YES)} outputs, ${pct(YES)}, about 3 in 100, were adopted by a person, the only adoption that counts as value; that is ${fmt(YES)} of the ${fmt(OPEN)} outputs not settled by rule. Pull requests fared best: ${PR[0]} of ${PR[1]} merged by a person. Measure it with gh aw logs --adoption --json.`,
          ];
          const st = stepper(LAST, {
            onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), o.instant || how(k, n, o) === "enter"),
            describe: k => SAY[k],
          });
          return {
            id: "delivered-is-not-adopted",
            group: "evidence",
            notes:
              `What: Every output gh-aw's own workflows delivered and still retain, ${fmt(DELIVERED)} between 17 Nov and 3 Dec 2026, followed to its adoption state in the Metrics Collector's lifecycle ledger (measured, snapshot 7 Dec 2026). Delivered means a safe output was actually applied; adoption is a separate decision.\nWhy: 2,972 were accepted at delivery (comments, reviews, labels), 842 are bookkeeping, 11 bot merges or legacy records, 782 pending or with no evidence yet, 479 rejected and ${YES} (${pct(YES)}) adopted by a person; pull requests did best, ${PR[0]} of ${PR[1]} merged by a person. Only that human yes counts toward value.\nWhen: Closes the evidence band before the finale. Build delivered, then automatic acceptance, unknown and rejected, and land the Peak on the green ribbon. Coverage is partial (841 runs unavailable): unknown is not zero.`,
            el: root,
            ...st,
          };
        })(),

        finale,
      ];
    },
  });
})();
