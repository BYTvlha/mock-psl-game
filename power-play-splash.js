// Power Play splash. Every frame is a pure function of t (seconds).
// 0 to 3 s: the reveal. 3 to 6 s: a seamless loop (the frame at 6 equals the frame at 3).
const PPSplash = (() => {
  const D = {"shell": "M138.30 117.00L134.10 223.30L0.00 2.10L183.00 0.00L181.00 95.20C176.30 112.70 160.70 120.10 138.30 117.00Z", "key": "M125.10 191.20L60.40 85.00L76.30 71.80L54.60 75.30L16.10 11.70L172.90 10.00L171.20 87.20C171.00 100.10 160.20 107.60 147.60 107.70L128.10 108.30L125.10 191.20Z", "core": "M116.20 160.30L72.80 89.10L120.20 52.40L58.00 64.40L31.70 21.20L162.60 19.50L161.30 83.10C161.30 92.40 154.40 98.00 145.30 98.20L118.40 98.70L116.20 160.30Z", "c1": "M116.20 160.30L72.80 89.10L", "c2": "L58.00 64.40L31.70 21.20L162.60 19.50L161.30 83.10C161.30 92.40 154.40 98.00 145.30 98.20L118.40 98.70L116.20 160.30Z", "A": [72.8, 89.1], "C": [58.0, 64.4], "T": [120.2, 52.4], "word": ["M43.40 29.10C39.80 33.50 34.00 35.60 28.30 35.60L14.80 35.60L14.80 46.70L-0.00 46.70L-0.00 0.00L29.90 0.00C33.00 0.00 35.80 1.20 38.50 2.40C40.30 3.50 42.00 4.70 43.40 6.30C48.20 12.60 48.30 22.70 43.40 29.10ZM32.00 17.70C32.00 16.00 30.80 14.70 29.10 14.60L14.80 14.60L14.80 21.00L28.70 21.00C30.70 21.00 32.00 19.90 32.00 17.70Z", "M81.20 45.50C74.30 48.20 65.80 48.30 58.90 46.10C52.00 43.80 45.90 37.30 45.40 29.00C45.20 24.20 45.80 19.60 48.40 15.60C51.00 11.50 55.10 8.70 59.80 7.40C69.00 4.70 81.60 5.80 88.30 12.90C90.80 15.50 92.40 18.70 93.10 22.10C94.90 32.40 91.00 41.70 81.20 45.50ZM78.90 27.20C79.10 24.00 77.30 21.20 74.20 20.10C71.10 19.00 68.40 19.00 65.40 19.90C62.40 20.80 63.40 20.50 62.60 21.10C59.30 23.70 59.00 28.90 62.00 31.80C64.00 33.70 66.60 34.10 69.20 34.20C74.20 34.20 78.50 32.50 78.90 27.20Z", "M166.50 6.80L165.60 9.30L155.70 35.90L151.50 46.70L133.70 46.70L130.10 36.40L126.80 26.80L125.70 29.60L120.90 43.70L119.80 46.70L102.30 46.70L97.60 34.00L94.60 25.80L87.70 6.80L103.50 6.80L111.70 30.50C112.20 29.50 112.40 28.80 112.60 27.80L116.10 17.30L119.60 6.80L134.20 6.80L136.20 12.70L138.70 20.10L142.30 30.60L144.10 25.30L147.20 16.30L150.50 6.70L166.50 6.70L166.50 6.80Z", "M191.60 33.70L193.80 32.10L208.50 32.10C207.20 39.40 201.50 44.20 194.70 46.30C187.10 48.50 177.40 48.20 170.40 44.50C163.40 40.80 161.20 35.80 160.80 29.30C160.60 26.20 160.70 23.40 161.60 20.30C163.10 15.50 166.30 11.60 170.80 9.20C175.20 6.80 180.20 6.00 185.30 6.00C190.40 6.00 194.30 6.70 198.40 8.80C206.60 12.80 209.50 20.50 209.00 29.60L175.50 29.60C176.70 33.70 181.00 35.20 185.10 35.10C187.30 35.00 189.50 34.80 191.60 33.70ZM193.80 21.60C193.00 19.40 191.40 18.30 189.50 17.60C186.40 16.90 183.30 16.90 180.30 17.70C177.20 18.60 176.90 19.60 176.10 21.60L193.80 21.60Z", "M223.60 29.20L223.60 46.70L208.90 46.70L208.90 6.80L223.40 6.80L223.40 13.50C225.00 11.40 226.50 9.40 228.70 8.10C233.80 5.10 240.30 5.60 245.80 7.50L245.80 20.60C240.60 18.80 233.80 18.60 228.60 20.60L225.90 22.60C224.70 23.50 223.60 27.00 223.60 29.20Z", "M278.30 35.60L263.50 35.60L263.50 46.70L248.50 46.70L248.50 0.00L279.20 0.00C284.60 0.10 291.40 3.50 294.00 8.40C296.60 13.30 297.00 21.20 293.80 27.00C290.80 32.40 284.50 35.60 278.30 35.60ZM280.90 17.20C280.70 15.70 279.60 14.70 278.00 14.60L263.50 14.60L263.50 21.00L277.60 21.00C279.80 21.00 281.10 19.40 280.90 17.20Z", "M295.2 0h14.8v46.6h-14.8Z", "M314.90 45.10C311.10 43.00 309.40 39.30 309.70 35.10C310.20 27.00 317.10 24.70 324.50 23.80L334.60 23.40L342.00 23.40C341.60 20.70 339.80 18.90 337.30 18.30C332.90 17.30 327.00 17.40 325.40 22.10L312.70 22.10C312.70 14.40 317.20 9.90 324.10 7.60C330.50 5.70 337.10 5.60 343.60 7.40C346.10 8.20 348.20 9.20 350.30 10.70C352.40 12.20 355.20 16.30 355.80 19.40L356.60 23.50L356.60 46.70C356.60 46.70 342.40 46.70 342.40 46.70L342.10 39.90L339.30 42.90C335.10 45.90 330.20 47.60 325.00 47.50C321.40 47.50 318.00 46.90 314.90 45.10ZM341.90 31.20L330.20 31.20C327.70 31.20 324.30 31.60 323.90 33.60C323.50 35.60 323.90 35.20 324.30 35.80C324.70 36.40 326.00 36.70 326.90 36.80C331.50 37.20 340.60 36.00 341.90 31.20Z", "M386.10 51.80C384.20 57.00 382.00 61.40 376.50 62.90C371.10 64.50 373.30 63.70 371.70 63.70L359.40 63.70L359.40 53.00L366.30 53.00C368.10 53.00 369.50 52.40 370.60 51.10L372.40 46.80L366.00 46.80L362.70 37.60L357.40 23.70L351.10 6.80L366.60 6.80L368.90 12.80L370.80 17.20L376.70 33.20L382.30 17.50L386.20 6.80L401.70 6.80L398.30 16.70L386.10 51.80Z"]};
  const W = 1080, H = 1920, X = 9.71, K = 2.62, OX = 318, OY = 400, CX = 100, CY = 82;
  const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, p) => a + (b - a) * p;
  const eo = x => 1 - Math.pow(1 - x, 3), eox = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
  const ei = x => x * x * x, eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const eob = (x, s) => { const y = x - 1; return 1 + (s + 1) * y * y * y + s * y * y; };
  // offset rings, innermost first: outer edge in X units, gradient, burst colour
  const R = [
    { n: 2, g: 'g0' }, { n: 4, g: 'lime' }, { n: 6, g: 'g1' }, { n: 7.6, g: 'azure' }, { n: 9.2, g: 'g2' },
    { n: 9.8, g: 'cr' }, { n: 12, g: 'g3' }, { n: 15, g: 'blue', hot: '#4DD8FF' }, { n: 18.5, g: 'g4' },
    { n: 23, g: 'teal', hot: '#4DD8FF' }, { n: 28, g: 'g5' }, { n: 34, g: 'deep', hot: '#4DD8FF' },
  ];
  const G = { // top to bottom, in mark units
    g0: ['#0669A5', '#083645'], g1: ['#0675B7', '#083645'], g2: ['#0676B9', '#083645'], g3: ['#0673B4', '#083645'], g4: ['#0572B2', '#083645'], g5: ['#0570AF', '#083645'],
    lime: ['#E3FF00', '#4DD8FF'], azure: ['#4DD8FF', '#083645'], cr: ['#F8F4ED', '#083645'], blue: ['#1B97E0', '#083645'], teal: ['#0E86CF', '#083645'], deep: ['#0C80C6', '#083645'],
  };
  const span = { lime: [40, 340], azure: [60, 385], cr: [20, 330] };
  const f = v => v.toFixed(2);
  function markup(p) {
    const lg = Object.entries(G).map(([k, c]) => { const s = span[k] || [-40, 400];
      return '<linearGradient id="' + p + k + '" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="' + s[0] + '" y2="' + s[1] + '"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient>'; }).join('');
    const band = (cls, fill) => '<path class="' + p + cls + '" d="' + D.shell + '" fill="' + fill + '" stroke="' + fill + '" stroke-linejoin="miter" stroke-miterlimit="6" stroke-width="0"/>';
    return '<svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Power Play logo animation" style="display:block">' +
      '<defs>' + lg +
      '<linearGradient id="' + p + 'bg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#057BC1"/><stop offset=".2" stop-color="#057BC1"/><stop offset=".78" stop-color="#083645"/><stop offset="1" stop-color="#062B38"/></linearGradient>' +
      '<linearGradient id="' + p + 'st" gradientUnits="userSpaceOnUse" x1="-370" x2="66" y1="270" y2="77"><stop offset="0" stop-color="#4DD8FF" stop-opacity="0"/><stop offset=".7" stop-color="#4DD8FF"/><stop offset="1" stop-color="#F8F4ED"/></linearGradient>' +
      '<clipPath id="' + p + 'cc"><path d="' + D.core + '"/></clipPath>' +
      '<clipPath id="' + p + 'wc"><rect x="-10" y="-8" width="430" height="80"/></clipPath></defs>' +
      '<rect x="-600" width="2280" height="1920" fill="url(#' + p + 'bg)"/>' +
      '<g class="' + p + 'cam">' +
        '<g class="' + p + 'pull">' + [0, 1, 2, 3, 4].map(() => band('t', '#4DD8FF')).join('') + '</g>' +
        '<g class="' + p + 'rings">' + R.slice().reverse().map(r => band('r', 'url(#' + p + r.g + ')') + (r.hot ? band('h', r.hot) : '')).join('') + '</g>' +
        '<path class="' + p + 'shell" d="' + D.shell + '" fill="#057BC1"/><path class="' + p + 'key" d="' + D.key + '" fill="#083645"/>' +
        '<path class="' + p + 'line2" d="' + D.shell + '" fill="none" stroke="#4DD8FF" stroke-width="1.6" pathLength="1"/>' +
        '<path class="' + p + 'core" fill="#E3FF00"/>' +
        '<path class="' + p + 'line" d="' + D.c1.slice(0, -1) + D.c2 + '" fill="none" stroke="#E3FF00" stroke-width="3.4" stroke-linejoin="miter" pathLength="1"/>' +
        '<g clip-path="url(#' + p + 'cc)"><path class="' + p + 'shine" d="M0 -40h26l182 300h-26ZM36 -40h9l182 300h-9Z" fill="#F8F4ED"/></g>' +
        '<g class="' + p + 'streak"><path d="M' + D.A.join(' ') + 'L' + D.C.join(' ') + 'L-370 270Z" fill="url(#' + p + 'st)"/><path d="M' + D.A.join(' ') + 'L' + D.T.join(' ') + 'L' + D.C.join(' ') + 'Z" fill="#F8F4ED"/></g>' +
      '</g>' +
      '<g transform="translate(192 1540) scale(1.73)"><g clip-path="url(#' + p + 'wc)">' + D.word.map(d => '<path class="' + p + 'w" d="' + d + '" fill="#F8F4ED"/>').join('') + '</g></g></svg>';
  }
  function bind(root, p) {
    const q = c => root.querySelector('.' + p + c), qa = c => [...root.querySelectorAll('.' + p + c)];
    const cam = q('cam'), T = qa('t'), Rg = qa('r').reverse(), Hot = qa('h').reverse(), rings = q('rings'), shell = q('shell'), key = q('key'),
      line = q('line'), line2 = q('line2'), core = q('core'), shine = q('shine'), streak = q('streak'), L = qa('w');
    const set = (e, a, v) => e.setAttribute(a, v);
    const about = (e, s) => set(e, 'transform', 'translate(' + CX + ' ' + CY + ') scale(' + f(s) + ') translate(' + -CX + ' ' + -CY + ')');
    const mid = [(D.A[0] + D.C[0]) / 2, (D.A[1] + D.C[1]) / 2], len = Math.hypot(D.T[0] - mid[0], D.T[1] - mid[1]), ux = (D.T[0] - mid[0]) / len, uy = (D.T[1] - mid[1]) / len;
    const hots = R.map((r, i) => r.hot ? i : -1).filter(i => i >= 0);
    return t => {
      // camera: leans in, takes the hit, settles
      const lean = lerp(.9, 1.06, eio(seg(t, 0, .84))), z = t < .84 ? lean : lerp(1.06, 1, eob(seg(t, .84, 1.7), 1.2));
      const kick = t > .84 ? Math.exp(-(t - .84) * 9) * Math.sin((t - .84) * 38) * 12 * (1 - seg(t, 1.3, 1.6)) : 0;
      const k = K * z;
      set(cam, 'transform', 'translate(' + f(OX + CX * (K - k) + kick) + ' ' + f(OY + CY * (K - k) - kick * .45) + ') scale(' + k.toFixed(4) + ')');
      // 1. tonal rings pull in
      const pull = 1 - ei(seg(t, 0, .86));
      T.forEach((e, i) => { const n = (4 - i) * 5.4 + 5; set(e, 'stroke-width', f(2 * X * n * pull)); set(e, 'opacity', f(.12 * (1 - seg(t, .78, .9)) + .001)); });
      // 2. the P draws itself
      const dr = lerp(.56, 1, eio(seg(t, 0, .46)));
      set(line, 'stroke-dasharray', f(dr) + ' 2'); set(line, 'opacity', f(1 - seg(t, .56, .66)));
      const d2 = lerp(.42, 1, eio(seg(t, .04, .62)));
      set(line2, 'stroke-dasharray', d2.toFixed(3) + ' 2'); set(line2, 'opacity', f(.9 * (1 - seg(t, .8, .92))));
      // 3. the strike cuts it
      const sx = lerp(-560, 0, Math.pow(seg(t, .6, .88), 2.2)), cut = clamp(1 + sx / len);
      set(core, 'd', D.c1 + f(lerp(mid[0], D.T[0], cut)) + ' ' + f(lerp(mid[1], D.T[1], cut)) + D.c2);
      set(core, 'opacity', f(seg(t, .46, .58)));
      about(core, lerp(.94, 1, eob(seg(t, .46, .72), 2.2)) + .05 * Math.exp(-Math.max(0, t - .84) * 9) * (t > .84 ? 1 : 0));
      set(streak, 'transform', 'translate(' + f(sx * ux) + ' ' + f(sx * uy) + ')');
      set(streak, 'opacity', f(t < .6 ? 0 : 1 - eo(seg(t, .88, 1.08))));
      // 4. keyline and shell snap on, then the rings go out
      about(key, lerp(.86, 1, eob(seg(t, .86, 1.12), 2))); set(key, 'opacity', f(seg(t, .86, .9)));
      about(shell, lerp(.84, 1, eob(seg(t, .9, 1.2), 2))); set(shell, 'opacity', f(seg(t, .88, .92)));
      set(rings, 'opacity', t < .92 ? 0 : 1);
      const live = eio(seg(t, 2.1, 3)), w = 2 * Math.PI * (t - 3) / 3;
      const ns = R.map((r, i) => { const p = eob(seg(t, .92 + i * .035, 1.72 + i * .05), i < 7 ? 1.25 : .7);
        return Math.max(0, r.n * p + live * .62 * Math.sin(w - r.n * .17) * (i ? 1 : .4)); });
      for (let i = 1; i < ns.length; i++) ns[i] = Math.max(ns[i], ns[i - 1]);
      Rg.forEach((e, i) => set(e, 'stroke-width', f(2 * X * ns[i])));
      Hot.forEach((e, j) => { const i = hots[j]; set(e, 'stroke-width', f(2 * X * ns[i])); set(e, 'opacity', f(.85 * (1 - eo(seg(t, 1.05 + j * .06, 1.75 + j * .1))))); });
      // 5. the name
      L.forEach((e, i) => set(e, 'transform', 'translate(0 ' + f(76 * (1 - eox(seg(t, 1.5 + i * .04, 2.2 + i * .04)))) + ')'));
      // 6. a light crosses the core, once in the reveal and once in every loop
      const sh = t < 3 ? seg(t, 1.75, 2.45) : seg(t, 4.1, 4.9);
      set(shine, 'transform', 'translate(' + f(lerp(-230, 190, eio(sh))) + ' 0)'); set(shine, 'opacity', sh > 0 && sh < 1 ? .6 : 0);
    };
  }
  return { markup, bind };
})();

// PPSplash.play(element, options) starts it. It reveals once (3 s), then loops until you call done().
// options: speed (1 = normal), minimum (seconds before it may leave), maximum (safety limit, seconds), showName (true/false)
PPSplash.play = (el, opts = {}) => {
  const { speed = 1, minimum = 2.4, maximum = 12, showName = true } = opts;
  const id = 'pp' + Math.random().toString(36).slice(2, 7) + '-', still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.innerHTML = PPSplash.markup(id);
  const svg = el.firstElementChild, draw = PPSplash.bind(el, id);
  if (!showName) el.querySelectorAll('.' + id + 'w').forEach(w => { w.style.display = 'none'; });
  const fit = () => svg.setAttribute('preserveAspectRatio', el.clientWidth / el.clientHeight > 9 / 16 ? 'xMidYMid meet' : 'xMidYMid slice');
  const bg = svg.querySelector('rect[width="2280"]'); bg.setAttribute('x', -6000); bg.setAttribute('width', 13080);
  svg.style.overflow = 'visible'; el.style.overflow = 'hidden'; fit(); addEventListener('resize', fit);
  let t0 = null, raf = 0, ended = false, ready = false, resolve; const finished = new Promise(r => { resolve = r; });
  const leave = () => {
    if (ended) return; ended = true; clearTimeout(limit); removeEventListener('resize', fit);
    const a = el.animate(still ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.35)' }], { duration: 420, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' });
    a.onfinish = () => { cancelAnimationFrame(raf); el.remove(); resolve(); };
  };
  const limit = setTimeout(leave, maximum * 1000);
  const frame = now => {
    t0 ??= now; const s = (now - t0) / 1000 * speed;
    if (!still) draw(s < 3 ? s : 3 + (s - 3) % 3);
    if (ready && (still || s >= minimum)) leave();
    raf = requestAnimationFrame(frame);
  };
  draw(still ? 3 : 0); raf = requestAnimationFrame(frame);
  return { done: () => { ready = true; return finished; } };
};
window.PPSplash = PPSplash;
