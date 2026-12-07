/*
 * noc.js – „tryb nocny” dla wszystkich stron (index, galeria, biografie, groby, kontakt, projekt).
 *
 * Ikonka półksiężyca w nagłówku (na lewo od „Odblokuj dane rodziny”) włącza ciemny motyw:
 * kafelki, panele, okna i tła treści zmieniają kolor na ciemny (taki jak nagłówek „Tutejowie”),
 * a grafika tła strony zostaje bez zmian. Wybór jest zapamiętywany w przeglądarce odwiedzającego
 * i obowiązuje na wszystkich podstronach, dopóki ktoś nie kliknie ikonki ponownie.
 *
 * Skrypt sam tworzy ciemne wersje reguł CSS strony (przelicza jasne kolory na ciemne), więc nie trzeba
 * nic zmieniać w stylach – działa też dla przyszłych zmian. Wstaw go w <head> zaraz po </style>.
 */
(function () {
  "use strict";
  var KEY = "tuteja_noc";
  var root = document.documentElement;
  function get() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function put(on) { try { if (on) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch (e) {} }

  /* ---------- kolory ---------- */
  var TXT = "#e6e9ef", MUTED = "#9aa3b2", CARD = "#232a36", LINE = "#3a4456", ACC = "#f0658b", ACCD = "#ff8aa8", BTN = "#3b475a";
  function parse(s) {
    s = s.trim().toLowerCase();
    var m;
    if (s === "white") return { r: 255, g: 255, b: 255, a: 1 };
    if (s === "black") return { r: 0, g: 0, b: 0, a: 1 };
    if ((m = /^#([0-9a-f]{3,8})$/.exec(s))) {
      var h = m[1];
      if (h.length === 3 || h.length === 4) h = h.replace(/./g, function (c) { return c + c; });
      if (h.length !== 6 && h.length !== 8) return null;
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
    }
    if ((m = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+%?))?\s*\)$/.exec(s))) {
      var a = m[4] === undefined ? 1 : (/%$/.test(m[4]) ? parseFloat(m[4]) / 100 : parseFloat(m[4]));
      return { r: +m[1], g: +m[2], b: +m[3], a: a };
    }
    return null;
  }
  function toHsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return { h: h, s: s, l: l };
  }
  function fromHsl(h, s, l, a) {
    function f(n) { var k = (n + h / 30) % 12, x = s * Math.min(l, 1 - l); return l - x * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }
    var o = [f(0), f(8), f(4)].map(function (v) { return Math.round(v * 255); });
    return a < 1 ? "rgba(" + o.join(",") + "," + (+a.toFixed(3)) + ")" : "#" + o.map(function (v) { return (v < 16 ? "0" : "") + v.toString(16); }).join("");
  }
  function mapBg(c) {
    var x = toHsl(c);
    if (c.a < 0.7) return null;
    if (x.l >= 0.55) {
      var neutral = x.s < 0.15;
      return fromHsl(neutral ? 218 : x.h, neutral ? 0.2 : Math.min(x.s, 0.4) * 0.7, 0.17 + (1 - x.l) * 0.45, c.a);
    }
    if (x.l < 0.28 && x.s < 0.5) return fromHsl(x.h, Math.min(x.s, 0.25), 0.3, c.a);          // ciemne przyciski – jaśniejsze od tła
    return null;
  }
  function mapText(c) {
    var x = toHsl(c);
    if (c.a < 0.7 || x.l >= 0.5) return null;
    if (x.s > 0.5) return fromHsl(x.h, x.s, Math.min(x.l + 0.16, 0.72), c.a);                  // kolorowe (np. akcent) – jaśniejsze
    return fromHsl(218, Math.min(x.s, 0.2), Math.min(1 - x.l * 0.75, 0.93), c.a);
  }
  function mapBorder(c) {
    var x = toHsl(c);
    if (c.a < 0.7 || x.l < 0.5) return null;
    return fromHsl(218, 0.18, 0.26 + (1 - x.l) * 0.5, c.a);
  }
  var COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b/g;
  var VAR_BG = { "--card": CARD, "--bg": CARD, "--ink": BTN };
  var VAR_TXT = { "--ink": TXT, "--muted": MUTED, "--accent": ACC, "--accent-dark": ACCD };
  var VAR_BRD = { "--line": LINE, "--ink": "#6b7689", "--muted": "#4a5568" };
  function conv(val, kind) {
    var changed = false, light = false, map = kind === "bg" ? mapBg : kind === "text" ? mapText : mapBorder;
    var vars = kind === "bg" ? VAR_BG : kind === "text" ? VAR_TXT : VAR_BRD;
    var out = val.replace(COLOR_RE, function (m) {
      var c = parse(m); if (!c) return m;
      var r = map(c);
      if (r) { changed = true; if (kind === "bg" && toHsl(c).l >= 0.55) light = true; return r; }
      return m;
    });
    out = out.replace(/var\(\s*(--[\w-]+)\s*(?:,[^)]*)?\)/g, function (m, n) {
      if (vars[n]) { changed = true; if (kind === "bg" && n !== "--ink") light = true; return vars[n]; }
      return m;
    });
    return changed ? { v: out, light: light } : null;
  }

  /* ---------- przepisanie reguł ---------- */
  function splitTop(s, sep) {
    var out = [], d = 0, q = "", cur = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (q) { cur += ch; if (ch === q && s[i - 1] !== "\\") q = ""; continue; }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === "(" || ch === "[") d++;
      if (ch === ")" || ch === "]") d--;
      if (ch === sep && d === 0) { out.push(cur); cur = ""; continue; }
      cur += ch;
    }
    if (cur.trim()) out.push(cur);
    return out;
  }
  function kindOf(p) {
    if (p === "background" || p === "background-color") return "bg";
    if (p === "color") return "text";
    if (/^(border|outline)(-(top|right|bottom|left))?(-color)?$/.test(p)) return "border";
    return null;
  }
  function ruleCss(rule) {
    var sels = splitTop(rule.selectorText, ",").map(function (s) { return s.trim(); }).filter(function (s) {
      return s && s !== "body" && s !== "html" && s !== "*" && s !== ":root" && !/^header\b/.test(s) && !/parallaxBg|^\.spectrum|^::|^@/.test(s);
    });
    if (!sels.length) return "";
    var m = /^[^{]*\{([\s\S]*)\}\s*$/.exec(rule.cssText);
    if (!m) return "";
    var decls = splitTop(m[1], ";"), add = [], borders = [], hasColor = false, bgLight = false;
    decls.forEach(function (d) {
      var i = d.indexOf(":"); if (i < 0) return;
      var p = d.slice(0, i).trim().toLowerCase(), v = d.slice(i + 1).trim(), imp = /!important\s*$/i.test(v);
      if (p === "color") hasColor = true;
      var k = kindOf(p); if (!k) return;
      var r = conv(v.replace(/\s*!important\s*$/i, ""), k);
      if (!r) { if (k === "border") borders.push(p + ": " + v); return; }      // niezmienione obramowania też trzeba powtórzyć, żeby zachować kolejność reguł (np. kolorowy pasek z boku)
      if (k === "bg" && r.light) bgLight = true;
      add.push(p + ": " + r.v + (imp ? " !important" : ""));
    });
    if (bgLight && !hasColor) add.push("color: " + TXT);
    if (!add.length && !borders.length) return "";
    add = add.concat(borders);
    var pre = sels.map(function (s) { return /^html\b/.test(s) ? s.replace(/^html/, "html.dark") : "html.dark " + s; });
    return pre.join(", ") + " { " + add.join("; ") + " }\n";
  }
  function walk(rules, out) {
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.type === 1) out.push(ruleCss(r));
      else if (r.type === 4 || r.type === 12) {                          // @media / @supports
        var inner = []; walk(r.cssRules, inner);
        inner = inner.join("");
        if (inner) out.push("@" + (r.type === 4 ? "media " : "supports ") + (r.conditionText || (r.media && r.media.mediaText)) + " {\n" + inner + "}\n");
      }
    }
  }
  var styleEl = null;
  function build() {
    var out = [];
    for (var i = 0; i < document.styleSheets.length; i++) {
      var ss = document.styleSheets[i];
      if (ss.ownerNode && ss.ownerNode.id === "nocStyle") continue;
      try { walk(ss.cssRules, out); } catch (e) {}
    }
    out.push(
      "html.dark { color-scheme: dark; }\n" +
      "html.dark body { background-color: #0b0c0e; color: " + TXT + "; }\n" +
      "html.dark:not(.parallax-on) body { background-image: url(\"t%C5%82o-ciemne.png\"); }\n" +   /* ciemna grafika tła zamiast tło.png */
      "html.dark #parallaxBg { background-image: url(\"t%C5%82o-ciemne.png\"); }\n" +
      "html.dark #treeSvg .nm { fill: #eef1f6; }\n" +
      "html.dark #treeSvg .yr { fill: #aab3c2; }\n" +
      "html.dark #treeSvg circle.slot { fill: #3a4456; fill-opacity: 1; }\n" +
      "html.dark #treeSvg .expand circle { fill: #232a36; }\n" +
      "html.dark #treeSvg .expand text { fill: #e6e9ef; }\n" +
      "html.dark .bd-card:not(.today) { background: var(--tile, #232a36); border-color: var(--tileb, #3a4456); }\n" +      /* urodziny: kolory jak kafelki w drzewie */
      "html.dark .bd-card.today { background: #3a2530; }\n" +
      "html.dark .bd-card:not(.today) .bd-when { background: rgba(255,255,255,.1); }\n" +
      "html.dark .bd-av:not([style*=\"background-image\"]) { background: var(--tav, #3a4456) !important; color: var(--tavc, #eef1f6) !important; }\n" +
      "html.dark .chip, html.dark .chip:hover { color: #eef1f6; }\n" +
      "html.dark .noc-btn { background: rgba(255,255,255,.22); }\n"
    );
    if (!styleEl) { styleEl = document.createElement("style"); styleEl.id = "nocStyle"; }
    styleEl.textContent = out.join("");
    (document.head || root).appendChild(styleEl);
  }

  /* ---------- przycisk ---------- */
  var btn = null;
  function paint() {
    if (!btn) return;
    var on = root.classList.contains("dark");
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.title = on ? "Wyłącz tryb nocny" : "Włącz tryb nocny";
    btn.setAttribute("aria-label", btn.title);
    btn.querySelector("path").setAttribute("fill", on ? "currentColor" : "none");
  }
  function place() {
    if (!btn) return;
    var l = document.getElementById("hdrLock"), r = 16;
    if (l && !l.hidden && l.offsetWidth) r = 16 + l.offsetWidth + 8;
    btn.style.right = r + "px";
  }
  function mount() {
    var h = document.querySelector("header");
    if (!h || btn) return;
    var css = document.createElement("style");
    css.textContent = "header{position:relative}.noc-btn{position:absolute;top:.9rem;right:1rem;z-index:2;width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;padding:0;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:rgba(255,255,255,.08);color:#fff;cursor:pointer;transition:background .15s,border-color .15s}.noc-btn:hover{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.6)}";
    document.head.appendChild(css);
    btn = document.createElement("button");
    btn.type = "button"; btn.className = "noc-btn";
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    h.appendChild(btn);
    btn.addEventListener("click", function () {
      var on = !root.classList.contains("dark");
      root.classList.toggle("dark", on);
      put(on); paint();
      try { window.dispatchEvent(new Event("tuteja-noc")); } catch (e) {}
    });
    paint(); place();
    var l = document.getElementById("hdrLock");
    if (l) {
      if (window.MutationObserver) new MutationObserver(place).observe(l, { attributes: true, childList: true, subtree: true, characterData: true });
      if (window.ResizeObserver) new ResizeObserver(place).observe(l);
    }
    window.addEventListener("resize", place);
  }

  if (get()) root.classList.add("dark");
  build();
  function ready() { build(); mount(); setTimeout(place, 300); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready); else ready();
  window.addEventListener("load", function () { place(); });
})();
