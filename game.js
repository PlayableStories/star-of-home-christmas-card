/*
  STAR OF HOME: a Christmas card from Into Storymode
  Follow the stars. Each one plays the next bar of "Silent Night". Every four
  become something that means home, up in the sky, while the player carries on.
  The last six build a door.

  Where to change things:
    TUNING   speed of the song and the pauses
    SONG     the notes
    OBJECTS  the things the stars turn into (add one here, no other code needed)
    startGame, at the bottom, runs the story from start to finish.
*/

let hsMuted = false; // remembered when the player taps "Play again"

const hsGame = (() => {
  const TUNING = {
    bpm: 92,           // speed of the song
    idleHint: 2500,    // ms of silence before a star calls to the player
    ahead: 2,          // how many bars the player may tap ahead of the song
    drift: 1300,       // stars gliding into place
    draw: 1000,        // lines drawing the object
    gesture: 2000,     // the object's small movement
    messageHold: 5000, // before a tap can move on from the message
    messageAuto: 11000 // moves on by itself
  };
  const MESSAGE = "However far you are, you can always find a home.";

  // "Silent Night", Franz Xaver Gruber (public domain). One bar per star.
  // [note, beats], the chord under it, and how full the harmony is (0 to 3).
  const bar = (notes, chord, full) => ({ notes: notes.split(" ").map(n => { const [k, b] = n.split(":"); return [k, +b]; }), chord, full });
  const VERSE = full => [
    bar("A4:2 A4:1", "F", full), bar("C5:1.5 B4:.5 A4:1", "F", full), bar("G4:1.5 A4:.5 G4:1", "C", full), bar("E4:3", "C", full)
  ];
  const SONG = [
    bar("G4:1.5 A4:.5 G4:1", "C", 0), bar("E4:3", "C", 0), bar("G4:1.5 A4:.5 G4:1", "C", 0), bar("E4:3", "C", 0),
    bar("D5:2 D5:1", "G", 0), bar("B4:3", "G", 0), bar("C5:2 C5:1", "C", 0), bar("G4:3", "C", 0),
    ...VERSE(1),
    ...VERSE(2),
    // From here the stars build the door
    bar("D5:2 D5:1", "G7", 3), bar("F5:1.5 D5:.5 B4:1", "G7", 3), bar("C5:3", "C", 3), bar("E5:3", "C", 3),
    bar("C5:1 G4:1 E4:1", "C", 3), bar("G4:1.5 F4:.5 D4:1", "G7", 3) // the last note is missing on purpose
  ];
  const DOOR_BARS = 6;
  const LAST = bar("C4:6", "C", 4); // played by taking the hand
  const CHORDS = {
    C: ["C3", "E3", "G3"], F: ["F2", "A3", "C4"], G: ["G2", "B3", "D4"], G7: ["G2", "F3", "B3"]
  };

  // ---------- The things the stars become ----------
  // Drawn in a 200 x 200 box. "stars" are the four places the chosen stars fly to.
  // lines: the constellation. warm: the solid version seen inside the room.
  // move(el, t): the small gesture, t runs 0 to 1. el(name) finds data-p="name".
  const dot = (x, y) => `<use href="#hs-dot" x="${x}" y="${y}"/>`;
  const swell = t => Math.sin(Math.PI * Math.min(1, Math.max(0, t)));

  const OX_BODY = "M66 66 C74 50 88 42 104 44 C128 50 150 50 170 56 C184 60 188 74 186 92 C184 106 180 112 179 122 L178 156 L164 156 L161 124 C146 132 126 132 112 126 L110 156 L96 156 L92 122 C80 118 72 110 68 98";
  const OX_HEAD = "M66 66 C60 60 50 60 44 66 C38 76 30 88 24 98 C20 106 26 113 36 112 C46 111 60 106 68 98";
  const OX_HORNS = "M45 65 C32 62 22 50 26 30 M60 61 C70 52 74 38 64 24";
  const POT = "M58 100 C58 76 76 70 100 70 C124 70 142 76 142 100 C146 136 126 152 100 152 C74 152 54 136 58 100Z";
  const POT_SPOUT = "M57 126 C32 124 36 96 16 82 L27 74 C46 82 46 98 58 102";
  const POT_HANDLE = "M141 90 C182 72 190 130 139 134";
  const pageCurve = (k, lift) => {
    const x = 100 + 80 * k, y = 64 - lift;
    return `M100 74 C${100 + 22 * k} ${58 - lift} ${100 + 56 * k} ${56 - lift} ${x} ${y} L${x} ${y + 72} C${100 + 56 * k} ${128 - lift} ${100 + 22 * k} ${130 - lift * .5} 100 146`;
  };

  const OBJECTS = [
    {
      id: "ox", name: "An ox", group: "company", shape: "wide", room: "floor",
      stars: [[26, 30], [104, 44], [186, 76], [103, 156]],
      lines: `<path d="${OX_BODY}"/><path d="M186 76 C196 92 194 106 191 120 M191 120 l-4 10 M191 120 l4 9"/>
        <path d="M122 128 L123 150 M150 130 L150 150" opacity=".5"/>
        <g data-p="head"><path d="${OX_HEAD}"/><path d="${OX_HORNS}"/>
          <path d="M68 68 C78 64 84 70 86 78 C78 82 70 78 66 72"/><path d="M46 80 l3 2"/><path d="M28 102 l4 1"/>${dot(26, 30)}</g>
        <g data-p="breath" opacity="0"><path d="M16 116 c-8 2 -12 8 -20 6 M18 124 c-6 4 -8 10 -16 10"/></g>
        ${dot(104, 44)}${dot(186, 76)}${dot(103, 156)}`,
      warm: `<path fill="#6b3d22" d="M120 120 h14 l-1 34 h-11z M146 120 h13 l-1 34 h-11z"/>
        <path fill="#8a5230" d="${OX_BODY}Z"/><path fill="none" stroke="#8a5230" stroke-width="5" d="M185 76 C196 92 194 106 191 124"/>
        <path fill="none" stroke="#4a2616" stroke-width="7" d="${OX_HORNS}"/><path fill="#9c6039" d="${OX_HEAD}Z"/>
        <path fill="#7a4526" d="M66 68 C78 64 84 70 86 78 C78 82 70 78 66 72Z"/><circle cx="47" cy="81" r="3.4" fill="#3a1f12"/>
        <path fill="#d9a477" d="M24 98 C20 106 26 113 36 112 C42 111 42 100 34 96Z"/>`,
      move(el, t) {
        const s = swell(t);
        el("head").setAttribute("transform", `rotate(${-13 * s} 70 82)`);
        const b = Math.min(1, Math.max(0, (t - .3) / .6));
        el("breath").setAttribute("opacity", swell(b) * .9);
        el("breath").setAttribute("transform", `translate(${8 - 14 * b} ${12 - 6 * b})`);
      }
    },
    {
      id: "teapot", name: "A teapot", group: "warmth", shape: "compact", room: "shelfLeft",
      stars: [[100, 54], [20, 78], [172, 104], [100, 152]],
      lines: `<path d="${POT}"/><path d="M68 77 C74 58 126 58 132 77"/><path d="${POT_SPOUT}"/><path d="${POT_HANDLE}"/>
        <path d="M80 151 L77 160 L123 160 L120 151"/>
        <g data-p="steam" opacity="0"><path d="M18 64 c-8 -10 8 -16 0 -28 c-6 -9 4 -14 2 -22"/><path d="M32 58 c-6 -9 7 -14 1 -24"/></g>
        ${dot(100, 54)}${dot(20, 78)}${dot(172, 104)}${dot(100, 152)}`,
      warm: `<path fill="none" stroke="#a8452f" stroke-width="10" d="${POT_HANDLE}"/><path fill="#a8452f" d="${POT_SPOUT}Z"/>
        <path fill="#a8452f" d="M78 146 h44 l4 16 h-52z"/><path fill="#bf5638" d="${POT}"/>
        <path fill="#cf6a47" d="M68 77 C74 58 126 58 132 77Z"/><circle cx="100" cy="56" r="8" fill="#cf6a47"/>
        <path fill="none" stroke="#f2b98c" stroke-width="5" d="M70 100 C70 90 76 85 84 83"/>`,
      move(el, t) {
        el("steam").setAttribute("opacity", swell(t));
        el("steam").setAttribute("transform", `translate(0 ${10 - 18 * t})`);
      }
    },
    {
      id: "book", name: "An open book", group: "time", shape: "wide", room: "shelfRight",
      stars: [[20, 64], [180, 64], [180, 136], [20, 136]],
      lines: `<path d="${pageCurve(-1, 0)}"/><path d="${pageCurve(1, 0)}"/><path d="M100 74 L100 146"/>
        <path d="M14 72 L14 146 C46 138 82 140 100 154 C118 140 154 138 186 146 L186 72" opacity=".6"/>
        <path d="M36 80 C52 77 70 79 84 86 M36 94 C52 91 70 93 84 100 M36 108 C52 105 66 107 74 111" opacity=".55"/>
        <path d="M116 86 C130 79 148 77 164 80 M116 100 C130 93 148 91 164 94" opacity=".55"/>
        <path data-p="page" d="${pageCurve(1, 0)}" opacity="0"/>
        ${dot(20, 64)}${dot(180, 64)}${dot(180, 136)}${dot(20, 136)}`,
      warm: `<path fill="#3f5a63" d="M12 70 L12 148 C46 140 82 142 100 156 C118 142 154 140 188 148 L188 70Z"/>
        <path fill="#fff3d9" d="${pageCurve(-1, 0)}Z"/><path fill="#ffe8bf" d="${pageCurve(1, 0)}Z"/>
        <path fill="none" stroke="#c9a06a" stroke-width="4" d="M36 82 C52 79 70 81 84 88 M36 100 C52 97 70 99 84 106 M116 88 C130 81 148 79 164 82 M116 106 C130 99 148 97 164 100"/>`,
      move(el, t) {
        const p = el("page"), k = Math.cos(Math.PI * Math.min(1, t / .85));
        p.setAttribute("d", pageCurve(k, 26 * (1 - k * k)));
        p.setAttribute("opacity", t <= 0 || t >= 1 ? 0 : 1);
      }
    },
    {
      id: "candle", name: "A candle", group: "warmth", shape: "tall", room: "top",
      stars: [[100, 20], [84, 70], [56, 144], [144, 144]],
      lines: `<circle data-p="glow" cx="100" cy="40" r="46" fill="url(#hs-halo)" stroke="none" opacity="0"/>
        <path d="M84 70 C90 64 110 64 116 70 L116 142 M84 70 L84 142"/><path d="M92 68 C92 80 96 90 98 82 C100 76 104 82 108 68" opacity=".6"/>
        <path d="M56 144 C60 164 140 164 144 144Z"/><path d="M144 146 C168 138 168 166 138 156"/><path d="M100 66 L100 56"/>
        <g data-p="flame"><path d="M100 20 C112 36 114 52 100 56 C86 52 88 36 100 20Z"/>${dot(100, 20)}</g>
        ${dot(84, 70)}${dot(56, 144)}${dot(144, 144)}`,
      warm: `<path fill="none" stroke="#5b6f63" stroke-width="7" d="M142 146 C166 138 166 166 136 156"/><path fill="#5b6f63" d="M56 144 C60 164 140 164 144 144Z"/>
        <path fill="#fff7e6" d="M84 70 C90 64 110 64 116 70 L116 144 L84 144Z"/><path stroke="#54291a" stroke-width="4" d="M100 66 L100 54"/>
        <path fill="#e8622c" d="M100 14 C114 34 116 54 100 58 C84 54 86 34 100 14Z"/><path fill="#fff3c0" d="M100 34 C106 44 106 54 100 56 C94 54 94 44 100 34Z"/>`,
      move(el, t) {
        const f = 1 - t;
        el("glow").setAttribute("opacity", Math.min(1, t * 2.5));
        el("flame").setAttribute("transform", `translate(100 56) skewX(${9 * f * Math.sin(t * 19)}) scale(1 ${1 + .16 * f * Math.sin(t * 27)}) translate(-100 -56)`);
      }
    }
  ];
  // Phase 2 will choose by the shape of the player's stars and by what they've already seen.
  const chooseObject = found => OBJECTS.find(o => !found.includes(o)) || OBJECTS[0];

  // Where each constellation stays in the sky [x, y], and where each thing goes in the room [x, y, size]
  const SKY = [[14, 16], [160, 24], [34, 122], [180, 116]], SKY_SIZE = .68;
  const ROOM = { floor: [78, 362, .5], shelfLeft: [84, 192, .31], shelfRight: [134, 194, .31], top: [85, 134, .33] };

  // ---------- Sound ----------
  function makeSound() {
    const AC = window.AudioContext || window.webkitAudioContext;
    let ctx = null, master, bus;
    const semis = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    const freq = n => 440 * 2 ** ((semis[n[0]] + 12 * (+n[1] + 1) - 69) / 12);
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = hsMuted ? 0 : .8;
      const squash = ctx.createDynamicsCompressor();
      master.connect(squash).connect(ctx.destination);
      bus = ctx.createGain();
      bus.connect(master);
      const echo = ctx.createDelay(1), back = ctx.createGain(), wet = ctx.createGain(), soft = ctx.createBiquadFilter();
      echo.delayTime.value = .34; back.gain.value = .32; wet.gain.value = .22;
      soft.type = "lowpass"; soft.frequency.value = 1800;
      bus.connect(echo); echo.connect(soft); soft.connect(back).connect(echo); soft.connect(wet).connect(master);
    } catch (e) { ctx = null; } // no sound available: the game still works

    function tone(f, at, len, level, attack, type) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, at);
      g.gain.exponentialRampToValueAtTime(level, at + attack);
      g.gain.exponentialRampToValueAtTime(.0001, at + attack + len);
      o.connect(g).connect(bus);
      o.start(at); o.stop(at + attack + len + .05);
    }
    // Music box: a pure note, a quiet octave, and a tiny bright "tink" at the start
    function bell(n, at, len, level) {
      const f = freq(n), ring = Math.max(1.3, len * 1.5);
      tone(f, at, ring, level, .006);
      tone(f * 2, at, ring * .6, level * .28, .005);
      tone(f * 4.02, at, .22, level * .1, .003);
    }
    return {
      phrase(ph, delay) {
        const line = ph.full; // 4 is the very last note
        if (!ctx) return;
        ctx.resume();
        const beat = 60 / TUNING.bpm, t0 = ctx.currentTime + .02 + delay;
        let t = t0;
        for (const [n, b] of ph.notes) { bell(n, t, b * beat, .3); t += b * beat; }
        const notes = CHORDS[ph.chord], hang = line === 4 ? 6 : ph === SONG[SONG.length - 1] ? 6 : (t - t0) * 1.25;
        if (line >= 1) tone(freq(notes[0]), t0, hang, .13, .05, "triangle");
        if (line >= 2) notes.slice(1).forEach((n, i) => tone(freq(n), t0 + .04 * i, hang, line === 4 ? .1 : .05, .18));
        if (line === 4) ["C2", "G4", "E5"].forEach((n, i) => tone(freq(n), t0 + .12 * i, 6, i ? .06 : .14, .12));
      },
      hum(n) { // a star calling quietly
        if (!ctx || ctx.state !== "running") return;
        tone(freq(n), ctx.currentTime + .02, 1.4, .045, .5);
      },
      mute(m) { if (ctx) master.gain.setTargetAtTime(m ? 0 : .8, ctx.currentTime, .05); },
      sleep(s) { if (ctx && ctx.state !== "closed") s ? ctx.suspend() : ctx.resume(); },
      close() { if (ctx && ctx.state !== "closed") ctx.close(); }
    };
  }

  // ---------- Pictures ----------
  const CSS = `
    .hs-root { position:absolute; inset:0; background:#0b1230; overflow:hidden; user-select:none; -webkit-user-select:none; }
    .hs-svg { position:absolute; inset:0; width:100%; height:100%; display:block; touch-action:manipulation; }
    .hs-line { fill:none; stroke:#fdf3df; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
    .hs-tap { cursor:pointer; outline:none; -webkit-tap-highlight-color:transparent; }
    .hs-tap .hs-ring { opacity:0; }
    .hs-tap:focus-visible .hs-ring { opacity:1; }
    .hs-off { pointer-events:none; }
    .hs-tw { animation:hs-tw 4s ease-in-out infinite; }
    @keyframes hs-tw { 50% { opacity:.25; } }
    .hs-mute { position:absolute; right:4px; top:4px; width:44px; height:44px; padding:11px; border:0; border-radius:50%;
      background:none; color:#fdf3df; opacity:.65; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .hs-mute:focus-visible { outline:2px solid #fdf3df; outline-offset:-4px; }
    .hs-mute svg { display:block; width:22px; height:22px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
    .hs-msg { position:absolute; inset:0; display:grid; place-items:center; padding:28px; opacity:0; pointer-events:none; text-align:center; }
    .hs-msg p { margin:0; max-width:13em; color:#4a2413; font:600 clamp(26px,8vw,38px)/1.28 Fraunces, Georgia, serif; text-wrap:balance; }
    .hs-sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
  `;

  // The picture always contains this area; wider or taller stages simply show more sky.
  const W = 340, H = 540;
  const DOOR = { x: 70, y: 132, w: 200, h: 344 };

  // Someone at the door: turned a little towards us, one arm held out, palm up.
  const PERSON = `
    <g data-p="person">
      <path d="M208 418 L208 474 H230 L233 424 L238 474 H260 L257 414Z" fill="#40201a"/>
      <path d="M197 432 C193 392 190 356 194 330 C197 304 209 291 228 290 C249 290 261 304 264 332 C268 364 268 400 268 432 C244 440 218 440 197 432Z"/>
      <path d="M212 262 h24 l3 34 h-30z"/>
      <ellipse cx="223" cy="252" rx="18.5" ry="21" transform="rotate(-10 223 252)"/>
      <path d="M204 251 C199 230 212 220 228 223 C246 226 251 244 244 263 C240 272 236 270 237 260 C238 248 230 240 218 241 C211 242 207 246 204 251Z" fill="#40201a"/>
      <path d="M203 284 C206 272 214 275 224 276 C236 276 243 270 247 281 C250 292 240 298 226 298 C212 298 201 295 203 284Z" fill="#b8492e"/>
      <path d="M232 292 C240 304 242 322 240 340 L227 341 C229 324 226 308 219 297Z" fill="#a33e27"/>
    </g>`;

  function scene(rand) {
    let sky = "";
    for (let i = 0; i < 190; i++) {
      const x = -430 + rand() * 1200, y = -160 + rand() * 640, r = .4 + rand() * .9;
      sky += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" opacity="${(.2 + rand() * .45).toFixed(2)}"` +
        (i % 5 ? "" : ` class="hs-tw" style="animation-delay:${(-rand() * 4).toFixed(1)}s"`) + "/>";
    }
    const D = DOOR;
    return `
    <defs>
      <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080d24"/><stop offset=".62" stop-color="#14204a"/><stop offset="1" stop-color="#2a3a6b"/></linearGradient>
      <radialGradient id="hs-halo"><stop offset="0" stop-color="#fff8e6" stop-opacity=".75"/><stop offset=".35" stop-color="#fdf0d0" stop-opacity=".22"/><stop offset="1" stop-color="#fdf0d0" stop-opacity="0"/></radialGradient>
      <radialGradient id="hs-room" cx=".62" cy=".42" r=".85"><stop offset="0" stop-color="#fff0c4"/><stop offset=".45" stop-color="#ffcf7a"/><stop offset="1" stop-color="#ee9a45"/></radialGradient>
      <radialGradient id="hs-spill"><stop offset="0" stop-color="#ffc56b" stop-opacity=".6"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>
      <radialGradient id="hs-flood"><stop offset="0" stop-color="#fff6de"/><stop offset=".75" stop-color="#ffe3a8"/><stop offset="1" stop-color="#ffd58c" stop-opacity="0"/></radialGradient>
      <clipPath id="hs-in"><rect x="${D.x}" y="${D.y}" width="${D.w}" height="${D.h}"/></clipPath>
      <g id="hs-dot"><circle r="13" fill="url(#hs-halo)" stroke="none"/><circle r="3.2" fill="#fffaf0" stroke="none"/></g>
    </defs>
    <rect x="-900" y="-400" width="2200" height="960" fill="url(#hs-sky)"/>
    <g fill="#fdf3df">${sky}</g>
    <path d="M-900 476 C-500 440 -300 500 -60 474 C40 462 120 456 210 466 C330 480 420 446 620 470 C800 490 1000 450 1300 474 V1300 H-900Z" fill="#0d1533"/>
    <path d="M-900 520 C-400 490 -100 486 170 488 C440 490 700 520 1300 500 V1300 H-900Z" fill="#090f27"/>
    <g data-p="threads"></g>
    <g data-p="kept"></g>
    <g data-p="door" opacity="0">
      <ellipse data-p="spill" cx="170" cy="310" rx="330" ry="330" fill="url(#hs-spill)" opacity="0"/>
      <path data-p="path" d="M70 476 L270 476 L390 640 L-50 640Z" fill="#ffc56b" opacity="0"/>
      <g data-p="inside" opacity="0"><g clip-path="url(#hs-in)">
        <rect x="${D.x}" y="${D.y}" width="${D.w}" height="${D.h}" fill="url(#hs-room)"/>
        <path d="M70 428 H270 V476 H70Z" fill="#c9742f" opacity=".55"/>
        <path d="M84 242 H188 M90 187 H146" stroke="#8a4b22" stroke-width="5" stroke-linecap="round"/>
        <g data-p="things"></g>
        <g fill="#54291a">${PERSON}</g>
      </g></g>
      <g data-p="frame" class="hs-line"></g>
      <g data-p="leaf"></g>
      <g data-p="hand" class="hs-tap hs-off" role="button" aria-label="Take the hand" opacity="0">
        <circle data-p="handhit" cx="130" cy="334" r="46" fill="transparent"/>
        <circle class="hs-ring" cx="130" cy="334" r="42" fill="none" stroke="#54291a" stroke-width="2.5"/>
        <path d="M212 304 C196 316 180 332 163 342" fill="none" stroke="#54291a" stroke-width="19" stroke-linecap="round"/>
        <path fill="#6d3823" d="M172 330 C164 326 156 327 149 331 C143 326 136 319 130 319 C125 320 126 326 130 331 L135 338
          C124 338 110 336 101 336 C95 336 94 342 100 343 L121 346 C112 346 103 346 98 347 C93 348 94 353 99 353 L122 353
          C115 354 108 355 105 356 C101 358 103 362 107 361 L127 359 C122 361 118 362 117 364 C116 367 120 368 123 367
          C140 366 158 362 170 353Z"/>
        <g data-p="handstar"><circle r="34" fill="url(#hs-halo)"/><circle r="5" fill="#fffdf5"/></g>
      </g>
    </g>
    <g data-p="stars"></g>
    <circle data-p="flood" cx="130" cy="325" r="0" fill="url(#hs-flood)"/>`;
  }

  // ---------- The game ----------
  return function run(stage, cardComplete) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const NS = "http://www.w3.org/2000/svg";
    const sound = makeSound();
    let dead = false, raf = 0, scale = 1, byKey = false;

    const style = document.createElement("style");
    style.textContent = CSS;
    const root = document.createElement("div");
    root.className = "hs-root";
    root.innerHTML = `<svg class="hs-svg" xmlns="${NS}" role="group" aria-label="A night sky full of stars">${scene(Math.random)}</svg>
      <div class="hs-msg"><p></p></div>
      <button class="hs-mute" type="button"></button>
      <div class="hs-sr" aria-live="polite"></div>`;
    stage.append(style, root);
    const svg = root.querySelector("svg");
    const part = n => svg.querySelector(`[data-p="${n}"]`);
    const say = t => { root.querySelector(".hs-sr").textContent = t; };
    const add = (parent, tag, attrs) => {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      parent.append(e);
      return e;
    };

    // --- Time: one loop drives every movement, so stopping it stops everything ---
    const jobs = new Set();
    const ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    function loop(now) {
      for (const j of [...jobs]) j(now);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    // Runs fn(0 to 1). With reduced motion, movement jumps to the end; fades (fade = true) still play.
    function tween(ms, fn, fade) {
      return new Promise(done => {
        const skip = reduce && !fade, from = performance.now();
        fn(skip ? 1 : 0);
        const job = now => {
          const t = Math.min(1, Math.max(0, (now - from) / (skip ? Math.min(ms, 300) : ms)));
          if (!skip) fn(ease(t));
          if (t === 1) { jobs.delete(job); done(); }
        };
        jobs.add(job);
      });
    }
    const wait = ms => ms > 0 ? tween(ms, () => {}, true) : Promise.resolve();
    const fade = (el, to, ms) => {
      const from = +(el.getAttribute("opacity") ?? 1);
      return tween(ms, t => el.setAttribute("opacity", from + (to - from) * t), true);
    };

    // --- Fit any screen ---
    function fit() {
      const w = stage.clientWidth || W, h = stage.clientHeight || H;
      scale = Math.min(w / W, h / H);
      const vw = w / scale, vh = h / scale;
      svg.setAttribute("viewBox", `${(W - vw) / 2} ${(H - vh) / 2} ${vw} ${vh}`);
      svg.querySelectorAll(".hs-hit").forEach(c => c.setAttribute("r", hit()));
      part("handhit").setAttribute("r", Math.max(46, 46 / scale));
    }
    const hit = () => Math.min(31, Math.max(24, 22.5 / scale)); // at least 44px across
    const sizer = new ResizeObserver(fit);
    sizer.observe(stage);

    // --- Mute, and going quiet when the player switches app ---
    const muteBtn = root.querySelector(".hs-mute");
    function drawMute() {
      muteBtn.setAttribute("aria-label", hsMuted ? "Turn sound on" : "Turn sound off");
      muteBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="${hsMuted ? "M17 9l5 6M22 9l-5 6" : "M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"}"/></svg>`;
    }
    drawMute();
    muteBtn.addEventListener("click", () => { hsMuted = !hsMuted; sound.mute(hsMuted); drawMute(); });
    const onHide = () => sound.sleep(document.hidden);
    document.addEventListener("visibilitychange", onHide);

    // Tap, click or keyboard on an SVG shape
    function onPress(el, fn) {
      el.addEventListener("pointerdown", e => { if (e.button) return; e.preventDefault(); byKey = false; fn(); });
      el.addEventListener("click", e => { if (e.detail === 0) fn(); }); // screen readers
      el.addEventListener("keydown", e => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault(); if (e.repeat) return; byKey = true; fn();
      });
    }

    // --- The song: each phrase waits for the one before it ---
    const beat = 60000 / TUNING.bpm;
    let songStart = 0, songEnd = 0, starts = [];
    const canPlay = () => starts.filter(t => t > performance.now()).length < TUNING.ahead;
    function play(ph) {
      const now = performance.now();
      songStart = Math.max(now, songEnd);
      songEnd = songStart + ph.notes.reduce((s, n) => s + n[1], 0) * beat;
      starts = [...starts.slice(-3), songStart];
      sound.phrase(ph, (songStart - now) / 1000);
    }

    // --- One star calling for attention ---
    let calling = null;
    function call(el, note) {
      if (calling) calling();
      if (!el) return;
      const from = performance.now();
      let hums = -1;
      const job = now => {
        const t = (now - from) / 2200, s = reduce ? .6 : swell(t % 1);
        el.setAttribute("opacity", .35 + .65 * s);
        if (!reduce) el.setAttribute("transform", `scale(${1 + .55 * s})`);
        if (Math.floor(t) > hums) { hums = Math.floor(t); if (hums < 3) sound.hum(note); }
      };
      jobs.add(job);
      calling = () => { jobs.delete(job); el.setAttribute("opacity", .3); el.setAttribute("transform", "scale(1)"); calling = null; };
    }

    // --- The sky: the player can always pick a star, whatever else is going on ---
    // Nine stars at a time. When four leave to become something, four more appear.
    // Resolves once every bar has been tapped.
    function starSong(onFour, onDoorStar) {
      return new Promise(done => {
        const layer = part("stars"), stars = [];
        let count = 0, group = [], threads = null, hints = [], idle = performance.now() + 900, last = null;

        function addStars(n) {
          while (n--) {
            let spot = null;
            for (let gap = 72; !spot; gap -= 1) for (let i = 0; i < 40 && !spot; i++) {
              const x = 30 + Math.random() * (W - 60), y = 256 + Math.random() * 200;
              if (stars.every(o => Math.hypot(o.x - x, o.y - y) > gap)) spot = [x, y];
            }
            addStar(...spot);
          }
        }
        function addStar(x, y) {
          const g = add(layer, "g", { class: "hs-tap", role: "button", tabindex: 0, "aria-label": "Star", transform: `translate(${x} ${y})`, opacity: 0 });
          g.innerHTML = `<circle class="hs-hit" r="${hit()}" fill="transparent"/><circle class="hs-ring" r="17" fill="none" stroke="#fdf3df" stroke-width="2"/>
            <g class="hs-halo" opacity=".3"><circle r="17" fill="url(#hs-halo)"/></g><circle class="hs-core" r="${2.4 + Math.random() * .9}" fill="#fff6e3"/>`;
          const s = { g, x, y, halo: g.querySelector(".hs-halo"), core: g.querySelector(".hs-core") };
          onPress(g, () => pick(s));
          fade(g, 1, 500 + Math.random() * 400);
          stars.push(s);
        }
        const near = s => stars.filter(o => !o.picked).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y));
        const watch = now => {
          if (!idle || now < idle) return;
          idle = 0;
          call(near(last || { x: W / 2, y: 350 })[0].halo, SONG[count].notes[0][0]);
        };
        const clearHints = () => { hints.forEach(h => fade(h, 0, 300).then(() => h.remove())); hints = []; };

        function pick(s) {
          if (dead || s.picked || count === SONG.length) return;
          if (!canPlay()) { // well ahead of the song: a small glimmer, so the tap isn't ignored
            if (calling) calling();
            fade(s.halo, .8, 120).then(() => s.picked || fade(s.halo, .3, 400));
            return;
          }
          if (calling) calling();
          s.picked = true;
          s.g.setAttribute("aria-disabled", "true");
          s.g.setAttribute("aria-label", "Star, singing");
          fade(s.halo, 1, 250);
          tween(420, t => { s.core.setAttribute("r", 2.6 + 1 * t + 2.4 * swell(t)); s.halo.setAttribute("transform", `scale(${1.1 + .9 * swell(t)})`); });
          play(SONG[count++]);
          idle = songEnd + TUNING.idleHint;
          clearHints();

          const next = near(s).filter(o => !o.picked)[0], doorStar = count - (SONG.length - DOOR_BARS) - 1;
          const leave = gone => { // they fly off, so their places are free again
            gone.forEach(o => { o.g.classList.add("hs-off"); o.g.removeAttribute("tabindex"); stars.splice(stars.indexOf(o), 1); });
            if (byKey && next) next.g.focus({ preventScroll: true });
          };
          if (doorStar >= 0) {
            leave([s]);
            onDoorStar(s, doorStar);
          } else {
            const prev = group[group.length - 1];
            if (!prev) threads = add(part("threads"), "g", {});
            else {
              const l = add(threads, "line", { x1: prev.x, y1: prev.y, x2: prev.x, y2: prev.y, class: "hs-line", opacity: .75 });
              tween(350, t => { l.setAttribute("x2", prev.x + (s.x - prev.x) * t); l.setAttribute("y2", prev.y + (s.y - prev.y) * t); });
            }
            group.push(s);
            if (group.length === 4) {
              const four = group, lines = threads;
              group = [];
              leave(four);
              addStars(4);
              // a breath to see the fourth star join, then they go; nobody waits for this
              wait(380).then(() => { fade(lines, 0, 500).then(() => lines.remove()); return onFour(four); });
            } else {
              hints = near(s).slice(0, 3).map(o => {
                const l = add(threads, "line", { x1: s.x, y1: s.y, x2: s.x + (o.x - s.x) * .55, y2: s.y + (o.y - s.y) * .55, class: "hs-line", opacity: 0, "stroke-dasharray": "1 6" });
                fade(l, .4, 700);
                return l;
              });
            }
          }
          last = s;
          if (count < SONG.length) return;
          jobs.delete(watch);
          stars.forEach(o => { o.g.classList.add("hs-off"); o.g.removeAttribute("tabindex"); fade(o.g, 0, 900).then(() => o.g.remove()); });
          done();
        }

        addStars(9);
        if (byKey) stars[0].g.focus({ preventScroll: true });
        jobs.add(watch);
      });
    }

    // Glide four stars to four places, choosing the pairing with the least travel
    async function gather(four, places) {
      const orders = (a) => a.length < 2 ? [a] : a.flatMap((v, i) => orders([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [v, ...r]));
      const cost = o => o.reduce((s, p, i) => s + Math.hypot(places[p][0] - four[i].x, places[p][1] - four[i].y), 0);
      const best = orders([0, 1, 2, 3]).sort((a, b) => cost(a) - cost(b))[0];
      await tween(TUNING.drift, t => four.forEach((s, i) => {
        const [x, y] = places[best[i]];
        s.g.setAttribute("transform", `translate(${s.x + (x - s.x) * t} ${s.y + (y - s.y) * t})`);
      }));
    }

    // Draw lines as if by a pen (or fade them in, with reduced motion)
    function drawLines(el, ms) {
      const paths = [...el.querySelectorAll("path")].filter(p => !p.closest('[opacity="0"]'));
      if (reduce) { el.setAttribute("opacity", 0); return fade(el, 1, 500); }
      paths.forEach(p => { p.setAttribute("pathLength", 1); p.setAttribute("stroke-dasharray", "1 1"); });
      return tween(ms, t => paths.forEach(p => p.setAttribute("stroke-dashoffset", 1 - t)))
        .then(() => paths.forEach(p => ["pathLength", "stroke-dasharray", "stroke-dashoffset"].forEach(a => p.removeAttribute(a))));
    }

    // Four stars become something, up in the sky, while the player carries on below
    async function makeObject(obj, four, slot) {
      const S = SKY_SIZE, [ox, oy] = SKY[slot % SKY.length];
      await gather(four, obj.stars.map(([x, y]) => [ox + x * S, oy + y * S]));
      const g = add(part("kept"), "g", { class: "hs-line", transform: `translate(${ox} ${oy}) scale(${S})` });
      g.style.strokeWidth = 2.7;
      g.innerHTML = obj.lines;
      four.forEach(s => s.g.remove());
      const el = n => g.querySelector(`[data-p="${n}"]`);
      await drawLines(g, TUNING.draw);
      say(obj.name + ".");
      if (reduce) return obj.move(el, 1);
      const from = performance.now(), job = now => { // steady time, so the gesture breathes naturally
        const t = Math.min(1, Math.max(0, (now - from) / TUNING.gesture));
        obj.move(el, t);
        if (t === 1) { jobs.delete(job); fade(g, .75, 800); }
      };
      jobs.add(job);
    }

    // --- The door ---
    function drawLeaf(open) { // open: 0 shut, 1 wide open towards us
      const { x, y, w, h } = DOOR, a = open * 1.95, fx = x + w * Math.cos(a), out = 30 * Math.sin(a);
      const at = (u, v) => { // a point on the leaf, in perspective
        const px = x + (fx - x) * u, top = y - out * u, bot = y + h + out * u;
        return `${px.toFixed(1)} ${(top + (bot - top) * v).toFixed(1)}`;
      };
      const box = (u1, v1, u2, v2) => `M${at(u1, v1)} L${at(u2, v1)} L${at(u2, v2)} L${at(u1, v2)}Z`;
      const [kx, ky] = at(.88, .53).split(" ");
      part("leaf").innerHTML = `<path d="${box(0, 0, 1, 1)}" fill="#1b2750"/>
        <g class="hs-line"><path d="${box(0, 0, 1, 1)}"/><path d="${box(.16, .08, .84, .42)} ${box(.16, .5, .76, .92)}" opacity=".55"/>
        <circle cx="${kx}" cy="${ky}" r="4.5"/></g>
        <path d="M${at(.5, .19)} L${at(.52, .24)} L${at(.6, .25)} L${at(.52, .26)} L${at(.5, .31)} L${at(.48, .26)} L${at(.4, .25)} L${at(.48, .24)}Z" fill="#fff3d0"/>`;
    }

    // The last six stars build it one by one: four corners, the handle, and a star to hang on it
    const landed = [];
    function doorStar(s, i) {
      const { x, y, w, h } = DOOR;
      const places = [[x, y + h], [x, y], [x + w, y], [x + w, y + h], [x + w * .88, y + h * .53], [x + w * .5, y + h * .25]];
      const [px, py] = places[i], sx = s.x, sy = s.y;
      if (i === 0) fade(part("kept"), .4, 1500);
      s.x = px; s.y = py;
      landed[i] = tween(1000, t => s.g.setAttribute("transform", `translate(${sx + (px - sx) * t} ${sy + (py - sy) * t})`)).then(() => s);
      const edge = async (a, b) => {
        await Promise.all([landed[a], landed[b]]);
        const [x1, y1] = places[a], [x2, y2] = places[b];
        const l = add(part("threads"), "line", { x1, y1, x2: x1, y2: y1, class: "hs-line" });
        await tween(600, t => { l.setAttribute("x2", x1 + (x2 - x1) * t); l.setAttribute("y2", y1 + (y2 - y1) * t); });
      };
      if (i >= 1 && i <= 3) edge(i - 1, i);
      if (i === 3) edge(3, 0);
    }

    async function openDoor(found) {
      const { x, y, w, h } = DOOR, door = part("door");
      const six = await Promise.all(landed);
      // What was gathered goes home ahead of the player
      const kept = part("kept");
      fade(kept, 0, 900);
      tween(1000, t => kept.setAttribute("transform", `translate(${50 * t} ${200 * t}) scale(${1 - .3 * t})`));
      drawLeaf(0);
      door.setAttribute("opacity", 0);
      await fade(door, 1, 700);
      part("threads").innerHTML = "";
      six.forEach(s => fade(s.g, 0, 700).then(() => s.g.remove()));
      say("A door.");

      // The room behind it
      part("things").innerHTML = found.map(o => { const [a, b, s] = ROOM[o.room]; return `<g stroke-linecap="round" transform="translate(${a} ${b}) scale(${s})">${o.warm}</g>`; }).join("");
      part("frame").innerHTML = `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="#ffc56b"/>`;
      part("inside").setAttribute("opacity", 1);
      await fade(part("spill"), .55, 500); // light round the edges first
      fade(part("spill"), 1, 1800);
      fade(part("path"), .22, 1800);
      if (reduce) { const l = part("leaf"); await fade(l, 0, 500); drawLeaf(1); await fade(l, 1, 400); }
      else { tween(1900, drawLeaf); await wait(1300); } // the hand arrives as the door finishes opening
      say("The door opens. It is warm inside. Someone is holding out a hand.");

      const hand = part("hand"), star = part("handstar");
      star.setAttribute("transform", "translate(128 322)");
      await fade(hand, 1, 800);
      hand.classList.remove("hs-off");
      hand.setAttribute("tabindex", 0);
      if (byKey) hand.focus({ preventScroll: true });
      const inner = document.createElementNS(NS, "g");
      inner.append(...star.childNodes);
      star.append(inner);
      call(inner, "C4");
      await new Promise(done => onPress(hand, () => { if (!hand.classList.contains("hs-off")) { hand.classList.add("hs-off"); done(); } }));
      if (calling) calling();
      fade(inner, 1, 150);
      play(LAST);
    }

    async function lastWords() {
      const flood = part("flood"), msg = root.querySelector(".hs-msg");
      await wait(350);
      if (reduce) { flood.setAttribute("opacity", 0); flood.setAttribute("r", 1600); await fade(flood, 1, 900); }
      else await tween(2300, t => flood.setAttribute("r", 1600 * t * t));
      fade(part("flood"), 1, 1);
      muteBtn.style.color = "#4a2413";
      msg.firstElementChild.textContent = MESSAGE;
      say(MESSAGE);
      await tween(1300, t => { msg.style.opacity = t; }, true);
      const early = new Promise(done => wait(TUNING.messageHold).then(() => {
        root.addEventListener("pointerdown", e => { if (!muteBtn.contains(e.target)) done(); });
        root.tabIndex = -1; root.style.outline = "none";
        if (byKey) root.focus({ preventScroll: true });
        root.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") done(); });
      }));
      await Promise.race([early, wait(TUNING.messageAuto)]);
    }

    // ===== THE STORY =====
    (async () => {
      fit();
      const found = [];
      await starSong(
        four => { const obj = chooseObject(found); found.push(obj); return makeObject(obj, four, found.length - 1); },
        doorStar
      );
      await openDoor(found);
      await lastWords();
      if (!dead) cardComplete();
    })();

    return function stop() {
      dead = true;
      cancelAnimationFrame(raf);
      jobs.clear();
      sizer.disconnect();
      document.removeEventListener("visibilitychange", onHide);
      sound.close();
    };
  };
})();

function startGame(stage, cardComplete) {
  return hsGame(stage, cardComplete);
}
