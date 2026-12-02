/* Tón & Bruma — mascota doble de mrzlabs. SVG plano generado por código.
   Navegador: window.Mascota · Node: require('./mascota.js')
   Uso: Mascota.ton('saludo'), Mascota.bruma('pensando'), Mascota.duo(), Mascota.rostro('feliz') */
(function (root) {
  'use strict';

  const C = {
    verde: '#1A5F58', turq: '#2E9A8C', teja: '#D2703C', tinta: '#16221F', papel: '#F5F2EA',
    pardo: '#8B6B52', pardoOsc: '#5E4535', gris: '#98A09B', grisOsc: '#5F6965',
    crema: '#F0E4CC', canela: '#E0955A', holo: '#CDEBE6', ambar: '#E8A23A', menta: '#BFE3D6', blanco: '#FFFDF7'
  };
  const SW = 3.125; // 4px @ 512px sobre un viewBox de 400
  const MONO_FONT = "IBM Plex Mono, ui-monospace, monospace";

  const rad = d => (d * Math.PI) / 180;
  const fl = (o, c) => (o.mono ? C.tinta : c);
  const st = o => `stroke="${C.tinta}" stroke-width="${o.sw}" stroke-linejoin="round" stroke-linecap="round"`;
  const limb = (o, d, color, w) =>
    `<path d="${d}" fill="none" stroke="${C.tinta}" stroke-width="${w + 2 * o.sw}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${fl(o, color)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const tablet = (o, x, y, rot, w = 96, h = 68) => o.mono ? '' :
    `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="9" fill="${C.holo}" ${st(o)}/>` +
    `<rect x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${w * 0.45}" height="7" rx="3.5" fill="${C.turq}"/>` +
    `<rect x="${-w / 2 + 10}" y="${-h / 2 + 24}" width="${w * 0.7}" height="6" rx="3" fill="${C.turq}" opacity=".6"/>` +
    `<circle cx="${w / 2 - 22}" cy="${h / 2 - 18}" r="8" fill="${C.verde}"/></g>`;

  /* ───────── Tón ───────── */
  const SH = { L: [134, 252], R: [266, 252] };
  const WL = 88;

  function wingGeom(side, w) {
    const sx = side === 'L' ? 1 : -1, [px, py] = SH[side];
    let ang, sc = 1;
    if (Array.isArray(w)) {
      const dx = (w[0] - px) * sx, dy = w[1] - py;
      ang = (Math.atan2(-dx, dy) * 180) / Math.PI;
      sc = Math.min(1.25, Math.max(0.7, Math.hypot(dx, dy) / WL));
    } else if (typeof w === 'object') { ang = w.ang; sc = w.sc || 1; } else ang = w;
    const a = rad(ang), lx = -6 * sc, ly = WL * sc;
    const x = lx * Math.cos(a) - ly * Math.sin(a), y = lx * Math.sin(a) + ly * Math.cos(a);
    return { side, ang, sc, tip: [px + sx * x, py + y] };
  }

  function wing(o, g) {
    const [px, py] = SH[g.side], sx = g.side === 'L' ? 1 : -1;
    return `<g transform="translate(${px} ${py}) scale(${sx} 1) rotate(${g.ang}) scale(${g.sc})">` +
      `<path d="M0 -4C-28 4 -36 52 -20 86C-10 94 6 74 10 42C12 22 8 4 0 -4Z" fill="${fl(o, C.pardoOsc)}" ${st(o)}/></g>`;
  }

  function eye(o, cx, cy, kind, look) {
    if (kind === 'happy') return `<path d="M${cx - 24} ${cy + 6}Q${cx} ${cy - 24} ${cx + 24} ${cy + 6}" fill="none" stroke="${C.tinta}" stroke-width="${o.sw * 1.8}" stroke-linecap="round"/>`;
    const pr = kind === 'wide' ? 8 : 13, px = cx + look[0] * 9, py = cy + look[1] * 9;
    return `<circle cx="${cx}" cy="${cy}" r="25" fill="${o.mono ? C.papel : C.blanco}" ${st(o)}/>` +
      `<circle cx="${px}" cy="${py}" r="${pr}" fill="${C.tinta}"/>` +
      (o.simple ? '' : `<circle cx="${px - 4}" cy="${py - 4}" r="3.6" fill="#fff"/>`);
  }

  function mouth(o, kind) {
    const tj = fl(o, C.teja);
    const beak = `<path d="M186 150L214 150L200 172Z" fill="${tj}" ${st(o)}/>`;
    if (kind === 'open') return `<path d="M187 172Q200 204 213 172Z" fill="${C.tinta}"/><ellipse cx="200" cy="189" rx="7" ry="4" fill="${C.teja}"/>` + `<path d="M184 150L216 150L200 170Z" fill="${tj}" ${st(o)}/>`;
    if (kind === 'o') return beak + `<ellipse cx="200" cy="186" rx="6" ry="7" fill="${C.tinta}"/>`;
    if (kind === 'flat') return beak + `<path d="M191 184H209" stroke="${C.tinta}" stroke-width="${o.sw * 1.3}" stroke-linecap="round"/>`;
    return beak + `<path d="M187 183Q200 193 213 183" fill="none" stroke="${C.tinta}" stroke-width="${o.sw * 1.3}" stroke-linecap="round"/>`;
  }

  function tonHead(o, p) {
    const id = 'c' + (++tonHead.n);
    const look = p.look || [0, 0], ek = p.eyes || 'open';
    return `<g transform="rotate(${p.tilt || 0} 200 215)">` +
      `<path d="M168 92C172 62 184 34 200 12C206 38 218 60 230 92Z" fill="${fl(o, C.gris)}" ${st(o)}/>` +
      `<path d="M214 90C222 70 236 56 252 50C250 66 246 82 240 98Z" fill="${fl(o, C.gris)}" ${st(o)}/>` +
      `<g transform="rotate(${p.feather || 0} 160 96)"><path d="M160 96C150 74 126 70 114 48C130 46 142 54 150 64C158 74 164 84 164 96Z" fill="${fl(o, C.grisOsc)}" ${st(o)}/></g>` +
      `<clipPath id="${id}"><ellipse cx="200" cy="140" rx="84" ry="74"/></clipPath>` +
      `<ellipse cx="200" cy="140" rx="84" ry="74" fill="${fl(o, C.crema)}"/>` +
      (o.mono ? '' : `<g clip-path="url(#${id})"><path d="M100 40H300V104Q200 124 100 104Z" fill="${C.gris}"/><path d="M96 100Q200 90 304 100L304 160Q200 176 96 160Z" fill="${C.grisOsc}"/></g>`) +
      `<ellipse cx="200" cy="140" rx="84" ry="74" fill="none" ${st(o)}/>` +
      eye(o, 164, 130, ek, look) + eye(o, 236, 130, ek, look) +
      mouth(o, p.mouth || 'smile') + `</g>`;
  }
  tonHead.n = 0;

  function nest(o) {
    return `<path d="M86 350Q200 424 314 350Q304 394 200 398Q96 394 86 350Z" fill="${fl(o, C.pardo)}" ${st(o)}/>` +
      (o.mono ? '' : line('M104 368L160 384M134 388L196 376M232 380L292 362M262 390L222 394', C.pardoOsc, 5));
  }

  function tonFx(o, p, L, R) {
    const out = [];
    for (const f of p.fx || []) {
      if (f === 'wave') { const [x, y] = R.tip; out.push(line(`M${x + 16} ${y - 18}Q${x + 34} ${y} ${x + 16} ${y + 18}M${x + 30} ${y - 28}Q${x + 56} ${y} ${x + 30} ${y + 28}`, C.turq, 4.5)); }
      if (f === 'sparks') { const [x, y] = R.tip; out.push(line(`M${x + 14} ${y - 18}L${x + 26} ${y - 30}M${x + 20} ${y - 6}L${x + 36} ${y - 8}M${x + 12} ${y + 8}L${x + 24} ${y + 18}`, C.teja, 4.5)); }
      if (f === 'sweat') out.push(`<path d="M300 96C292 112 288 120 300 128C312 120 308 112 300 96Z" fill="${C.turq}" ${st(o)}/>`);
      if (f === 'twig') out.push(limb(o, 'M236 388L338 378', C.pardo, 6) + limb(o, 'M296 382L318 360', C.pardo, 5));
      if (f === 'confetti') [[62, 74, C.teja], [334, 56, C.turq], [92, 26, C.verde], [312, 126, C.teja], [48, 150, C.turq], [356, 176, C.verde]]
        .forEach(([x, y, c], i) => out.push(`<rect x="${x}" y="${y}" width="14" height="8" rx="2" fill="${c}" transform="rotate(${i * 37} ${x} ${y})"/>`));
    }
    return o.mono ? [] : out;
  }

  const TON = {
    reposo:      { wingL: 12, wingR: 12, mouth: 'smile' },
    saludo:      { wingL: 12, wingR: [318, 120], mouth: 'smile', fx: ['wave'] },
    explicando:  { wingL: 12, wingR: [326, 232], look: [0.9, 0.1], tilt: 4, mouth: 'smile', props: [{ x: 342, y: 190, rot: 8, w: 84, h: 60 }] },
    trabajando:  { nest: true, wingL: [170, 328], wingR: [240, 334], look: [-0.2, 0.8], tilt: -5, mouth: 'flat', cable: true, fx: ['sparks'] },
    volando:     { fly: true, wingL: { ang: 150, sc: 1.3 }, wingR: { ang: 50, sc: 1.25 }, look: [0.5, -0.2], mouth: 'smile' },
    pensando:    { wingL: 12, wingR: [222, 204], look: [-0.5, -0.7], tilt: -8, mouth: 'flat' },
    celebrando:  { wingL: [58, 118], wingR: [342, 118], eyes: 'happy', mouth: 'open', jump: true, fx: ['confetti'] },
    error:       { wingL: [146, 118], wingR: 12, eyes: 'wide', mouth: 'o', feather: -64, tilt: 6, fx: ['sweat', 'twig'] }
  };
  const ROSTROS = {
    neutral:     { mouth: 'smile' },
    curioso:     { look: [0.7, -0.2], tilt: -10, mouth: 'o' },
    alegre:      { eyes: 'happy', mouth: 'open' },
    pensativo:   { look: [-0.6, -0.8], tilt: 7, mouth: 'flat' },
    preocupado:  { eyes: 'wide', mouth: 'flat', feather: -64, fx: ['sweat'] }
  };

  function tonBody(p, o) {
    const L = wingGeom('L', p.wingL ?? 12), R = wingGeom('R', p.wingR ?? 12), s = [];
    s.push(`<path d="M236 326L302 368L238 354Z" fill="${fl(o, C.pardoOsc)}" ${st(o)}/>`);
    if (!p.fly) for (const x of [176, 224]) s.push(limb(o, `M${x} 350V372`, C.teja, 5), limb(o, `M${x - 16} 378L${x} 372L${x + 16} 378`, C.teja, 5));
    s.push(`<path d="M128 232C110 300 138 354 200 356C262 354 290 300 272 232Z" fill="${fl(o, C.pardo)}" ${st(o)}/>`);
    if (!o.mono) {
      s.push(`<ellipse cx="200" cy="298" rx="46" ry="54" fill="${C.crema}"/>`);
      s.push(`<path d="M130 196C154 228 246 228 270 196L268 228C244 246 156 246 132 228Z" fill="${C.canela}"/>`);
      if (!o.simple) s.push(`<path d="M192 256v20a7 7 0 0 0 14 0v-16a3.5 3.5 0 0 0-7 0v14" fill="none" stroke="${C.turq}" stroke-width="3.5" stroke-linecap="round"/>`);
    }
    if (p.nest) s.push(nest(o));
    s.push(tonHead(o, p), wing(o, L), wing(o, R));
    if (p.cable && !o.mono) {
      const [ax, ay] = L.tip, [bx, by] = R.tip;
      s.push(limb(o, `M${ax} ${ay}Q${(ax + bx) / 2} ${ay + 46} ${bx} ${by}`, C.turq, 5), limb(o, `M${bx} ${by}Q${bx + 56} ${by + 6} ${bx + 70} ${by + 54}`, C.turq, 5),
        `<rect x="${bx - 7}" y="${by - 10}" width="14" height="20" rx="4" fill="${C.teja}" ${st(o)}/>`);
    }
    for (const t of p.props || []) s.push(tablet(o, t.x, t.y, t.rot, t.w, t.h));
    s.push(...tonFx(o, p, L, R));
    let g = s.join('');
    if (p.fly) g = `<g transform="rotate(-16 200 230)">${g}</g>` + (o.mono ? '' : line('M296 336H350M290 304H338M300 272H342', C.turq, 5));
    if (p.jump) g = (o.mono ? '' : `<ellipse cx="200" cy="390" rx="62" ry="7" fill="${C.tinta}" opacity=".12"/>`) + `<g transform="translate(0 -12)">${g}</g>`;
    return g;
  }

  /* ───────── Bruma ───────── */
  const BRUMA = {
    reposo:      { mouth: 'smile' },
    pensando:    { look: [0.6, -0.6], mouth: 'flat', armR: [232, 272, 292, 292] },
    celebrando:  { jump: true, eyes: 'happy', mouth: 'open', armL: [62, 138, 66, 236], armR: [338, 138, 334, 236] },
    trabajando:  { look: [0, 0.6], mouth: 'smile', tablet: true, armL: [146, 324, 100, 332], armR: [262, 298, 304, 332] },
    preguntando: { look: [0.4, -0.3], mouth: 'o', ask: true, armR: [296, 196, 326, 264] }
  };

  function brumaEye(o, cx, kind, look) {
    const cy = 164;
    if (kind === 'happy') return `<circle cx="${cx}" cy="${cy}" r="38" fill="${fl(o, C.turq)}" ${st(o)}/><path d="M${cx - 22} ${cy + 8}Q${cx} ${cy - 22} ${cx + 22} ${cy + 8}" fill="none" stroke="${C.tinta}" stroke-width="${o.sw * 1.8}" stroke-linecap="round"/>`;
    const px = cx + look[0] * 10, py = cy + look[1] * 10;
    return `<circle cx="${cx}" cy="${cy}" r="38" fill="${fl(o, C.turq)}" ${st(o)}/>` +
      `<circle cx="${cx}" cy="${cy}" r="27" fill="${o.mono ? C.papel : C.ambar}" ${st(o)}/>` +
      `<circle cx="${px}" cy="${py}" r="14" fill="${C.tinta}"/>` + (o.simple ? '' : `<circle cx="${px - 5}" cy="${py - 5}" r="4.5" fill="#fff"/>`);
  }

  function brumaBody(p, o) {
    const s = [], arm = (side, a) => {
      const [hx, hy, qx, qy] = a, [sx, sy] = side === 'L' ? [120, 284] : [280, 284];
      return limb(o, `M${sx} ${sy}Q${qx} ${qy} ${hx} ${hy}`, C.turq, 24) + `<circle cx="${hx}" cy="${hy}" r="11" fill="${fl(o, C.ambar)}" ${st(o)}/>`;
    };
    for (const sx of [-1, 1]) {
      const cx = 200 + sx * 88;
      s.push(`<ellipse cx="${cx}" cy="318" rx="44" ry="34" transform="rotate(${20 * sx} ${cx} 318)" fill="${fl(o, C.turq)}" ${st(o)}/>`,
        `<ellipse cx="${200 + sx * 122}" cy="366" rx="36" ry="11" fill="${fl(o, C.ambar)}" ${st(o)}/>`);
    }
    s.push(`<path d="M108 262C98 330 140 358 200 358C260 358 302 330 292 262Z" fill="${fl(o, C.turq)}" ${st(o)}/>`);
    if (!o.mono) s.push(`<ellipse cx="200" cy="316" rx="58" ry="38" fill="${C.menta}"/>`);
    s.push(`<ellipse cx="200" cy="214" rx="104" ry="64" fill="${fl(o, C.turq)}" ${st(o)}/>`);
    const ek = p.eyes || 'open', lk = p.look || [0, 0];
    s.push(brumaEye(o, 146, ek, lk), brumaEye(o, 254, ek, lk));
    if (!o.mono && !o.simple) s.push(`<circle cx="186" cy="206" r="3" fill="${C.tinta}"/><circle cx="214" cy="206" r="3" fill="${C.tinta}"/>`);
    const m = p.mouth || 'smile', mk = { stroke: C.tinta, 'stroke-width': o.sw * 1.3 };
    if (m === 'open') s.push(`<path d="M140 236Q200 298 260 236Q200 250 140 236Z" fill="${C.tinta}"/>`, o.mono ? '' : `<ellipse cx="200" cy="268" rx="18" ry="8" fill="${C.teja}"/>`);
    else if (m === 'o') s.push(`<ellipse cx="200" cy="256" rx="12" ry="14" fill="${C.tinta}"/>`);
    else if (m === 'flat') s.push(`<path d="M168 250H232" stroke="${mk.stroke}" stroke-width="${mk['stroke-width']}" stroke-linecap="round"/>`);
    else s.push(`<path d="M136 238Q200 282 264 238" fill="none" stroke="${mk.stroke}" stroke-width="${mk['stroke-width']}" stroke-linecap="round"/>`);
    if (p.tablet) s.push(tablet(o, 204, 308, -6, 120, 84));
    s.push(arm('L', p.armL || [140, 350, 96, 324]), arm('R', p.armR || [260, 350, 304, 324]));
    if (p.ask && !o.mono) s.push(`<g transform="translate(300 62)"><path d="M-30 -34H30A20 20 0 0 1 50 -14V2A20 20 0 0 1 30 22H-6L-30 42L-24 22H-30A20 20 0 0 1 -50 2V-14A20 20 0 0 1 -30 -34Z" fill="${C.papel}" ${st(o)}/><text x="0" y="8" text-anchor="middle" font-family="${MONO_FONT}" font-weight="700" font-size="28" fill="${C.verde}">¿?</text></g>`);
    let g = s.join('');
    if (p.jump) g = (o.mono ? '' : `<ellipse cx="200" cy="390" rx="70" ry="7" fill="${C.tinta}" opacity=".12"/>`) + `<g transform="translate(0 -16)">${g}</g>`;
    return g;
  }

  /* ───────── API ───────── */
  const opts = o => Object.assign({ sw: SW, mono: false, simple: false }, o);
  const wrap = (inner, vb, label) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}"><title>${label}</title>${inner}</svg>`;

  function duoInner(o) {
    return `<g transform="translate(-34 8) scale(.94)">${tonBody({ wingL: 12, wingR: [334, 292], look: [0.9, 0.35], tilt: 5, mouth: 'smile' }, o)}</g>` +
      `<g transform="translate(222 205) scale(.46)">${brumaBody({ look: [-0.3, -0.7], mouth: 'o', ask: true, armR: [296, 196, 326, 264] }, o)}</g>`;
  }

  const api = {
    colors: C,
    names: { ton: Object.keys(TON).filter(n => n !== 'reposo'), bruma: Object.keys(BRUMA).filter(n => n !== 'reposo'), rostros: Object.keys(ROSTROS) },
    ton: (name = 'reposo', o) => wrap(tonBody(TON[name], opts(o)), '0 0 400 400', `Tón, ${name}`),
    bruma: (name = 'reposo', o) => wrap(brumaBody(BRUMA[name], opts(o)), '0 0 400 400', `Bruma, ${name}`),
    duo: o => wrap(duoInner(opts(o)), '0 0 400 400', 'Tón y Bruma'),
    rostro: (name = 'neutral', o) => {
      o = opts(o);
      const p = ROSTROS[name];
      const inner = `<path d="M128 232C110 300 138 354 200 356C262 354 290 300 272 232Z" fill="${fl(o, C.pardo)}" ${st(o)}/>` +
        (o.mono ? '' : `<path d="M130 196C154 228 246 228 270 196L268 228C244 246 156 246 132 228Z" fill="${C.canela}"/>`) +
        tonHead(o, p) + tonFx(o, p, wingGeom('L', 12), wingGeom('R', 12)).join('');
      return wrap(inner, '84 6 232 232', `Tón, cara ${name}`);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Mascota = api;
})(typeof window !== 'undefined' ? window : globalThis);
