// Láminas esquemáticas de técnicas de sushi y sashimi.
// Dibujos originales (composición propia): tinta #1a1a1a y un solo acento verde.
// Forma: DIBUJOS[id] = { titulo, pie, pasos: [{ svg, txt }] }

const T = '#1a1a1a';
const V = '#0b5d3b';
const f = (n) => (Math.round(n * 10) / 10).toString();

function svg(label, cuerpo) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-label="${label}" fill="none" stroke="${T}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${cuerpo}</svg>`;
}

// --- Acento: flechas, cotas, rótulos -------------------------------------
function punta(x, y, ang, t = 8) {
  const a1 = ang + Math.PI * 0.82, a2 = ang - Math.PI * 0.82;
  return `<path d="M${f(x + t * Math.cos(a1))},${f(y + t * Math.sin(a1))} L${f(x)},${f(y)} L${f(x + t * Math.cos(a2))},${f(y + t * Math.sin(a2))}" stroke="${V}"/>`;
}
function flecha(x1, y1, x2, y2) {
  return `<path d="M${f(x1)},${f(y1)} L${f(x2)},${f(y2)}" stroke="${V}"/>` + punta(x2, y2, Math.atan2(y2 - y1, x2 - x1));
}
function curva(x1, y1, cx, cy, x2, y2, dash = '') {
  const d = dash ? ` stroke-dasharray="${dash}"` : '';
  return `<path d="M${f(x1)},${f(y1)} Q${f(cx)},${f(cy)} ${f(x2)},${f(y2)}" stroke="${V}"${d}/>` + punta(x2, y2, Math.atan2(y2 - cy, x2 - cx));
}
function cota(x1, y1, x2, y2) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return `<path d="M${f(x1)},${f(y1)} L${f(x2)},${f(y2)}" stroke="${V}" stroke-width="1.4"/>` + punta(x2, y2, a, 6) + punta(x1, y1, a + Math.PI, 6);
}
function rotulo(x, y, txt, anchor = 'middle', size = 12) {
  return `<text x="${f(x)}" y="${f(y)}" fill="${V}" stroke="none" font-family="system-ui, -apple-system, sans-serif" font-size="${size}" font-weight="600" text-anchor="${anchor}">${txt}</text>`;
}
function corte(d) {
  return `<path d="${d}" stroke="${V}" stroke-width="2" stroke-dasharray="6 4"/>`;
}

// --- Objetos -----------------------------------------------------------
// Cuchillo de perfil. Origen = talón del lomo; la hoja va hacia +x, el filo hacia +y.
function cuchillo(transform, largo = 130) {
  return `<g transform="${transform}">` +
    `<path d="M0,0 H${largo} Q${largo + 16},3 ${largo + 26},22 H0 Z" fill="#fff"/>` +
    `<path d="M2,15 H${largo + 18}" stroke-width="1"/>` +
    `<rect x="-62" y="2" width="58" height="16" rx="6" fill="#fff"/>` +
    `<path d="M-14,2 V18" stroke-width="1.2"/>` +
    `</g>`;
}
// Cuchillo de canto (se ve el lomo): cuña fina + mango. tip = punta; (dx,dy) hacia el mango.
function cuchilloCanto(tx, ty, dx, dy, hoja = 80, mango = 50) {
  const L = Math.hypot(dx, dy); dx /= L; dy /= L;
  const nx = -dy, ny = dx;
  const sx = tx + dx * hoja, sy = ty + dy * hoja;
  const h0x = sx + dx * 3, h0y = sy + dy * 3, h1x = h0x + dx * mango, h1y = h0y + dy * mango;
  return `<path d="M${f(tx)},${f(ty)} L${f(sx + nx * 3)},${f(sy + ny * 3)} L${f(sx - nx * 3)},${f(sy - ny * 3)} Z" fill="#fff"/>` +
    `<path d="M${f(h0x + nx * 5)},${f(h0y + ny * 5)} L${f(h1x + nx * 5)},${f(h1y + ny * 5)} Q${f(h1x + dx * 4)},${f(h1y + dy * 4)} ${f(h1x - nx * 5)},${f(h1y - ny * 5)} L${f(h0x - nx * 5)},${f(h0y - ny * 5)} Z" fill="#fff"/>`;
}
// Hoja en sección (como si se cortara el cuchillo de través): cuña fina, filo en (tx,ty).
function seccionHoja(tx, ty, dx, dy, alto = 46, grueso = 6) {
  const L = Math.hypot(dx, dy); dx /= L; dy /= L;
  const nx = -dy * grueso / 2, ny = dx * grueso / 2;
  const sx = tx + dx * alto, sy = ty + dy * alto;
  return `<path d="M${f(tx)},${f(ty)} L${f(sx + nx)},${f(sy + ny)} L${f(sx - nx)},${f(sy - ny)} Z" fill="#fff" stroke-width="1.6"/>`;
}
// Pescado de perfil, cabeza a la izquierda, largo 220, alto ±40.
function pescado(transform, sinCabeza = false) {
  const cuerpo = sinCabeza
    ? 'M6,-33 C60,-40 140,-34 190,-8 L220,-30 L214,0 L220,30 L190,8 C140,34 60,40 0,33 Z'
    : 'M0,0 C22,-38 140,-42 190,-8 L220,-30 L214,0 L220,30 L190,8 C140,40 22,38 0,0 Z';
  let s = `<g transform="${transform}"><path d="${cuerpo}" fill="#fff"/>`;
  s += '<path d="M95,-35 L112,-50 L140,-30" stroke-width="1.4"/>';
  s += '<path d="M120,34 L132,44 L150,30" stroke-width="1.4"/>';
  s += '<path d="M60,4 C90,0 150,-2 200,0" stroke-width="1" stroke-dasharray="3 4"/>';
  if (!sinCabeza) {
    s += '<circle cx="20" cy="-7" r="3.5" fill="#fff"/><circle cx="20" cy="-7" r="1" fill="#1a1a1a" stroke="none"/>';
    s += '<path d="M44,-26 Q54,0 44,26" stroke-width="1.6"/>';
    s += '<path d="M3,3 L12,4" stroke-width="1.2"/>';
    s += '<path d="M56,6 L72,14 L60,18 Z" stroke-width="1.2"/>';
  } else {
    s += '<path d="M6,-33 Q10,0 0,33" stroke-width="1.2"/>';
    s += '<ellipse cx="4" cy="0" rx="2.5" ry="3" stroke-width="1.2"/>';
  }
  return s + '</g>';
}
// Sección de pescado (de pie, lomo arriba).
function seccionPez(cx, cy) {
  return `<path d="M${cx},${cy - 40} C${cx + 22},${cy - 38} ${cx + 24},${cy + 20} ${cx},${cy + 40} C${cx - 24},${cy + 20} ${cx - 22},${cy - 38} ${cx},${cy - 40} Z" fill="#fff"/>` +
    `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#fff"/>` +
    `<path d="M${cx},${cy - 4.5} V${cy - 36} M${cx},${cy + 4.5} V${cy + 36}" stroke-width="1" stroke-dasharray="2 3"/>`;
}
// Granos de arroz dentro de una elipse (pseudoaleatorio fijo).
function granos(cx, cy, rx, ry, n, semilla = 7) {
  let s = '', r = semilla;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * 0.8;
    const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="2.8" ry="1.5" transform="rotate(${f(rnd() * 180)} ${f(x)} ${f(y)})" stroke-width="0.9"/>`;
  }
  return s;
}
function granosRect(x, y, w, h, n, semilla = 3) {
  return granos(x + w / 2, y + h / 2, w / 2 / 0.82, h / 2 / 0.82, n, semilla)
    .replace(/<ellipse cx="([\d.-]+)" cy="([\d.-]+)"[^>]*>/g, (m, a, b) => {
      const X = +a, Y = +b;
      return (X > x + 3 && X < x + w - 3 && Y > y + 3 && Y < y + h - 3) ? m : '';
    });
}
// Dos yemas de dedo vistas de lado (cápsulas con uña).
function dedos(x, y, largo = 70) {
  let s = '';
  for (const dx of [0, 21]) {
    const X = x + dx;
    s += `<path d="M${X},${y - largo} V${y - 9} Q${X},${y} ${X + 9},${y} Q${X + 18},${y} ${X + 18},${y - 9} V${y - largo}" fill="#fff"/>`;
    s += `<path d="M${X + 4},${y - 12} Q${X + 9},${y - 20} ${X + 14},${y - 12}" stroke-width="1.1"/>`;
    s += `<path d="M${X + 5},${y - 34} Q${X + 9},${y - 31} ${X + 13},${y - 34} M${X + 5},${y - 60} Q${X + 9},${y - 57} ${X + 13},${y - 60}" stroke-width="1"/>`;
  }
  return s;
}

// =======================================================================
export const DIBUJOS = {};

// 1. SANMAI-OROSHI -------------------------------------------------------
DIBUJOS['sanmai-oroshi'] = {
  titulo: 'Sanmai-oroshi: filetear en tres partes',
  pie: 'Dos filetes y la espina central. Se hace con deba, el pescado tumbado sobre la tabla.',
  pasos: [
    {
      svg: svg('Pescado de perfil con la línea de corte detrás de las agallas y el cuchillo de canto',
        pescado('translate(70,112)') +
        corte('M128,64 L115,158') +
        cuchilloCanto(121, 112, 0.14, -1, 58, 42) +
        flecha(160, 30, 154, 70)),
      txt: 'Quita la cabeza con un corte en diagonal justo detrás de las agallas.',
    },
    {
      svg: svg('Corte a lo largo del lomo hasta la espina, de perfil y en sección',
        pescado('translate(14,118) scale(0.88)', true) +
        corte('M180,107 C140,94 60,86 22,90') +
        punta(22, 90, Math.PI + 0.1) +
        cuchillo('translate(205,52) scale(-0.72,0.72)', 120) +
        seccionPez(276, 112) +
        `<path d="M273,72 L274,105" stroke="${V}" stroke-width="2.2"/>` + punta(274, 105, Math.PI / 2, 7)),
      txt: 'Abre por el lomo, de la cola hacia la cabeza, hasta tocar la espina.',
    },
    {
      svg: svg('Corte a lo largo del vientre hasta la espina, de perfil y en sección',
        pescado('translate(14,98) scale(0.88)', true) +
        corte('M22,120 C60,124 140,118 180,102') +
        punta(180, 102, -0.35) +
        cuchillo('translate(70,150) scale(0.72)', 120) +
        seccionPez(276, 98) +
        `<path d="M273,138 L274,104" stroke="${V}" stroke-width="2.2"/>` + punta(274, 104, -Math.PI / 2, 7)),
      txt: 'Da la vuelta y abre por el vientre, de la cabeza a la cola, también hasta la espina.',
    },
    {
      svg: svg('Las tres piezas: dos filetes y la espina en medio',
        // filete superior
        '<path d="M30,34 C90,22 170,28 220,44 C170,56 90,58 30,52 Z" fill="#fff"/>' +
        // espina
        '<path d="M30,100 H212" />' +
        '<path d="M212,100 L232,86 L228,100 L232,114 Z" fill="#fff"/>' +
        Array.from({ length: 9 }, (_, i) => {
          const x = 40 + i * 18, l = 15 - i * 0.9;
          return `<path d="M${x},100 L${x + 7},${f(100 - l)} M${x},100 L${x + 7},${f(100 + l)}" stroke-width="1.2"/>`;
        }).join('') +
        // filete inferior
        '<path d="M30,148 C90,142 170,144 220,156 C170,172 90,178 30,166 Z" fill="#fff"/>' +
        rotulo(16, 48, '1') + rotulo(16, 105, '2') + rotulo(16, 162, '3') +
        // sección separada
        `<path d="M272,58 C252,62 250,112 272,140 Z" fill="#fff" transform="translate(-10,0)"/>` +
        `<path d="M276,58 C298,62 300,112 276,140 Z" fill="#fff" transform="translate(10,0)"/>` +
        '<circle cx="274" cy="99" r="4.5" fill="#fff"/><path d="M274,94 V58 M274,104 V140" stroke-width="1.2"/>' +
        flecha(252, 168, 236, 168) + flecha(296, 168, 312, 168)),
      txt: 'Desliza la hoja sobre la espina y suelta el filete. Repite por el otro lado: dos filetes y la espina.',
    },
  ],
};

// 2. SAKUDORI ------------------------------------------------------------
const filete = 'M20,100 Q40,52 130,50 Q240,52 300,98 Q240,150 130,150 Q40,148 20,100 Z';
DIBUJOS['sakudori'] = {
  titulo: 'Sakudori: del lomo a los bloques',
  pie: 'En pescados grandes (bonito, atún, salmón) cada filete se parte en lomo y vientre, y luego en bloques regulares (saku).',
  pasos: [
    {
      svg: svg('Filete visto desde arriba con la línea de espinas, la carne oscura en el centro y dos cortes a los lados',
        `<path d="${filete}" fill="#fff"/>` +
        // sangacho (carne oscura), rayado
        '<path d="M44,96 Q160,90 288,97 Q160,108 44,104 Z" fill="#fff" stroke-width="1.2"/>' +
        Array.from({ length: 30 }, (_, i) => {
          const x = 52 + i * 8;
          return `<path d="M${x},${f(103 - (x > 200 ? (x - 200) / 30 : 0))} L${x + 5},${f(95 + (x > 200 ? (x - 200) / 40 : 0))}" stroke-width="0.9"/>`;
        }).join('') +
        // línea de espinas
        Array.from({ length: 12 }, (_, i) => `<path d="M${50 + i * 10},86 l5,-5" stroke-width="1.3"/>`).join('') +
        corte('M30,88 Q160,78 294,94') +
        corte('M30,112 Q160,120 294,101')),
      txt: 'Localiza la línea de espinas y la franja oscura (sangacho) en el centro del filete.',
    },
    {
      svg: svg('Sección del filete: la cuña central sale y quedan dos piezas, lomo y vientre',
        '<path d="M20,162 H300" stroke-width="1.2"/>' +
        '<path d="M28,160 C28,98 74,72 138,71 L148,160 Z" fill="#fff"/>' +
        '<path d="M292,160 C292,98 246,72 182,71 L172,160 Z" fill="#fff"/>' +
        '<path d="M146,50 L174,50 L160,124 Z" fill="#fff"/>' +
        '<path d="M150,58 L168,56 M152,68 L167,65 M154,78 L165,75 M155,88 L164,86 M157,98 L163,96 M158,108 L162,107" stroke-width="0.9"/>' +
        flecha(160, 46, 160, 14) +
        flecha(110, 120, 80, 120) + flecha(210, 120, 240, 120)),
      txt: 'Retira la cuña de espinas y sangacho: quedan el lomo y el vientre por separado.',
    },
    {
      svg: svg('Pieza alargada en perspectiva con tres cortes que la dividen en cuatro bloques',
        '<path d="M30,100 H260 V150 H30 Z" fill="#fff"/>' +
        '<path d="M30,100 L56,76 H286 L260,100" fill="#fff"/>' +
        '<path d="M260,150 L286,126 V76" fill="#fff"/>' +
        corte('M87,150 V100 L113,76') + corte('M145,150 V100 L171,76') + corte('M202,150 V100 L228,76') +
        cota(300, 128, 300, 80) + rotulo(306, 60, '2–3 cm', 'end', 11)),
      txt: 'Corta cada pieza en bloques rectangulares de 2–3 cm de grosor: son los saku.',
    },
  ],
};

// 3. HIRA / SOGI ---------------------------------------------------------
DIBUJOS['hira-sogi'] = {
  titulo: 'Hira-zukuri y sogi-zukuri',
  pie: 'Siempre con yanagiba y en una sola pasada, tirando del cuchillo: nunca serrar.',
  pasos: [
    {
      svg: svg('Cuchillo largo sobre el bloque; la flecha indica tirar de la hoja hacia el mango en una sola pasada',
        '<path d="M14,166 H306" stroke-width="1.2"/>' +
        '<path d="M70,128 H230 V166 H70 Z" fill="#fff"/>' +
        '<path d="M70,128 L86,116 H246 L230,128" fill="#fff"/><path d="M230,166 L246,154 V116" fill="#fff"/>' +
        cuchillo('translate(250,104) scale(-1,1)', 150) +
        curva(78, 84, 160, 66, 246, 86)),
      txt: 'Apoya el talón de la hoja y tira hacia ti en una sola pasada hasta la punta.',
    },
    {
      svg: svg('Hira-zukuri en sección: hoja vertical a 90 grados y lonchas gruesas de un centímetro',
        '<path d="M10,162 H310" stroke-width="1.2"/>' +
        '<path d="M30,120 H170 V160 H30 Z" fill="#fff"/>' +
        corte('M170,60 V160') +
        seccionHoja(170, 150, 0, -1, 70, 7) +
        '<path d="M156,160 V146 H170" stroke="' + V + '" stroke-width="1.4"/>' +
        rotulo(150, 156, '90°', 'end', 12) +
        // lonchas gruesas apoyadas unas en otras
        '<path d="M200,160 H218 V120 H200 Z" fill="#fff"/>' +
        '<path d="M226,160 H244 V120 H226 Z" fill="#fff"/>' +
        '<path d="M252,160 H270 V120 H252 Z" fill="#fff"/>' +
        cota(250, 176, 272, 176) + rotulo(261, 194, '~1 cm', 'middle', 11)),
      txt: 'Hira-zukuri: hoja recta (90°), lonchas gruesas de aproximadamente 1 cm. Para atún, salmón o bonito.',
    },
    {
      svg: svg('Sogi-zukuri en sección: hoja inclinada a 45 grados y láminas finas y anchas',
        '<path d="M10,162 H310" stroke-width="1.2"/>' +
        '<path d="M140,160 L100,120 H300 V160 Z" fill="#fff"/>' +
        corte('M150,170 L78,98') +
        seccionHoja(132, 152, -1, -1, 70, 7) +
        `<path d="M112,160 A28,28 0 0 1 120.2,140.2" stroke="${V}" stroke-width="1.4"/>` +
        rotulo(104, 156, '45°', 'end', 12) +
        // láminas finas tumbadas
        '<path d="M12,128 L58,128 L66,122 L20,122 Z" fill="#fff"/>' +
        '<path d="M16,142 L62,142 L70,136 L24,136 Z" fill="#fff"/>' +
        '<path d="M20,156 L66,156 L74,150 L28,150 Z" fill="#fff"/>' +
        rotulo(40, 112, '~3 mm', 'middle', 11)),
      txt: 'Sogi-zukuri: hoja inclinada unos 45°, láminas finas y anchas. Para pescado blanco.',
    },
  ],
};

// 4. KATSURAMUKI ---------------------------------------------------------
DIBUJOS['katsuramuki'] = {
  titulo: 'Katsuramuki: pelar el daikon en una lámina',
  pie: 'El cilindro gira contra la hoja, que casi no se mueve. Trozos de unos 8–10 cm de largo.',
  pasos: [
    {
      svg: svg('Daikon en sección girando contra la hoja, de la que sale una lámina de un milímetro',
        '<circle cx="120" cy="110" r="56" fill="#fff"/>' +
        '<circle cx="120" cy="110" r="51" stroke-width="1" stroke-dasharray="3 4"/>' +
        // lámina que sale por fuera de la hoja
        '<path d="M178,104 C186,72 202,52 236,44 C262,39 286,46 302,58" stroke-width="1.6"/>' +
        '<path d="M184,110 C191,80 206,62 238,53 C262,48 284,54 298,66" stroke-width="1.6"/>' +
        // hoja de canto
        seccionHoja(175, 112, 0.12, -1, 56, 7) +
        curva(92, 58, 44, 110, 92, 162) +
        flecha(250, 88, 258, 56) + rotulo(250, 104, '~1 mm', 'middle', 11)),
      txt: 'Gira el cilindro hacia la hoja: el filo apenas se mueve y va levantando una lámina continua.',
    },
    {
      svg: svg('Cilindro de daikon de pie con la lámina fina desenrollándose hacia la derecha',
        // cilindro
        '<ellipse cx="74" cy="50" rx="36" ry="10" fill="#fff"/>' +
        '<path d="M38,50 V150 A36,10 0 0 0 110,150 V50" fill="#fff"/>' +
        '<ellipse cx="74" cy="50" rx="36" ry="10"/>' +
        // lámina ondulada
        '<path d="M110,52 C150,46 170,60 210,52 S270,46 306,54" />' +
        '<path d="M110,150 C150,144 170,158 210,150 S270,144 306,152" />' +
        '<path d="M306,54 V152" />' +
        '<path d="M170,58 V154 M240,50 V148" stroke-width="0.9" stroke-dasharray="3 4"/>' +
        cuchillo('translate(118,56) rotate(90) scale(0.75)', 100) +
        curva(56, 26, 80, 18, 104, 30) +
        flecha(250, 176, 300, 176)),
      txt: 'La lámina sale entera, tan fina que casi se transparenta.',
    },
    {
      svg: svg('Lámina enrollada cortada en tiras muy finas que forman un montón de hebras',
        '<path d="M40,84 H170 V124 H40" fill="#fff"/>' +
        '<ellipse cx="40" cy="104" rx="10" ry="20" fill="#fff"/>' +
        '<path d="M40,104 m-3,0 a3,4 0 1 1 6,0 a6,9 0 1 1 -12,0 a9,14 0 1 1 18,0" stroke-width="1"/>' +
        Array.from({ length: 6 }, (_, i) => `<path d="M${140 + i * 5},80 V128" stroke="${V}" stroke-width="1.2"/>`).join('') +
        cuchillo('translate(176,58) scale(0.55)', 120) +
        // montón de ken
        Array.from({ length: 14 }, (_, i) => {
          const y = 120 + (i % 7) * 7, x = 196 + (i > 6 ? 10 : 0);
          const t = ((i * 37) % 11) - 5; // hebras rectas, un poco cruzadas, como un montoncito
          return `<path d="M${x},${y + t / 2} L${x + 90},${y - t / 2}" stroke-width="1"/>`;
        }).join('') +
        flecha(176, 112, 192, 120)),
      txt: 'Enrolla la lámina y córtala en tiras finísimas: son los ken, la guarnición del sashimi.',
    },
  ],
};

// 5. NIGIRI ---------------------------------------------------------------
const neta = 'M70,70 Q160,60 250,72 Q258,104 246,138 Q160,146 74,136 Q62,104 70,70 Z';
DIBUJOS['nigiri'] = {
  titulo: 'Nigiri',
  pie: 'Manos húmedas con agua y un poco de vinagre. Presionar lo justo: el arroz ha de sujetarse, no compactarse.',
  pasos: [
    {
      svg: svg('Porción de arroz alargada de unos quince gramos con flechas que la cierran suavemente',
        '<ellipse cx="160" cy="108" rx="48" ry="26" fill="#fff"/>' + granos(160, 108, 48, 26, 46) +
        flecha(76, 108, 104, 108) + flecha(244, 108, 216, 108) +
        rotulo(160, 168, '~15 g', 'middle', 14)),
      txt: 'Toma unos 15 g de arroz y dale forma alargada, sin apretar.',
    },
    {
      svg: svg('Loncha de pescado vista desde arriba con un punto de wasabi en el centro',
        `<path d="${neta}" fill="#fff"/>` +
        Array.from({ length: 7 }, (_, i) => `<path d="M${84 + i * 24},${136} Q${100 + i * 24},${104} ${110 + i * 24},${70}" stroke-width="0.9"/>`).join('') +
        '<path d="M150,104 Q152,94 162,96 Q172,98 170,108 Q166,116 156,114 Q148,112 150,104 Z" fill="#fff" stroke-width="1.6"/>' +
        '<circle cx="157" cy="104" r="1" fill="#1a1a1a" stroke="none"/><circle cx="163" cy="108" r="1" fill="#1a1a1a" stroke="none"/>' +
        flecha(214, 30, 176, 92)),
      txt: 'Pon un punto de wasabi en el centro de la loncha de pescado.',
    },
    {
      svg: svg('Vista de lado: el arroz baja sobre la loncha de pescado',
        '<ellipse cx="160" cy="62" rx="48" ry="22" fill="#fff"/>' + granos(160, 62, 48, 22, 40, 11) +
        flecha(160, 96, 160, 124) +
        '<path d="M70,142 Q160,128 250,142 L250,152 Q160,138 70,152 Z" fill="#fff"/>' +
        '<path d="M152,134 Q160,124 168,134" fill="#fff" stroke-width="1.4"/>'),
      txt: 'Coloca el arroz sobre el pescado, encima del wasabi.',
    },
    {
      svg: svg('Nigiri terminado: dos dedos presionan desde arriba y una flecha indica girarlo',
        '<path d="M14,168 H306" stroke-width="1.2"/>' +
        '<path d="M94,166 Q92,124 160,120 Q228,124 226,166 Z" fill="#fff"/>' + granos(160, 148, 54, 16, 22, 5) +
        '<path d="M84,152 Q90,110 160,106 Q230,110 236,152 L228,154 Q222,122 160,118 Q98,122 92,154 Z" fill="#fff"/>' +
        dedos(141, 106, 84) +
        flecha(124, 34, 124, 70) + flecha(196, 34, 196, 70) +
        `<path d="M250,100 A46,14 0 1 1 252,128" stroke="${V}"/>` + punta(252, 128, 2.6) +
        rotulo(292, 92, '180°', 'middle', 11)),
      txt: 'Dale la vuelta, presiona con dos dedos y gíralo para igualar los lados.',
    },
  ],
};

// 6. HOSOMAKI -------------------------------------------------------------
function esterilla() {
  let s = '<rect x="40" y="18" width="240" height="168" rx="3" fill="#fff"/>';
  for (let y = 26; y < 186; y += 8) s += `<path d="M42,${y} H278" stroke-width="0.7"/>`;
  return s;
}
DIBUJOS['hosomaki'] = {
  titulo: 'Hosomaki (rollo fino)',
  pie: 'Media hoja de nori, cara brillante hacia abajo. Un solo relleno: pepino, atún o kanpyō.',
  pasos: [
    {
      svg: svg('Esterilla con media hoja de nori y el arroz extendido dejando un margen de un centímetro arriba',
        esterilla() +
        '<rect x="66" y="64" width="188" height="96" fill="#fff"/>' +
        '<rect x="66" y="80" width="188" height="80" fill="#fff" stroke-width="1.2"/>' + granosRect(66, 80, 188, 80, 90) +
        cota(266, 64, 266, 80) + rotulo(278, 77, '1 cm', 'start', 11)),
      txt: 'Extiende el arroz sobre el nori dejando libre 1 cm en el borde de arriba.',
    },
    {
      svg: svg('El relleno colocado en una línea en el centro del arroz',
        esterilla() +
        '<rect x="66" y="64" width="188" height="96" fill="#fff"/>' +
        '<rect x="66" y="80" width="188" height="80" fill="#fff" stroke-width="1.2"/>' + granosRect(66, 80, 188, 80, 90) +
        '<rect x="74" y="112" width="172" height="13" rx="6" fill="#fff" stroke-width="2"/>' +
        '<path d="M84,118.5 H236" stroke-width="0.9" stroke-dasharray="4 5"/>'),
      txt: 'Pon el relleno en una línea por el centro del arroz.',
    },
    {
      svg: svg('Sección: la esterilla envuelve el rollo; flechas de enrollar y de apretar',
        '<path d="M10,170 H310" stroke-width="1.2"/>' +
        // esterilla
        '<path d="M300,166 H132 A44,44 0 1 1 168,96" stroke-width="4" stroke="#1a1a1a"/>' +
        '<path d="M300,166 H132 A44,44 0 1 1 168,96" stroke-width="2" stroke="#fff"/>' +
        // rollo
        '<circle cx="130" cy="124" r="36" fill="#fff" stroke-width="2.4"/>' +
        '<circle cx="130" cy="124" r="32" stroke-width="0.8" stroke-dasharray="2 3"/>' +
        granos(130, 124, 30, 30, 26, 9).replace(/<ellipse cx="([\d.]+)" cy="([\d.]+)"[^>]*>/g, (m, a, b) => (Math.hypot(+a - 130, +b - 124) > 13 ? m : '')) +
        '<circle cx="130" cy="124" r="9" fill="#fff"/>' +
        curva(198, 58, 150, 16, 92, 52) +
        flecha(240, 124, 196, 124) + flecha(130, 6, 130, 30)),
      txt: 'Enrolla con la esterilla hasta cerrar sobre el margen y aprieta para asentar el rollo.',
    },
    {
      svg: svg('Rollo con cinco cortes que lo dividen en seis piezas, y las seis piezas en sección',
        '<rect x="30" y="40" width="260" height="40" rx="18" fill="#fff"/>' +
        [73, 117, 160, 203, 247].map((x) => corte(`M${x},28 V92`)).join('') +
        Array.from({ length: 6 }, (_, i) => {
          const cx = 50 + i * 44;
          return `<circle cx="${cx}" cy="148" r="17" fill="#fff" stroke-width="2.2"/>` +
            granos(cx, 148, 15, 15, 7, 13 + i).replace(/<ellipse cx="([\d.]+)" cy="([\d.]+)"[^>]*>/g, (m, a, b) => (Math.hypot(+a - cx, +b - 148) > 7 ? m : '')) +
            `<circle cx="${cx}" cy="148" r="5" fill="#fff"/>`;
        }).join('') +
        rotulo(160, 196, '6', 'middle', 13)),
      txt: 'Corta en 6: primero por la mitad y luego cada mitad en tres. Moja el cuchillo entre corte y corte.',
    },
  ],
};

// 7. GUNKAN ---------------------------------------------------------------
function vasoGunkan() {
  return '<path d="M100,72 V142 A60,16 0 0 0 220,142 V72" fill="#fff"/>' +
    '<ellipse cx="160" cy="72" rx="60" ry="16" fill="#fff"/>' +
    '<ellipse cx="160" cy="80" rx="52" ry="11" stroke-width="1"/>' + granos(160, 80, 50, 10, 16, 21) +
    '<path d="M128,86 V156" stroke-width="1.2"/>';
}
DIBUJOS['gunkan'] = {
  titulo: 'Gunkan-maki («barquito»)',
  pie: 'Para rellenos que no se sostienen solos: huevas, erizo, tartar.',
  pasos: [
    {
      svg: svg('Tira de nori de tres centímetros de alto y una bola de arroz',
        '<rect x="30" y="40" width="250" height="34" fill="#fff"/>' +
        cota(296, 40, 296, 74) + rotulo(300, 30, '3 cm', 'end', 11) +
        '<ellipse cx="160" cy="142" rx="44" ry="24" fill="#fff"/>' + granos(160, 142, 44, 24, 36, 17)),
      txt: 'Corta una tira de nori de unos 3 cm de alto y forma una bola de arroz como para nigiri.',
    },
    {
      svg: svg('La tira de nori rodea la bola de arroz y sobresale por arriba; el extremo se pega con un grano',
        vasoGunkan() +
        '<ellipse cx="128" cy="120" rx="3" ry="1.6" stroke-width="1.2" fill="#fff"/>' +
        flecha(60, 150, 120, 124)),
      txt: 'Rodea el arroz con la tira, que sobresalga por arriba, y pega el extremo con un grano de arroz.',
    },
    {
      svg: svg('El relleno de huevas colocado encima del arroz, dentro del borde de nori',
        vasoGunkan() +
        Array.from({ length: 22 }, (_, i) => {
          const fila = i < 9 ? 0 : i < 16 ? 1 : 2;
          const n = [9, 7, 6][fila], j = fila === 0 ? i : fila === 1 ? i - 9 : i - 16;
          const cx = 160 + (j - (n - 1) / 2) * 11, cy = 72 - fila * 8;
          return `<circle cx="${f(cx)}" cy="${f(cy)}" r="5.5" fill="#fff" stroke-width="1.3"/><circle cx="${f(cx - 1.6)}" cy="${f(cy - 1.8)}" r="1.1" stroke-width="0.8"/>`;
        }).join('') +
        flecha(160, 10, 160, 40)),
      txt: 'Rellena el hueco de arriba con el ingrediente.',
    },
  ],
};

// 8. BISEL ----------------------------------------------------------------
const kataba = 'M290,92 L120,94 L22,120 L60,120 Q165,110 268,120 L290,120 Z';
DIBUJOS['bisel'] = {
  titulo: 'Un solo bisel frente a doble bisel',
  pie: 'Yanagiba y deba tienen un solo bisel (kataba): una cara afilada y la otra plana y algo hueca.',
  pasos: [
    {
      svg: svg('Sección de dos hojas: a la izquierda un solo bisel, a la derecha doble bisel',
        // un solo bisel
        '<path d="M86,24 H100 V176 L86,120 Z" fill="#fff"/>' +
        `<path d="M86,120 L100,176" stroke="${V}" stroke-width="2.6"/>` +
        rotulo(93, 196, '1', 'middle', 13) +
        // doble bisel
        '<path d="M218,24 H232 V128 L225,176 L218,128 Z" fill="#fff"/>' +
        `<path d="M218,128 L225,176 L232,128" stroke="${V}" stroke-width="2.6"/>` +
        rotulo(225, 196, '2', 'middle', 13) +
''),
      txt: 'Un solo bisel (1): una cara afilada y la otra plana; corta más limpio y fino. Doble bisel (2): simétrico, como el cuchillo occidental.',
    },
    {
      svg: svg('Detalle de la cara plana: un hueco poco profundo entre dos franjas que apoyan',
        `<path d="${kataba}" fill="#fff"/>` +
        '<path d="M120,94 L22,120" stroke-width="1.8"/>' +
        '<path d="M60,120 L268,120" stroke-width="1" stroke-dasharray="3 4"/>' +
        `<path d="M22,128 H60 M268,128 H290" stroke="${V}" stroke-width="3"/>` +
        flecha(165, 150, 165, 122)),
      txt: 'La cara plana (ura) tiene un hueco muy leve (urasuki). Solo apoyan dos franjas: junto al filo y junto al lomo.',
    },
    {
      svg: svg('El cuchillo tumbado con la cara plana sobre la piedra; se pasa poco, adelante y atrás',
        // piedra en perspectiva
        '<path d="M40,120 L80,92 H290 L250,120 Z" fill="#fff"/>' +
        '<path d="M40,120 V146 H250 V120 M250,146 L290,118 V92" fill="#fff"/>' +
        cuchillo('translate(200,113) rotate(180) scale(0.8)', 130) +
        cota(100, 74, 220, 74)),
      txt: 'La cara plana se apoya entera en la piedra y se pasa muy poco, solo para quitar la rebaba.',
    },
  ],
};
