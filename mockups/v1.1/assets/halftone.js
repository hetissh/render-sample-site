/*
  Samran One mockups · halftone.js (v1.1)
  Draws true halftone (dot size follows a field) into any element with [data-ht].
  No dependencies. Load after shell.js; it runs on DOMContentLoaded, after shell.js has built the shell.

  Attributes on the host element
    data-ht           field: corner | radial | band | edge | wave | stage
    data-ht-origin    corner: tl | tr | bl | br (logical: mirrored in RTL); band: start | end
    data-ht-at        radial centre, "x% y%" (default "50% 50%")
    data-ht-gap       dot pitch in px (default 10)
    data-ht-max       largest dot radius as a share of the pitch (default 0.46)
    data-ht-reach     how far the field reaches, 0..1.5 of the host (default 0.9)
    data-ht-gamma     shapes the fade; >1 keeps dots small for longer (default 1.3)
    data-ht-angle     screen angle in degrees (default 45, like print)
    data-ht-color     signal | primary | ink | mix (small dots carbon blue, large dots signal green) | stage
    data-ht-alpha     0..1 (default var(--ht-alpha))
    data-ht-motion    interactive | soft. interactive: cursor, ripples, ambient wave and a pause control.
                      soft: cursor only, no ambient motion.
  API: window.SOHalftone.ripple(host, x, y, strength), .refresh()

  Accessibility and performance
  - Canvases are aria-hidden and never take pointer events.
  - prefers-reduced-motion: every field renders once, static; no ambient motion, no ripples.
  - Moving fields have a Pause control (WCAG 2.2.2), remembered per device.
  - Animation stops when the host is off screen or the tab is hidden. Device pixel ratio is capped at 2.
  - Dots are batched into a few colour buckets, one fill per bucket per frame.
*/
(function () {
  "use strict";
  var root = document.documentElement;
  var reduceMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var hosts = [];
  var probe = document.createElement("canvas").getContext("2d");

  function dpr() { return Math.min(window.devicePixelRatio || 1, 2); }
  function cssVar(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }
  function rgb(c) {
    probe.fillStyle = "#000";
    probe.fillStyle = c || "#000";
    var v = probe.fillStyle;
    if (v.charAt(0) === "#") return [parseInt(v.substr(1, 2), 16), parseInt(v.substr(3, 2), 16), parseInt(v.substr(5, 2), 16)];
    var m = v.match(/[\d.]+/g) || [0, 0, 0];
    return [+m[0], +m[1], +m[2]];
  }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function css(c, a) { return "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + a.toFixed(3) + ")"; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function smooth(e0, e1, x) { var t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
  function num(el, name, d) { var v = el.getAttribute(name); return v === null || v === "" ? d : parseFloat(v); }

  /* ── Fields: intensity 0..1 at a point (px), for a host of size w × h ── */
  function makeField(el, w, h) {
    var kind = el.getAttribute("data-ht") || "corner";
    var rtl = getComputedStyle(el).direction === "rtl";
    var reach = num(el, "data-ht-reach", 0.9);
    var gamma = num(el, "data-ht-gamma", 1.3);
    var diag = Math.sqrt(w * w + h * h) || 1;
    var origin = el.getAttribute("data-ht-origin") || (kind === "band" ? "start" : "tr");
    function flipX(x) { return rtl ? w - x : x; }
    var f;
    if (kind === "radial") {
      var at = (el.getAttribute("data-ht-at") || "50% 50%").split(/\s+/);
      var cx = parseFloat(at[0]) / 100 * w, cy = parseFloat(at[1] || at[0]) / 100 * h;
      var rad = Math.max(w, h) / 2;
      var inner = num(el, "data-ht-inner", 0);
      f = function (x, y) { var d = Math.hypot(x - cx, y - cy) / rad; return d < inner ? 1 : 1 - smooth(inner, reach, d); };
    } else if (kind === "band") {
      f = function (x) { var u = flipX(x) / w; if (origin === "end") u = 1 - u; return 1 - smooth(0, reach, u); };
    } else if (kind === "edge") {
      f = function (x, y) { return 1 - smooth(0, reach, 1 - y / h); };
    } else if (kind === "wave") {
      var lam = num(el, "data-ht-wavelength", 120);
      var ox = /r/.test(origin) ? w : 0, oy = /b/.test(origin) ? h : 0;
      f = function (x, y) {
        var X = flipX(x);
        var fade = 1 - smooth(0, reach, Math.hypot(X - ox, y - oy) / diag);
        var s = 0.5 + 0.5 * Math.sin((X * 0.8 + y * 0.6) / lam * 6.2832);
        return fade * (0.25 + 0.75 * s);
      };
    } else { /* corner and stage */
      var oxc = /r/.test(origin) ? w : 0, oyc = /b/.test(origin) ? h : 0;
      f = function (x, y) { return 1 - smooth(0, reach, Math.hypot(flipX(x) - oxc, y - oyc) / diag); };
    }
    return function (x, y) { var t = f(x, y); return t <= 0 ? 0 : Math.pow(t, gamma); };
  }

  /* ── Dot grid at a screen angle, covering the host ── */
  function makeDots(w, h, gap, angleDeg) {
    var a = angleDeg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    var cx = w / 2, cy = h / 2, half = Math.sqrt(w * w + h * h) / 2 + gap;
    var n = Math.ceil(half / gap), xs = [], ys = [];
    for (var j = -n; j <= n; j++) {
      for (var i = -n; i <= n; i++) {
        var gx = i * gap, gy = j * gap;
        var x = cx + gx * ca - gy * sa, y = cy + gx * sa + gy * ca;
        if (x < -gap || y < -gap || x > w + gap || y > h + gap) continue;
        xs.push(x); ys.push(y);
      }
    }
    return { x: new Float32Array(xs), y: new Float32Array(ys), n: xs.length };
  }

  /* ── Colours per scheme ── */
  function scheme(el) {
    var s = el.getAttribute("data-ht-color") || "mix";
    var signal = rgb(cssVar("--ht-signal")), primary = rgb(cssVar("--ht-primary")), ink = rgb(cssVar("--ht-ink"));
    if (s === "signal") return { lo: signal, hi: signal };
    if (s === "primary") return { lo: primary, hi: primary };
    if (s === "ink") return { lo: ink, hi: ink };
    if (s === "stage") return { lo: rgb(cssVar("--ht-stage-dot")), hi: rgb(cssVar("--ht-stage-glow")) };
    return { lo: primary, hi: signal };
  }

  var BUCKETS = 8;

  function Host(el) {
    this.el = el;
    this.canvas = document.createElement("canvas");
    this.canvas.className = "ht-canvas";
    this.canvas.setAttribute("aria-hidden", "true");
    el.insertBefore(this.canvas, el.firstChild);
    this.ctx = this.canvas.getContext("2d");
    this.motion = el.getAttribute("data-ht-motion") || "";
    this.running = false;
    this.visible = true;
    this.ripples = [];
    this.ptr = { x: -9999, y: -9999, tx: -9999, ty: -9999, s: 0, ts: 0 };
    this.time = 0;
    this.last = 0;
    this.paths = [];
    this.setup();
    if (this.motion) this.bind();
  }

  Host.prototype.setup = function () {
    var r = this.el.getBoundingClientRect();
    var w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    var k = dpr();
    this.w = w; this.h = h;
    this.canvas.width = Math.round(w * k);
    this.canvas.height = Math.round(h * k);
    this.ctx.setTransform(k, 0, 0, k, 0, 0);
    var el = this.el;
    this.gap = num(el, "data-ht-gap", 10);
    this.maxR = this.gap * num(el, "data-ht-max", 0.46);
    this.alpha = num(el, "data-ht-alpha", parseFloat(cssVar("--ht-alpha")) || 0.5);
    this.dots = makeDots(w, h, this.gap, num(el, "data-ht-angle", 45));
    var field = makeField(el, w, h), d = this.dots;
    this.base = new Float32Array(d.n);
    for (var i = 0; i < d.n; i++) this.base[i] = field(d.x[i], d.y[i]);
    this.colors = scheme(el);
    this.fills = [];
    for (var b = 0; b < BUCKETS; b++) {
      var t = b / (BUCKETS - 1);
      var a = this.motion === "interactive" ? this.alpha * (0.55 + 0.45 * t) : this.alpha * (0.45 + 0.55 * t);
      this.fills.push(css(mix(this.colors.lo, this.colors.hi, t), Math.min(1, a)));
    }
    this.draw(false);
  };

  /* One frame. animate=false draws the still field (reduced motion, paused, static hosts). */
  Host.prototype.draw = function (animate) {
    var ctx = this.ctx, d = this.dots, base = this.base, maxR = this.maxR;
    var interactive = this.motion === "interactive";
    var paths = [];
    for (var b = 0; b < BUCKETS; b++) paths.push(new Path2D());
    var p = this.ptr, R = interactive ? 150 : 120, now = this.time;
    var hasPtr = animate && p.s > 0.01;
    var rip = animate ? this.ripples : [];
    var waveOn = animate && interactive;
    for (var i = 0; i < d.n; i++) {
      var x = d.x[i], y = d.y[i], t = base[i], glow = interactive ? t * 0.3 : t, dx = 0, dy = 0;
      if (waveOn) {
        /* a slow swell travelling out from the field's origin */
        var wv = 0.5 + 0.5 * Math.sin(x * 0.012 + y * 0.009 - now * 0.9);
        t = t * (0.7 + 0.3 * wv) + 0.06 * wv;
      }
      if (hasPtr) {
        var ex = x - p.x, ey = y - p.y, dd = Math.sqrt(ex * ex + ey * ey);
        if (dd < R) {
          var g = 1 - dd / R; g = g * g * p.s;
          t += g * 0.95;
          glow = Math.max(glow, g * 1.2);
          if (dd > 0.001 && interactive) { var push = g * 7 / dd; dx += ex * push; dy += ey * push; }
        }
      }
      for (var r = 0; r < rip.length; r++) {
        var q = rip[r], fx = x - q.x, fy = y - q.y, dist = Math.sqrt(fx * fx + fy * fy);
        var k = (dist - q.radius) / 42;
        if (k > -3 && k < 3) {
          var ring = Math.exp(-k * k) * q.life * q.strength;
          t += ring * 0.85;
          glow = Math.max(glow, ring);
          if (dist > 0.001) { dx += fx / dist * ring * 5; dy += fy / dist * ring * 5; }
        }
      }
      var rad = maxR * Math.min(t, 1.12);
      if (rad < 0.4) continue;
      var bi = Math.round(clamp(glow, 0, 1) * (BUCKETS - 1));
      var px = x + dx, py = y + dy;
      paths[bi].moveTo(px + rad, py);
      paths[bi].arc(px, py, rad, 0, 6.2832);
    }
    ctx.clearRect(0, 0, this.w, this.h);
    for (var c = 0; c < BUCKETS; c++) { ctx.fillStyle = this.fills[c]; ctx.fill(paths[c]); }
  };

  Host.prototype.bind = function () {
    var self = this, el = this.el;
    function local(e) { var r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    var target = el.closest("[data-ht-pointer-root]") || el;
    target.addEventListener("pointermove", function (e) {
      var l = local(e);
      if (self.ptr.ts === 0) { self.ptr.x = l.x; self.ptr.y = l.y; }
      self.ptr.tx = l.x; self.ptr.ty = l.y; self.ptr.ts = 1;
      self.wake();
    });
    target.addEventListener("pointerleave", function () { self.ptr.ts = 0; self.wake(); });
    if (this.motion === "interactive") {
      el.addEventListener("pointerdown", function (e) { var l = local(e); self.ripple(l.x, l.y, 1); }); /* inside the field only */
      this.addPause();
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { self.visible = en[0].isIntersecting; if (self.visible) self.wake(); }).observe(el);
    }
  };

  Host.prototype.addPause = function () {
    var self = this, btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ht-pause" + (this.el.hasAttribute("data-ht-pause-light") ? " ht-pause--light" : "");
    var saved = null;
    try { saved = localStorage.getItem("so-ht-paused"); } catch (e) {}
    this.paused = saved === "1";
    function label() {
      btn.innerHTML = (window.SO ? window.SO.icon(self.paused ? "play" : "pause") : "") + "<span>" + (self.paused ? "Play animation" : "Pause animation") + "</span>";
    }
    label();
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      self.paused = !self.paused;
      try { localStorage.setItem("so-ht-paused", self.paused ? "1" : "0"); } catch (err) {}
      label();
      if (self.paused) self.draw(false); else self.wake();
    });
    btn.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    this.el.appendChild(btn);
  };

  Host.prototype.canAnimate = function () {
    return !!this.motion && !reduceMQ.matches && !this.paused && this.visible && !document.hidden && !root.classList.contains("no-accents");
  };

  Host.prototype.ripple = function (x, y, strength) {
    if (!this.canAnimate()) return;
    if (this.ripples.length > 5) this.ripples.shift();
    this.ripples.push({ x: x, y: y, radius: 0, life: 1, strength: strength == null ? 1 : strength });
    this.wake();
  };

  Host.prototype.wake = function () {
    if (this.running || !this.canAnimate()) return;
    this.running = true;
    this.last = performance.now();
    var self = this;
    requestAnimationFrame(function loop(ts) {
      if (!self.canAnimate()) { self.running = false; self.draw(false); return; }
      var dt = Math.min(0.05, (ts - self.last) / 1000);
      self.last = ts;
      self.time += dt;
      var p = self.ptr, ease = 1 - Math.pow(0.001, dt);       /* frame-rate independent smoothing */
      p.x += (p.tx - p.x) * ease * 0.9;
      p.y += (p.ty - p.y) * ease * 0.9;
      p.s += (p.ts - p.s) * (1 - Math.pow(0.02, dt));
      for (var i = self.ripples.length - 1; i >= 0; i--) {
        var q = self.ripples[i];
        q.radius += dt * 520;
        q.life -= dt / 1.6;
        if (q.life <= 0) self.ripples.splice(i, 1);
      }
      self.draw(true);
      /* soft fields sleep once the pointer has gone; interactive fields keep their slow swell */
      if (self.motion === "soft" && p.ts === 0 && p.s < 0.01 && !self.ripples.length) { self.running = false; self.draw(false); return; }
      requestAnimationFrame(loop);
    });
  };

  function scan(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll("[data-ht]"), function (el) {
      if (el.__ht) return;
      el.__ht = new Host(el);
      hosts.push(el.__ht);
    });
    hosts.forEach(function (h) { h.wake(); });
  }
  function refresh() { hosts.forEach(function (h) { h.setup(); h.wake(); }); }

  function init() {
    scan();
    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(function (entries) {
        entries.forEach(function (en) {
          var h = en.target.__ht;
          if (!h) return;
          var w = Math.round(en.contentRect.width), hh = Math.round(en.contentRect.height);
          if (w !== h.w || hh !== h.h) h.setup();
        });
      });
      hosts.forEach(function (h) { ro.observe(h.el); });
    }
    /* theme or accent switches re-read the colours */
    new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ["data-theme", "class"] });
    if (reduceMQ.addEventListener) reduceMQ.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", function () { hosts.forEach(function (h) { h.wake(); }); });
  }

  window.SOHalftone = {
    ripple: function (el, x, y, s) { if (el && el.__ht) el.__ht.ripple(x, y, s); },
    refresh: refresh,
    scan: scan
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
