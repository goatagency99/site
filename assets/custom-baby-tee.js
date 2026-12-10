(() => {
  'use strict';
  const byId = name => document.getElementById('tee-' + name);
  const el = Object.fromEntries([
    'image', 'art', 'status', 'measure', 'color', 'color-label', 'ink', 'ink-label', 'text', 'font',
    'selection', 'buy', 'upload', 'upload-status'
  ].map(name => [name, byId(name)]));
  const colors = {
    white: ['White', '#fff'], black: ['Black', '#181818'], pink: ['Pink', '#efb3c9'], red: ['Red', '#cb1025'],
    'pale-yellow': ['Pale Yellow', '#f3e7b5'], burgundy: ['Burgundy', '#65243a'],
    blue: ['Blue', '#3a8bef'], grey: ['Grey', '#909090']
  };
  // print colours: [label, base colour, swatch css, effect]
  const sparkle = (dot, base) => `radial-gradient(circle at 28% 30%, ${dot} 0 9%, transparent 10%), radial-gradient(circle at 68% 26%, ${dot} 0 7%, transparent 8%), radial-gradient(circle at 46% 64%, ${dot} 0 8%, transparent 9%), radial-gradient(circle at 76% 72%, ${dot} 0 6%, transparent 7%), ${base}`;
  const inks = {
    'white-glitter': ['White Glitter', '#eeeeee', sparkle('#fff', 'linear-gradient(135deg,#e9e9e9,#cfcfcf)'), 'glitter'],
    'grey-glitter': ['Grey Glitter', '#9b9ba0', sparkle('#f2f2f2', 'linear-gradient(135deg,#a9a9ae,#77777c)'), 'glitter'],
    'black-glitter': ['Black Glitter', '#1c1c1e', sparkle('#bdbdbd', 'linear-gradient(135deg,#2a2a2c,#0c0c0d)'), 'glitter'],
    holographic: ['Holographic', '#d9c8ff', 'linear-gradient(135deg,#ff9ad5,#9ee8ff 35%,#fff3a1 60%,#c6a3ff)', 'holo'],
    iridescent: ['Iridescent', '#efe6ff', 'linear-gradient(135deg,#f9e1ff,#d3f6ff 40%,#fffbe0 70%,#ffd9ec)', 'iri'],
    white: ['White', '#ffffff'], black: ['Black', '#111111'], pink: ['Pink', '#ee98ba'], purple: ['Purple', '#7a3fc4'],
    blue: ['Blue', '#2f6fe0'], red: ['Red', '#d21f35'], yellow: ['Yellow', '#f5cf1d'], green: ['Green', '#2e9d4f']
  };
  const darkTees = new Set(['black', 'burgundy', 'red', 'blue', 'grey']);
  // print fonts, mixed styles so both rows of the picker look different from each other
  const fonts = ['Arial', 'Arial Bold', 'Anton', 'Great Vibes', 'Bold Pixels', 'Playfair Display', 'Bangers', 'Pacifico', 'UnifrakturMaguntia',
    'Poppins', 'Dancing Script', 'Alfa Slab One', 'Permanent Marker', 'Cinzel', 'Lobster',
    'Abril Fatface', 'Sacramento', 'Russo One', 'Gloria Hallelujah', 'Ultra', 'Allura', 'Righteous', 'Amatic SC',
    'Montserrat', 'Kaushan Script', 'Libre Baskerville', 'Luckiest Guy', 'Clicker Script',
    'Oswald', 'Courgette', 'Bowlby One SC', 'Poiret One', 'Caveat Brush',
    'Boldonse', 'Comfortaa', 'Stick No Bills', 'Gluten', 'Cormorant Infant', 'Paytone One', 'Grandstander',
    'Courier New'];
  const area = { width: 20, height: 16, unit: 'cm' };
  const resolution = el.art.width / area.width;
  const fontBase = 100;
  const isBold = f => f === 'Arial Bold';   // Arial Bold = Arial in bold weight
  const fontCss = f => isBold(f) ? `bold ${fontBase}px Arial` : `${fontBase}px "${f}"`;
  const context = el.art.getContext('2d');
  const state = { color: 'white', ink: 'black', font: 'Arial', width: 8, x: null, y: null, imported: null };
  const stage = el.art.parentElement;
  const guide = stage.querySelector('.tee-center');
  const pointers = new Map();
  let layout, gesture, pendingImport = 0;

  const clamp = (n, min, max) => Math.min(Math.max(n, min), Math.max(min, max));
  const cm = n => Number(n.toFixed(2)).toString();
  // font list: every name written in its own font; a tap switches the print font straight away
  // two rows that slide together: odd fonts on the top row, even ones on the bottom row
  const fontRows = [0, 1].map(() => { const r = document.createElement('div'); r.className = 'tee-fonts__row'; el.font.append(r); return r; });
  for (const [i, font] of fonts.entries()) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tee-font'; b.dataset.value = font; b.setAttribute('role', 'radio');
    b.textContent = font; b.style.fontFamily = isBold(font) ? 'Arial' : `"${font}"`; if (isBold(font)) b.style.fontWeight = '700';
    b.addEventListener('click', () => selectFont(font));
    fontRows[i % 2].append(b);
  }
  function selectFont(font) {
    if (state.imported) return;
    state.font = font;
    render();
    // web fonts: draw again once the font file is in, so the canvas never keeps the fallback
    if (document.fonts) document.fonts.load(fontCss(font), (el.text.value || '') + ' Aa ĂȘ').then(render, render);
  }
  if (document.fonts) document.fonts.addEventListener('loadingdone', () => render());

  function swatches(group, options, onSelect) {
    for (const [id, [label, hex, look]] of Object.entries(options)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tee-swatch';
      button.dataset.value = id;
      button.title = label;
      button.setAttribute('aria-label', label);
      const circle = document.createElement('span');
      circle.style.setProperty('--swatch', look || hex);
      button.append(circle);
      button.addEventListener('click', () => onSelect(id));
      group.append(button);
    }
  }

  function selectColor(color) {
    state.color = color;
    if (!state.customInk) state.ink = darkTees.has(color) ? 'white' : 'black';
    const label = colors[color][0];
    el['color-label'].textContent = label;
    el.image.src = '/assets/img/custom-baby-tee/' + color + '.webp';
    el.image.alt = label + ' Baby Tee, front';
    render();
  }

  swatches(el.color, colors, selectColor);
  swatches(el.ink, inks, ink => { state.ink = ink; state.customInk = true; render(); });

  // glitter / holographic / iridescent: a finish painted over the letters only (source-atop), in canvas pixels
  const finishes = {};
  function finish(kind) {
    const key = kind + ':' + state.ink;
    if (finishes[key]) return finishes[key];
    const t = document.createElement('canvas'); t.width = t.height = 160;
    const c = t.getContext('2d');
    if (kind === 'glitter') {
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const dark = state.ink === 'black-glitter';
      for (let i = 0; i < 900; i++) {
        const v = dark ? 40 + rnd() * 170 : 120 + rnd() * 135, a = .25 + rnd() * .75;
        c.fillStyle = `rgba(${v},${v},${v + (rnd() * 12 | 0)},${a})`;
        const r = .6 + rnd() * 1.8; c.beginPath(); c.arc(rnd() * 160, rnd() * 160, r, 0, 7); c.fill();
      }
      return (finishes[key] = context.createPattern(t, 'repeat'));
    }
    return null;
  }
  function overlay(target) {
    const kind = inks[state.ink][3];
    if (!kind || !layout) return;
    target.save();
    target.setTransform(1, 0, 0, 1, 0, 0);
    target.globalCompositeOperation = 'source-atop';
    if (kind === 'glitter') { target.fillStyle = finish('glitter'); target.fillRect(0, 0, el.art.width, el.art.height); }
    else {
      const x0 = state.x * resolution, x1 = (state.x + layout.width) * resolution, y0 = state.y * resolution, y1 = (state.y + layout.height) * resolution;
      const g = target.createLinearGradient(x0, y0, x1, y1);
      const stops = kind === 'holo' ? ['#ff8fd0', '#8fe6ff', '#fff38f', '#b98cff', '#8fffd0', '#ff9ad5'] : ['#f7dcff', '#cdf4ff', '#fffbe0', '#ffd6ea', '#e3e0ff'];
      stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
      target.fillStyle = g; target.fillRect(0, 0, el.art.width, el.art.height);
      target.globalAlpha = .35; target.fillStyle = finish('glitter') || g; target.fillRect(0, 0, el.art.width, el.art.height);
    }
    target.restore();
  }

  function measure() {
    if (state.imported) return { width: state.imported.canvas.width, height: state.imported.canvas.height };
    if (!el.text.value.trim()) return null;
    context.font = fontCss(state.font);
    const lines = el.text.value.split('\n').map((text, i) => {
      const metric = context.measureText(text);
      const baseline = i * fontBase * 1.24;
      return {
        text, baseline, left: metric.actualBoundingBoxLeft, right: metric.actualBoundingBoxRight,
        top: baseline - metric.actualBoundingBoxAscent, bottom: baseline + metric.actualBoundingBoxDescent
      };
    }).filter(line => line.left + line.right > 0);
    if (!lines.length) return null;
    const top = Math.min(...lines.map(line => line.top));
    const width = Math.max(...lines.map(line => line.left + line.right));
    const height = Math.max(...lines.map(line => line.bottom)) - top;
    return width > 0 && height > 0 ? { width, height, top, lines } : null;
  }

  function draw(target) {
    target.setTransform(resolution, 0, 0, resolution, 0, 0);
    target.clearRect(0, 0, area.width, area.height);
    if (!layout) return;
    const { shape, width, height, scale } = layout;
    target.save();
    target.translate(state.x, state.y);
    if (state.imported) {
      target.drawImage(state.imported.canvas, 0, 0, width, height);
      target.globalCompositeOperation = 'source-in';
      target.fillStyle = inks[state.ink][1];
      target.fillRect(0, 0, width, height);
    } else {
      target.scale(scale, scale);
      target.font = fontCss(state.font);
      target.fillStyle = inks[state.ink][1];
      for (const line of shape.lines) {
        const x = (shape.width - line.left - line.right) / 2 + line.left;
        target.fillText(line.text, x, line.baseline - shape.top);
      }
    }
    target.restore();
    overlay(target);
  }

  function maximumWidth(shape) {
    return Math.min(area.width, area.height * shape.width / shape.height);
  }

  function snapWidth(width, max) {
    const limit = Math.floor(max * 2) / 2;
    return limit < .5 ? max : clamp(Math.round(width * 2) / 2, .5, limit);
  }

  function render() {
    const measured = measure();
    const tooTall = measured && maximumWidth(measured) < .5;
    const shape = tooTall ? null : measured;
    const width = shape ? snapWidth(state.width, maximumWidth(shape)) : state.width;
    if (shape) state.width = width;
    const scale = shape ? width / shape.width : 0;
    const height = shape ? shape.height * scale : 0;
    layout = shape ? { shape, width, height, scale } : null;
    if (layout) {
      state.x = clamp(state.x ?? (area.width - width) / 2, 0, area.width - width);
      state.y = clamp(state.y ?? (area.height - height) / 2, 0, area.height - height);
    }
    if (layout) {
      Object.assign(el.selection.style, {
        left: state.x / area.width * 100 + '%', top: state.y / area.height * 100 + '%',
        width: width / area.width * 100 + '%', height: height / area.height * 100 + '%'
      });
    }
    el.measure.value = shape ? cm(width) + ' × ' + cm(height) + ' cm' : '0 × 0 cm';
    el.status.textContent = tooTall ? 'Use fewer lines to fit within the print area.' : shape ? '' : 'Type your text to start.';
    el.status.hidden = !el.status.textContent;
    el.selection.hidden = !shape;
    el.buy.disabled = !shape;
    el['ink-label'].textContent = inks[state.ink][0];
    for (const b of el.font.querySelectorAll('.tee-font')) b.setAttribute('aria-checked', String(b.dataset.value === state.font));
    guide.hidden = !layout || gesture?.mode !== 'move' ||
      Math.abs(state.x + width / 2 - area.width / 2) > .001;
    el.font.classList.toggle("is-off", Boolean(state.imported));
    for (const [group, selected] of [[el.color, state.color], [el.ink, state.ink]]) {
      for (const button of group.children) button.setAttribute('aria-pressed', String(button.dataset.value === selected));
    }
    draw(context);
  }

  function showTool(button) {
    for (const item of document.querySelectorAll('[data-tool]')) {
      item.setAttribute('aria-pressed', String(item === button));
      // the text box always stays on the page, so you can scroll back to it from Font / Print Color
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button && item.dataset.tool !== 'text';
    }
  }
  for (const button of document.querySelectorAll('[data-tool]')) {
    button.addEventListener('click', () => {
      showTool(button);
      if (button.dataset.tool === 'text') el.text.focus();
      else if (matchMedia('(max-width: 759px)').matches) document.querySelector('.tee-stage').scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }

  el.text.addEventListener('focus', () => { const t = document.querySelector('[data-tool="text"]'); if (t.getAttribute('aria-pressed') !== 'true') showTool(t); });
  el.text.addEventListener('input', () => {
    pendingImport++;
    state.imported = null;
    el['upload-status'].textContent = '';
    render();
  });

  function point(event) {
    const rect = el.art.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * area.width / rect.width, y: (event.clientY - rect.top) * area.height / rect.height };
  }
  function moveStart(p) {
    return { mode: 'move', x: p.x - state.x, y: p.y - state.y };
  }

  function pinchStart() {
    const [a, b] = pointers.values();
    return {
      mode: 'pinch', distance: Math.max(.1, Math.hypot(a.x - b.x, a.y - b.y)),
      midX: (a.x + b.x) / 2, midY: (a.y + b.y) / 2,
      centerX: state.x + layout.width / 2, centerY: state.y + layout.height / 2, width: layout.width
    };
  }

  function resizeAround(width, x, y, horizontal = .5, vertical = .5, max = maximumWidth(layout.shape)) {
    const next = snapWidth(width, Math.max(.5, max));
    const height = next * layout.shape.height / layout.shape.width;
    Object.assign(state, { width: next, x: x - next * horizontal, y: y - height * vertical });
    render();
  }

  stage.addEventListener('pointerdown', event => {
    if (!layout || event.button !== 0 || pointers.size >= 2) return;
    if (pointers.size && event.pointerType !== 'touch') return;
    const p = point(event);
    const corner = event.target.closest('.tee-grip')?.dataset.corner;
    const within = p.x >= state.x - .4 && p.y >= state.y - .4 &&
      p.x <= state.x + layout.width + .4 && p.y <= state.y + layout.height + .4;
    if (!corner && !within && !pointers.size) return;
    stage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, p);
    if (pointers.size === 2) gesture = pinchStart();
    else if (corner) {
      const left = corner.endsWith('w'), top = corner.startsWith('n');
      gesture = {
        mode: 'corner', start: p, width: layout.width, left, top,
        x: state.x + (left ? layout.width : 0), y: state.y + (top ? layout.height : 0)
      };
    } else gesture = within ? moveStart(p) : null;
    render();
  });

  stage.addEventListener('pointermove', event => {
    if (!layout || !pointers.has(event.pointerId)) return;
    const p = point(event);
    pointers.set(event.pointerId, p);
    if (!gesture) return;
    if (gesture.mode === 'pinch') {
      const [a, b] = pointers.values();
      const ratio = Math.hypot(a.x - b.x, a.y - b.y) / gesture.distance;
      resizeAround(gesture.width * ratio,
        gesture.centerX + (a.x + b.x) / 2 - gesture.midX,
        gesture.centerY + (a.y + b.y) / 2 - gesture.midY);
    } else if (gesture.mode === 'corner') {
      const { start, width, left, top, x, y } = gesture;
      const aspect = layout.shape.height / layout.shape.width;
      const dx = (p.x - start.x) * (left ? -1 : 1);
      const dy = (p.y - start.y) * (top ? -1 : 1);
      const max = Math.min(left ? x : area.width - x, (top ? y : area.height - y) / aspect);
      resizeAround(width + (dx + dy * aspect) / (1 + aspect * aspect), x, y,
        Number(left), Number(top), max);
    } else {
      const x = p.x - gesture.x;
      const centered = (area.width - layout.width) / 2;
      state.x = Math.abs(x - centered) <= .4 ? centered : x;
      state.y = p.y - gesture.y;
      render();
    }
  });

  function endPointer(event) {
    if (!pointers.delete(event.pointerId)) return;
    gesture = null;
    render();
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) stage.addEventListener(type, endPointer);

  el.selection.addEventListener('keydown', event => {
    const step = ['ArrowUp', 'ArrowRight', '+', '='].includes(event.key) ? .5
      : ['ArrowDown', 'ArrowLeft', '-'].includes(event.key) ? -.5 : 0;
    if (!layout || !step) return;
    event.preventDefault();
    resizeAround(layout.width + step, state.x + layout.width / 2, state.y + layout.height / 2);
  });

  el.art.addEventListener('keydown', event => {
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!layout || !move) return;
    event.preventDefault();
    const step = event.shiftKey ? 1 : .1;
    state.x += step * move[0];
    state.y += step * move[1];
    render();
  });

  async function trimLettering(blob) {
    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const { width, height } = canvas;
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let left = width, top = height, right = -1, bottom = -1, clear = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4 + 3;
        if (pixels[i] <= 12) { pixels[i] = 0; clear++; continue; }
        left = Math.min(left, x); top = Math.min(top, y);
        right = Math.max(right, x); bottom = Math.max(bottom, y);
      }
    }
    if (right < 0 || clear < width * height * .02) throw new Error('Try a clearer photo of lettering on a plain background.');
    const w = right - left + 1, h = bottom - top + 1;
    const trimmed = document.createElement('canvas');
    trimmed.width = w;
    trimmed.height = h;
    trimmed.getContext('2d').putImageData(new ImageData(pixels, width, height), -left, -top);
    return trimmed;
  }

  el.upload.addEventListener('change', async () => {
    const file = el.upload.files[0];
    el.upload.value = '';
    if (!file) return;
    const id = ++pendingImport;
    const status = el['upload-status'];
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 4 * 1024 * 1024) {
      status.textContent = 'Choose a JPG, PNG or WebP under 4 MB.';
      return;
    }
    status.textContent = 'Checking the lettering and removing the background…';
    try {
      const response = await fetch('/api/tee-lettering', { method: 'POST', headers: { 'Content-Type': file.type }, body: file });
      if (!response.ok) {
        const info = await response.json().catch(() => null);
        throw new Error(info?.message || 'Could not import lettering. Try again.');
      }
      const canvas = await trimLettering(await response.blob());
      if (id !== pendingImport) return;
      el.text.value = '';
      state.imported = { canvas };
      state.x = state.y = null;
      state.width = 8;
      status.textContent = 'Lettering imported. Typing new text replaces it.';
      render();
    } catch (error) {
      if (id === pendingImport) status.textContent = error.message || 'Could not import lettering.';
    }
  });

  /* ADD TO BAG: the same bag the whole site uses (sessionStorage 'bym.bag'); only once there is text on the tee */
  el.buy.addEventListener('click', () => {
    if (!layout) return;
    const size = document.querySelector('input[name=tee-size]:checked').value;
    const text = state.imported ? 'Lettering from photo' : el.text.value.trim();
    const w = cm(layout.width), h = cm(layout.height), ink = inks[state.ink][0], tee = colors[state.color][0];
    const sig = [state.color, size, text, state.imported ? 'photo' : state.font, state.ink, w, h, cm(state.x), cm(state.y)].join('|');
    let hash = 0; for (const ch of sig) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
    const line = {
      id: 'bymarccc:custom-baby-tee:' + state.color + ':' + size + ':' + (hash >>> 0).toString(36),
      name: 'CUSTOM PRINTED BABY TEE',
      variant: [tee, size, '“' + text.replace(/\s*\n\s*/g, ' / ') + '”', state.imported ? '' : state.font, ink + ' print', w + ' × ' + h + ' cm'].filter(Boolean).join(' · '),
      image: '/assets/img/custom-baby-tee/' + state.color + '.webp',
      price: 250, currency: 'RON', quantity: 1, addedAt: Date.now(),
      attributes: { 'Tee colour': tee, Size: size, Text: text, Font: state.imported ? 'Photo lettering' : state.font, 'Print colour': ink, 'Print size (cm)': w + ' × ' + h, 'Position (cm from top-left of print area)': cm(state.x) + ', ' + cm(state.y) }
    };
    let bag = [];
    try { bag = JSON.parse(sessionStorage.getItem('bym.bag') || '[]'); if (!Array.isArray(bag)) bag = []; } catch { bag = []; }
    const same = bag.find(i => i.id === line.id);
    if (same) same.quantity = (same.quantity || 1) + 1; else bag.push(line);
    try { sessionStorage.setItem('bym.bag', JSON.stringify(bag)); } catch {}
    el.buy.textContent = 'Added ✓';
    setTimeout(() => { el.buy.textContent = 'Add to Bag'; }, 1800);
  });

  // the tool bar gets a little smaller while scrolling down, back to full size when scrolling up
  let lastY = scrollY;
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - lastY) > 6) { document.body.classList.toggle('tee-compact', y > lastY && y > 40); lastY = y; } }, { passive: true });
  render();
  // "Arrives by": 4–5 working days counted from today (Bucharest), skipping weekends and Romanian holidays
  (function eta() {
    const out = document.querySelector('#tee-eta strong'); if (!out) return;
    const HOL = ['01-01','01-02','01-06','01-07','01-24','05-01','06-01','08-15','11-30','12-01','12-25','12-26'];
    const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    let y, m, d; try { const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-'); y = +p[0]; m = +p[1] - 1; d = +p[2]; } catch (e) { const n = new Date(); y = n.getFullYear(); m = n.getMonth(); d = n.getDate(); }
    const dt = new Date(Date.UTC(y, m, d)), lo = 4, hi = 5, at = {}; let n = 0;
    while (n < hi) { dt.setUTCDate(dt.getUTCDate() + 1); const wd = dt.getUTCDay(), k = String(dt.getUTCMonth() + 1).padStart(2, '0') + '-' + String(dt.getUTCDate()).padStart(2, '0'); if (wd === 0 || wd === 6 || HOL.includes(k)) continue; n++; if (n === lo || n === hi) at[n] = new Date(dt); }
    const a = at[lo], b = at[hi];
    out.textContent = a.getUTCMonth() === b.getUTCMonth() ? a.getUTCDate() + '–' + b.getUTCDate() + ' ' + MON[b.getUTCMonth()] : a.getUTCDate() + ' ' + MON[a.getUTCMonth()] + ' – ' + b.getUTCDate() + ' ' + MON[b.getUTCMonth()];
  })();
})();
