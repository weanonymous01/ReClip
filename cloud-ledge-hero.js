(function () {
  var PAL = {
    card: "#0e1526",
    ink: "#efe7d8",
    soft: "rgba(239,231,216,0.74)",
    bright: "rgba(239,231,216,0.88)",
  };
  var INK_RGB = [239, 231, 216];
  var WARM_RGB = [255, 196, 128];

  var ART_W = 1536;
  var ART_H = 1024;
  var BLEED = 28;
  var LAND = [
    611, 602, 584, 575, 566, 558, 521, 505, 490, 477, 476, 475, 355, 333, 340, 533, 549, 557, 578, 589, 589, 585, 573, 572,
    582, 605, 607, 625, 633, 639, 643, 638, 644, 653, 673, 743, 823, 839, 869, 958, 978, 1008, 1024, 1024, 1024, 1024, 1024,
    1024,
  ];
  var LAPTOP = { x: 634, y: 686 };
  var WIRES = [
    [417, 357, -40, 402, 34],
    [471, 344, -40, 380, 30],
  ];
  var POLE_COLS = [12, 13, 14];
  var TEXT_GAP = 14;

  function mode(w) {
    return w < 600 ? "phone" : w < 760 ? "compact" : "wide";
  }

  function artBox(w, h, text, footLine) {
    if (!text) text = [];
    if (footLine === undefined) footLine = h;
    var cover = Math.max((w + 2 * BLEED) / ART_W, (h + 2 * BLEED) / ART_H);
    var col = ART_W / LAND.length;
    var drop = 0;
    var s = cover;
    var x = 0;
    var y = 0;
    function place() {
      s = Math.max(cover, (h + 2 * BLEED + drop) / ART_H);
      y = h + BLEED + drop - ART_H * s;
      x = mode(w) === "phone" ? w * 0.6 - LAPTOP.x * s : (w - ART_W * s) / 2;
      x = Math.min(-BLEED, Math.max(w + BLEED - ART_W * s, x));
    }
    place();
    for (var pass = 0; pass < 60; pass++) {
      var need = 0;
      text.forEach(function (t, k) {
        var i0 = Math.max(0, Math.floor((t.l - x) / s / col));
        var i1 = Math.min(LAND.length - 1, Math.floor((t.r - x) / s / col));
        for (var i = i0; i <= i1; i++) {
          var floor = k === 0 && POLE_COLS.indexOf(i) >= 0 ? t.t + (t.b - t.t) * 0.5 : t.b + TEXT_GAP;
          need = Math.max(need, floor - (y + LAND[i] * s));
        }
      });
      if (need < 0.5) break;
      drop += need;
      place();
    }
    var maxDrop = drop - Math.max(0, y + LAPTOP.y * s - footLine);
    if (maxDrop < drop) {
      drop = Math.max(0, maxDrop);
      place();
    }
    return { s: s, x: x, y: y, w: ART_W * s, h: ART_H * s, drop: drop };
  }

  function wordSize(w, h) {
    var m = mode(w);
    if (m === "phone") return Math.min(0.195 * w, 0.3 * h);
    if (m === "compact") return Math.min(0.146 * w, 0.3 * h);
    return Math.min(0.176 * w, 0.34 * h, (0.34 * h * 2.1 * h) / w);
  }

  function lift(d) {
    return Math.exp(-d * d * 1.6);
  }

  function easeFor(dt, k) {
    return 1 - Math.pow(1 - k, Math.min(dt, 64) / 16.67);
  }

  var GRAIN =
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

  var EASE = "cubic-bezier(.22,.61,.36,1)";

  var CSS = [
    ".cle-root{container-type:size;position:relative;overflow:hidden;font-family:Manrope,ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}",
    ".cle-root *{box-sizing:border-box}",
    ".cle-root img{max-width:none}",
    ".cle-card{position:absolute;inset:0;overflow:hidden;container-type:size;isolation:isolate}",
    ".cle-l{position:absolute;left:0;top:0;will-change:transform}",
    ".cle-l img{position:absolute;left:0;top:0;display:block;user-select:none;-webkit-user-drag:none}",
    ".cle-drift{position:absolute;inset:0}",
    ".cle-mist{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}",
    ".cle-mist i{position:absolute;display:block;border-radius:50%;width:70cqw;height:26cqh;left:40cqw;top:52cqh;background:radial-gradient(closest-side,rgba(170,190,230,.16),rgba(170,190,230,0))}",
    ".cle-mist i+i{width:52cqw;height:20cqh;left:58cqw;top:66cqh;background:radial-gradient(closest-side,rgba(210,215,240,.12),rgba(210,215,240,0))}",
    ".cle-wires{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}",
    ".cle-wires path{fill:none;stroke:#141110;stroke-width:1.6px;vector-effect:non-scaling-stroke;stroke-linecap:round}",
    ".cle-sway{transform-box:view-box;transform-origin:444px 350px}",
    ".cle-glow{position:absolute;border-radius:50%;pointer-events:none;mix-blend-mode:screen}",
    ".cle-glow i{position:absolute;inset:0;display:block;border-radius:50%;background:radial-gradient(closest-side,rgba(255,214,150,.5),rgba(255,178,96,.2) 42%,rgba(255,160,80,0) 78%)}",
    ".cle-glow b{position:absolute;left:50%;top:50%;width:16%;height:12%;margin:-6% 0 0 -8%;display:block;border-radius:50%;background:radial-gradient(closest-side,rgba(255,244,220,.85),rgba(255,230,190,0))}",
    ".cle-grain{position:absolute;inset:-60px;pointer-events:none;opacity:.2;mix-blend-mode:overlay;background-image:" + GRAIN + "}",
    ".cle-vig{position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top,rgba(7,10,20,.86),rgba(7,10,20,.6) clamp(40px,9cqh,90px),rgba(7,10,20,0) clamp(110px,24cqh,240px)),linear-gradient(to bottom,rgba(7,10,20,.25),rgba(7,10,20,0) 22%)}",
    ".cle-grid{position:absolute;inset:0;display:grid;padding:max(84px,5.8cqw) clamp(20px,3.6cqw,60px) clamp(16px,2.6cqw,38px);grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto minmax(0,1fr) auto;grid-template-areas:'head logo' 'head side' '. .' 'foot foot';column-gap:clamp(20px,4cqw,72px);pointer-events:none;color:" + PAL.ink + "}",
    ".cle-ghost{visibility:hidden}",
    ".cle-head{grid-area:head;align-self:start;justify-self:start;min-width:0}",
    ".cle-eyebrow{margin:0 0 .5em;font-size:clamp(13px,1.3cqw,20px);font-weight:500;letter-spacing:-.005em;line-height:1.3;color:" + PAL.ink + "}",
    ".cle-word{margin:0;font-family:Fraunces,'Iowan Old Style',Georgia,serif;font-style:italic;font-weight:340;font-size:var(--cle-ws,min(17.6cqw,34cqh));line-height:.92;letter-spacing:-.025em;white-space:nowrap;font-variation-settings:'opsz' 144,'SOFT' 0,'WONK' 1;color:" + PAL.ink + "}",
    ".cle-ch{display:inline-block}",
    ".cle-ci{display:inline-block;will-change:transform}",
    ".cle-logo{grid-area:logo;justify-self:end;align-self:start;width:clamp(36px,3.6cqw,54px);height:clamp(36px,3.6cqw,54px);color:" + PAL.ink + "}",
    ".cle-logo svg{display:block;width:100%;height:100%}",
    ".cle-side{grid-area:side;justify-self:end;align-self:end;display:flex;flex-direction:column;align-items:flex-start;gap:clamp(12px,1.3cqw,20px);max-width:min(32ch,30cqw)}",
    ".cle-blurb{margin:0;font-size:clamp(13px,1.12cqw,16.5px);line-height:1.5;color:" + PAL.soft + "}",
    ".cle-cta{pointer-events:auto;display:inline-flex;align-items:center;gap:.6em;padding:.82em 1.15em .82em 1.3em;border-radius:999px;background:" + PAL.ink + ";color:" + PAL.card + ";font-size:clamp(13px,1.05cqw,15px);font-weight:600;letter-spacing:-.005em;text-decoration:none;line-height:1;transition:background-color .5s " + EASE + ",box-shadow .5s " + EASE + "}",
    ".cle-cta svg{width:1.05em;height:1.05em;transition:transform .5s " + EASE + "}",
    ".cle-cta:hover{background:#ffd9a6;box-shadow:0 0 0 6px rgba(255,200,130,.14),0 10px 30px -8px rgba(255,190,110,.55)}",
    ".cle-cta:hover svg{transform:translateX(3px)}",
    ".cle-cta:focus-visible{outline:2px solid #ffd9a6;outline-offset:3px}",
    ".cle-foot{grid-area:foot;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;column-gap:16px;font-size:clamp(12px,1cqw,14.5px);line-height:1.2}",
    ".cle-brand{display:inline-flex;align-items:center;gap:.8em;justify-self:start;font-weight:500;color:" + PAL.ink + "}",
    ".cle-globe{width:clamp(26px,2.4cqw,36px);height:clamp(26px,2.4cqw,36px);flex:none}",
    ".cle-globe ellipse{transform-box:fill-box;transform-origin:center}",
    ".cle-note{justify-self:center;font-size:.86em;letter-spacing:.02em;color:" + PAL.bright + "}",
    ".cle-svc{justify-self:end;display:inline-flex;align-items:center;gap:.6em;color:" + PAL.bright + ";white-space:nowrap}",
    ".cle-svc i{width:3px;height:3px;border-radius:50%;background:currentColor;opacity:.8}",
    "@container (max-width:759px){.cle-note{display:none}.cle-svc{grid-column:2;justify-self:center}.cle-side{max-width:min(26ch,31cqw)}.cle-blurb{font-size:12.5px;line-height:1.45}}",
    "@container (max-width:599px){.cle-grid{grid-template-rows:auto auto minmax(0,1fr) auto;grid-template-areas:'head logo' 'side side' '. .' 'foot foot'}.cle-side{justify-self:start;align-self:start;margin-top:18px;max-width:34ch}.cle-blurb{font-size:13.5px}.cle-svc{grid-column:3;justify-self:end}.cle-foot{grid-template-columns:auto 1fr auto}}",
    ".cle-root:not([data-ready=true]) .cle-in{opacity:0}",
    "@keyframes cle-fade{from{opacity:0}to{opacity:1}}",
    "@keyframes cle-up{from{opacity:0;transform:translateY(var(--rise,14px))}to{opacity:1;transform:translateY(0)}}",
    "@keyframes cle-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}",
    "@keyframes cle-drift{from{transform:translateX(-15px)}to{transform:translateX(15px)}}",
    "@keyframes cle-mist{from{transform:translateX(-6cqw)}to{transform:translateX(5cqw)}}",
    "@keyframes cle-breath{from{opacity:.55}to{opacity:1}}",
    "@keyframes cle-sway{from{transform:rotate(-.35deg)}to{transform:rotate(.35deg)}}",
    "@keyframes cle-turn{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.06)}}",
    "@keyframes cle-grain{0%{transform:translate(0,0)}25%{transform:translate(-23px,17px)}50%{transform:translate(19px,-29px)}75%{transform:translate(-11px,-13px)}100%{transform:translate(0,0)}}",
    ".cle-root[data-ready=true] .cle-in{animation:cle-up 1.15s " + EASE + " var(--d,0s) both}",
    ".cle-root[data-ready=true] .cle-fade{animation-name:cle-fade;animation-duration:1.4s}",
    ".cle-root[data-ready=true] .cle-wires path{stroke-dasharray:1;animation:cle-draw 1.6s cubic-bezier(.45,.05,.25,1) .55s both}",
    ".cle-root[data-ready=true] .cle-drift{animation:cle-drift 26s ease-in-out -13s infinite alternate}",
    ".cle-root[data-ready=true] .cle-mist i{animation:cle-mist 19s ease-in-out infinite alternate}",
    ".cle-root[data-ready=true] .cle-mist i+i{animation-duration:27s;animation-direction:alternate-reverse}",
    ".cle-root[data-ready=true] .cle-glow i{animation:cle-breath 3.8s ease-in-out 2.6s infinite alternate both}",
    ".cle-root[data-ready=true] .cle-sway{animation:cle-sway 7s ease-in-out infinite alternate}",
    ".cle-root[data-ready=true] .cle-globe ellipse{animation:cle-turn 7s ease-in-out infinite}",
    ".cle-root[data-ready=true] .cle-globe ellipse+ellipse{animation-delay:-2.33s}",
    ".cle-root[data-ready=true] .cle-globe ellipse+ellipse+ellipse{animation-delay:-4.66s}",
    ".cle-root[data-ready=true] .cle-grain{animation:cle-grain 1.2s steps(4) infinite}",
    "@media (prefers-reduced-motion:reduce){.cle-root .cle-in,.cle-root .cle-drift,.cle-root .cle-mist i,.cle-root .cle-glow i,.cle-root .cle-sway,.cle-root .cle-globe ellipse,.cle-root .cle-grain,.cle-root .cle-wires path{animation:none!important;opacity:1!important;transform:none!important;stroke-dashoffset:0!important}.cle-cta,.cle-cta svg{transition:none}}",
  ].join("\n");

  var BEAT = { sky: 0, land: 0.35, eyebrow: 0.7, word: 1.0, glow: 1.35, blurb: 1.7, cta: 2.05, chrome: 2.4 };
  var LETTER_STEP = 0.06;

  function delayStyle(s, rise) {
    var out = "--d:" + s.toFixed(2) + "s;";
    if (rise) out += "--rise:" + rise + ";";
    return out;
  }

  function mix(t) {
    var c = INK_RGB.map(function (v, i) {
      return Math.round(v + (WARM_RGB[i] - v) * t);
    });
    return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
  }

  var PROPS = {
    eyebrow: "One-time-payment",
    word: "clipping",
    blurb: "Turn long videos into short clips. AI finds the strongest moments on your Windows PC.",
    ctaLabel: "Get ReClip",
    ctaHref: "https://checkout.dodopayments.com/buy/pdt_0NtwPogT0tKQlZLmzEH53?quantity=1",
    name: "ReClip",
    note: "Made for clippers and hustlers",
    services: ["import", "caption", "export"],
    height: "100svh",
    imageBase: "/cloud-ledge-hero/",
  };

  var styleTag = document.getElementById("cle-styles");
  if (styleTag) styleTag.textContent = CSS;

  var mount = document.getElementById("cloud-ledge-home");
  if (!mount) return;

  var lettersHtml = Array.from(PROPS.word)
    .map(function (ch, i) {
      var safe = ch === " " ? "&nbsp;" : ch;
      return (
        '<span class="cle-ch cle-in" aria-hidden="true" style="' +
        delayStyle(BEAT.word + i * LETTER_STEP, "0.32em") +
        '"><span class="cle-ci">' +
        safe +
        "</span></span>"
      );
    })
    .join("");

  var wiresHtml = WIRES.map(function (w) {
    var x1 = w[0],
      y1 = w[1],
      x2 = w[2],
      y2 = w[3],
      sag = w[4];
    var d = "M" + x1 + " " + y1 + " Q" + (x1 + x2) / 2 + " " + ((y1 + y2) / 2 + sag * 2) + " " + x2 + " " + y2;
    return '<path pathLength="1" d="' + d + '"></path>';
  }).join("");

  var servicesHtml = PROPS.services
    .map(function (s, i) {
      return (i ? '<i aria-hidden="true"></i>' : "") + s;
    })
    .join("");

  mount.innerHTML =
    '<section class="cle-root" data-ready="false" style="height:' +
    PROPS.height +
    ';width:100%;background:' +
    PAL.card +
    ";color:" +
    PAL.ink +
    ';">' +
    '<div class="cle-card" style="background:' +
    PAL.card +
    ';">' +
    '<div class="cle-l" id="cle-sky" style="visibility:hidden" aria-hidden="true">' +
    '<div class="cle-drift">' +
    '<img id="cle-sky-img" class="cle-in cle-fade" style="' +
    delayStyle(BEAT.sky) +
    "width:" +
    ART_W +
    "px;height:" +
    ART_H +
    'px;max-width:none;" src="' +
    PROPS.imageBase +
    'sky.webp" width="' +
    ART_W +
    '" height="' +
    ART_H +
    '" alt="" draggable="false" decoding="async">' +
    "</div>" +
    "</div>" +
    '<div class="cle-mist cle-in cle-fade" aria-hidden="true" style="' +
    delayStyle(BEAT.sky + 0.5) +
    '"><i></i><i></i></div>' +
    '<div class="cle-grid cle-wordlayer" id="cle-wordlayer">' +
    '<div class="cle-head">' +
    '<p class="cle-eyebrow cle-in" style="' +
    delayStyle(BEAT.eyebrow) +
    '">' +
    PROPS.eyebrow +
    "</p>" +
    '<h1 class="cle-word" aria-label="' +
    PROPS.eyebrow +
    " " +
    PROPS.word +
    '">' +
    lettersHtml +
    "</h1>" +
    "</div>" +
    "</div>" +
    '<div class="cle-l" id="cle-land" style="visibility:hidden" aria-hidden="true">' +
    '<div class="cle-in" style="' +
    delayStyle(BEAT.land, "44px") +
    'position:absolute;inset:0;">' +
    '<img id="cle-cliff-img" style="width:' +
    ART_W +
    "px;height:" +
    ART_H +
    'px;max-width:none;" src="' +
    PROPS.imageBase +
    'cliff.webp" width="' +
    ART_W +
    '" height="' +
    ART_H +
    '" alt="" draggable="false" decoding="async">' +
    '<svg class="cle-wires" viewBox="0 0 ' +
    ART_W +
    " " +
    ART_H +
    '" preserveAspectRatio="none"><g class="cle-sway">' +
    wiresHtml +
    "</g></svg>" +
    '<div class="cle-glow cle-in cle-fade" id="cle-glow" style="' +
    delayStyle(BEAT.glow) +
    'display:none;"><i></i><b></b></div>' +
    "</div>" +
    "</div>" +
    '<div class="cle-grain" aria-hidden="true"></div>' +
    '<div class="cle-vig" aria-hidden="true"></div>' +
    '<div class="cle-grid cle-ui">' +
    '<div class="cle-head cle-ghost" id="cle-ghost" aria-hidden="true">' +
    '<p class="cle-eyebrow cle-in" style="' +
    delayStyle(BEAT.eyebrow) +
    '">' +
    PROPS.eyebrow +
    "</p>" +
    '<p class="cle-word">' +
    PROPS.word +
    "</p>" +
    "</div>" +
    '<span class="cle-logo" aria-hidden="true"></span>' +
    '<div class="cle-side" id="cle-side">' +
    '<p class="cle-blurb cle-in" style="' +
    delayStyle(BEAT.blurb) +
    '">' +
    PROPS.blurb +
    "</p>" +
    '<a class="cle-cta cle-in" href="' +
    PROPS.ctaHref +
    '" style="' +
    delayStyle(BEAT.cta) +
    '">' +
    PROPS.ctaLabel +
    '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>' +
    "</a>" +
    "</div>" +
    '<div class="cle-foot" id="cle-foot">' +
    '<span class="cle-brand cle-in" style="' +
    delayStyle(BEAT.chrome + 0.1) +
    '">' +
    '<svg class="cle-globe" viewBox="0 0 36 36" fill="none" aria-hidden="true">' +
    '<circle cx="18" cy="18" r="16.5" stroke="currentColor" stroke-opacity=".75" stroke-width="1.1" />' +
    '<path d="M1.5 18h33M4.6 9.5h26.8M4.6 26.5h26.8" stroke="currentColor" stroke-opacity=".35" stroke-width="1" />' +
    '<ellipse cx="18" cy="18" rx="7" ry="16.5" stroke="currentColor" stroke-opacity=".6" stroke-width="1" />' +
    '<ellipse cx="18" cy="18" rx="12.5" ry="16.5" stroke="currentColor" stroke-opacity=".35" stroke-width="1" />' +
    '<ellipse cx="18" cy="18" rx="2.5" ry="16.5" stroke="currentColor" stroke-opacity=".45" stroke-width="1" />' +
    "</svg>" +
    PROPS.name +
    "</span>" +
    '<span class="cle-note cle-in" style="' +
    delayStyle(BEAT.chrome + 0.2) +
    '">' +
    PROPS.note +
    "</span>" +
    '<span class="cle-svc cle-in" style="' +
    delayStyle(BEAT.chrome + 0.3) +
    '">' +
    servicesHtml +
    "</span>" +
    "</div>" +
    "</div>" +
    "</div>" +
    "</section>";

  var rootEl = mount.querySelector(".cle-root");
  var cardEl = mount.querySelector(".cle-card");
  var skyEl = document.getElementById("cle-sky");
  var skyImg = document.getElementById("cle-sky-img");
  var wordEl = document.getElementById("cle-wordlayer");
  var landEl = document.getElementById("cle-land");
  var cliffImg = document.getElementById("cle-cliff-img");
  var glowEl = document.getElementById("cle-glow");
  var ghostEl = document.getElementById("cle-ghost");
  var sideEl = document.getElementById("cle-side");
  var footEl = document.getElementById("cle-foot");
  var letterEls = Array.prototype.slice.call(mount.querySelectorAll(".cle-ci"));

  var state = {
    fontsReady: false,
    loaded: 0,
    imgTimeout: false,
    box: null,
    sizeW: 0,
    sizeH: 0,
    animStarted: false,
  };

  var pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false, last: -1e9 };

  function tryReady() {
    var isReady = state.fontsReady && (state.loaded >= 2 || state.imgTimeout) && state.box !== null;
    if (isReady && rootEl.getAttribute("data-ready") !== "true") {
      rootEl.setAttribute("data-ready", "true");
      startLoop();
    }
  }

  function applyBox(box) {
    state.box = box;
    var imgW = Math.round(box.w);
    var imgH = Math.round(box.h);
    var glowD = 520 * box.s;

    [skyEl, landEl].forEach(function (el) {
      el.style.left = box.x + "px";
      el.style.top = box.y + "px";
      el.style.width = box.w + "px";
      el.style.height = box.h + "px";
      el.style.visibility = "visible";
    });

    [skyImg, cliffImg].forEach(function (img) {
      img.width = imgW;
      img.height = imgH;
      img.style.width = imgW + "px";
      img.style.height = imgH + "px";
    });

    glowEl.style.display = "block";
    glowEl.style.left = LAPTOP.x * box.s - glowD / 2 + "px";
    glowEl.style.top = LAPTOP.y * box.s - glowD / 2 + "px";
    glowEl.style.width = glowD + "px";
    glowEl.style.height = glowD + "px";
  }

  function measure() {
    if (!state.fontsReady || !cardEl) return;
    var r = cardEl.getBoundingClientRect();
    cardEl.style.setProperty("--cle-ws", wordSize(r.width, r.height).toFixed(2) + "px");

    function rel(n) {
      var b = n ? n.getBoundingClientRect() : r;
      return { l: b.left - r.left, r: b.right - r.left, t: b.top - r.top, b: b.bottom - r.top };
    }

    var text = [rel(ghostEl.querySelector(".cle-word")), rel(ghostEl.querySelector(".cle-eyebrow")), rel(sideEl)];
    var fb = footEl ? footEl.getBoundingClientRect() : null;
    var foot = fb ? (fb.top + fb.bottom) / 2 - r.top : r.height;

    state.sizeW = r.width;
    state.sizeH = r.height;

    if (r.width > 0 && text.length) {
      applyBox(artBox(r.width, r.height, text, foot));
      tryReady();
    }
  }

  function onFontsDone() {
    if (state.fontsReady) return;
    state.fontsReady = true;
    measure();
    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(measure);
      ro.observe(cardEl);
      if (sideEl) ro.observe(sideEl);
    } else {
      window.addEventListener("resize", measure);
    }
  }

  window.setTimeout(onFontsDone, 2600);
  if (document.fonts && document.fonts.load) {
    Promise.all([
      document.fonts.load("italic 340 80px Fraunces", PROPS.word),
      document.fonts.load("500 16px Manrope", PROPS.eyebrow),
    ]).then(onFontsDone, onFontsDone);
  } else {
    onFontsDone();
  }

  window.setTimeout(function () {
    state.imgTimeout = true;
    tryReady();
  }, 4500);

  function bumpImg() {
    state.loaded += 1;
    tryReady();
  }

  [skyImg, cliffImg].forEach(function (img) {
    if (img.complete) {
      bumpImg();
    } else {
      img.addEventListener("load", bumpImg, { once: true });
      img.addEventListener("error", bumpImg, { once: true });
    }
  });

  cardEl.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    var r = cardEl.getBoundingClientRect();
    if (!pointer.inside) {
      pointer.x = r.width / 2;
      pointer.y = r.height / 2;
    }
    pointer.tx = e.clientX - r.left;
    pointer.ty = e.clientY - r.top;
    pointer.inside = true;
    pointer.last = performance.now();
  });

  cardEl.addEventListener("pointerleave", function () {
    pointer.inside = false;
    pointer.tx = pointer.x;
    pointer.ty = pointer.y;
  });

  function startLoop() {
    if (state.animStarted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    state.animStarted = true;

    var visible = true;
    if (typeof IntersectionObserver !== "undefined") {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      });
      io.observe(cardEl);
    }

    var k = letterEls.map(function () {
      return 0;
    });
    var centres = [];
    var wordBox = { l: 0, r: 0, cy: 0, h: 1 };
    var measuredAt = -1;

    function measureLetters() {
      var cr = cardEl.getBoundingClientRect();
      centres = letterEls.map(function (el) {
        if (!el) return -1e9;
        var r = el.getBoundingClientRect();
        return r.left + r.width / 2 - cr.left;
      });
      var first = letterEls[0];
      var last = letterEls[letterEls.length - 1];
      if (first && last) {
        var a = first.getBoundingClientRect();
        var b = last.getBoundingClientRect();
        wordBox = { l: a.left - cr.left, r: b.right - cr.left, cy: (a.top + a.bottom) / 2 - cr.top, h: a.height };
      }
    }

    window.addEventListener("resize", function () {
      if (measuredAt > 0) measureLetters();
    });

    var start = performance.now();
    var prev = start;

    function tick(now) {
      requestAnimationFrame(tick);
      var dt = now - prev;
      prev = now;
      if (!visible || document.hidden) return;

      if (now - start > 2800 && measuredAt < 0) {
        measureLetters();
        measuredAt = now;
      }

      var e = easeFor(dt, 0.07);
      pointer.x += (pointer.tx - pointer.x) * e;
      pointer.y += (pointer.ty - pointer.y) * e;
      var w = cardEl.clientWidth || 1;
      var h = cardEl.clientHeight || 1;
      var nx = (pointer.x / w) * 2 - 1;
      var ny = (pointer.y / h) * 2 - 1;
      var ax = pointer.inside ? nx : 0;
      var ay = pointer.inside ? ny : 0;

      if (skyEl) skyEl.style.transform = "translate3d(" + (-ax * 6).toFixed(2) + "px," + (-ay * 4).toFixed(2) + "px,0)";
      if (wordEl) wordEl.style.transform = "translate3d(" + (-ax * 11).toFixed(2) + "px," + (-ay * 6).toFixed(2) + "px,0)";
      if (landEl) landEl.style.transform = "translate3d(" + (-ax * 20).toFixed(2) + "px," + (-ay * 11).toFixed(2) + "px,0)";

      if (measuredAt < 0) return;

      var lx = -1e9;
      var strength = 0;
      if (pointer.inside && now - pointer.last < 3000) {
        lx = pointer.x;
        var dy = Math.abs(pointer.y - wordBox.cy) / (wordBox.h * 1.6);
        strength = Math.max(0, 1 - dy * dy);
      } else {
        var period = 9000;
        var t = ((now - start - 2800) % period) / 3600;
        if (t >= 0 && t <= 1) {
          var s = t * t * (3 - 2 * t);
          var span = wordBox.r - wordBox.l;
          lx = wordBox.l - span * 0.15 + s * span * 1.3;
          strength = 0.85 * Math.sin(Math.PI * t);
        }
      }

      var ke = easeFor(dt, 0.09);
      for (var i = 0; i < letterEls.length; i++) {
        var el = letterEls[i];
        if (!el) continue;
        var d = (centres[i] - lx) / (wordBox.h * 0.9);
        var target = lx < -1e8 ? 0 : lift(d) * strength;
        k[i] += (target - k[i]) * ke;
        var v = k[i] < 0.002 ? 0 : k[i];
        var dir = d > 0 ? 1 : -1;
        el.style.transform = v
          ? "translateY(" + (-v * 0.075).toFixed(4) + "em) rotate(" + (dir * v * 3.2).toFixed(3) + "deg)"
          : "";
        el.style.color = v ? mix(v * 0.9) : "";
        el.style.fontVariationSettings = v ? "'opsz' 144,'SOFT' " + (v * 100).toFixed(1) + ",'WONK' 1" : "";
      }
    }

    requestAnimationFrame(tick);
  }
})();
