(() => {
  'use strict';
  const byId = name => document.getElementById('tee-' + name);
  const el = Object.fromEntries([
    'image', 'art', 'status', 'measure', 'color', 'color-label', 'ink', 'text', 'font',
    'selection', 'clear', 'save', 'png', 'upload', 'upload-status'
  ].map(name => [name, byId(name)]));
  const colors = {
    white: ['White', '#fff'], black: ['Black', '#181818'], pink: ['Pink', '#efb3c9'], red: ['Red', '#cb1025'],
    'pale-yellow': ['Pale Yellow', '#f3e7b5'], burgundy: ['Burgundy', '#65243a'],
    blue: ['Blue', '#3a8bef'], grey: ['Grey', '#909090']
  };
  const inks = { black: ['Black', '#111111'], white: ['White', '#ffffff'], red: ['Red', '#d21f35'], pink: ['Pink', '#ee98ba'], silver: ['Silver', '#b7b7bf'] };
  const darkTees = new Set(['black', 'burgundy', 'red', 'blue', 'grey']);
  const fonts = ['Arial', 'Georgia', 'Courier New', 'Poppins', 'Anton', 'Bold Pixels', 'Libre Baskerville', 'Nunito'];
  const area = { width: 20, height: 16, unit: 'cm' };
  const resolution = el.art.width / area.width;
  const fontBase = 100;
  const context = el.art.getContext('2d');
  const state = { color: 'white', ink: 'black', font: 'Arial', width: 12, x: null, y: null, imported: null };
  const stage = el.art.parentElement;
  const guide = stage.querySelector('.tee-center');
  const pointers = new Map();
  let layout, gesture, pendingImport = 0;

  const clamp = (n, min, max) => Math.min(Math.max(n, min), Math.max(min, max));
  const cm = n => Number(n.toFixed(2)).toString();
  for (const font of fonts) el.font.add(new Option(font, font));

  function swatches(group, options, onSelect) {
    for (const [id, [label, hex]] of Object.entries(options)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tee-swatch';
      button.dataset.value = id;
      button.title = label;
      button.setAttribute('aria-label', label);
      const circle = document.createElement('span');
      circle.style.setProperty('--swatch', hex);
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

  function measure() {
    if (state.imported) return { width: state.imported.canvas.width, height: state.imported.canvas.height };
    if (!el.text.value.trim()) return null;
    context.font = `${fontBase}px "${state.font}"`;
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
      target.font = `${fontBase}px "${state.font}"`;
      target.fillStyle = inks[state.ink][1];
      for (const line of shape.lines) {
        const x = (shape.width - line.left - line.right) / 2 + line.left;
        target.fillText(line.text, x, line.baseline - shape.top);
      }
    }
    target.restore();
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
    el.status.textContent = tooTall ? 'Use fewer lines to fit within the print area.'
      : shape ? 'Drag to move. Pinch or drag a corner to resize.' : 'Type your text to start.';
    el.clear.hidden = el.selection.hidden = el.png.disabled = el.save.disabled = !shape;
    guide.hidden = !layout || gesture?.mode !== 'move' ||
      Math.abs(state.x + width / 2 - area.width / 2) > .001;
    el.font.disabled = Boolean(state.imported);
    for (const [group, selected] of [[el.color, state.color], [el.ink, state.ink]]) {
      for (const button of group.children) button.setAttribute('aria-pressed', String(button.dataset.value === selected));
    }
    draw(context);
  }

  for (const button of document.querySelectorAll('[data-tool]')) {
    button.addEventListener('click', () => {
      for (const item of document.querySelectorAll('[data-tool]')) {
        item.setAttribute('aria-pressed', String(item === button));
        document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
      }
      if (button.dataset.tool === 'text') el.text.focus();
      else if (matchMedia('(max-width: 759px)').matches) document.querySelector('.tee-preview').scrollIntoView({ block: 'center' });
    });
  }

  el.text.addEventListener('input', () => {
    pendingImport++;
    state.imported = null;
    el['upload-status'].textContent = '';
    render();
  });
  el.font.addEventListener('change', async () => {
    const font = el.font.value;
    try {
      await document.fonts.load(`${fontBase}px "${font}"`, el.text.value + ' Aa ĂȘ');
      if (el.font.value !== font) return;
      state.font = font;
      render();
    } catch {
      if (el.font.value === font) el.font.value = state.font;
    }
  });
  el.clear.addEventListener('click', () => {
    pendingImport++;
    state.imported = null;
    state.x = state.y = null;
    state.width = 12;
    el.text.value = el['upload-status'].textContent = '';
    render();
    document.querySelector('[data-tool=text]').click();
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
    if (!layout || event.button !== 0 || event.target === el.clear || pointers.size >= 2) return;
    if (pointers.size && event.pointerType !== 'touch') return;
    const p = point(event);
    const corner = event.target.closest('.tee-grip')?.dataset.corner;
    const within = p.x >= state.x - .4 && p.y >= state.y - .4 &&
      p.x <= state.x + layout.width + .4 && p.y <= state.y + layout.height + .4;
    if (!corner && !within && !pointers.size && event.pointerType !== 'touch') return;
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
      state.width = 12;
      status.textContent = 'Lettering imported. Typing new text replaces it.';
      render();
    } catch (error) {
      if (id === pendingImport) status.textContent = error.message || 'Could not import lettering.';
    }
  });

  function download(blob, extension) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'custom-baby-tee.' + extension;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }

  el.save.addEventListener('click', () => {
    if (!layout) return;
    const draft = {
      version: 2, product: 'custom-baby-tee', side: 'front', area, teeColor: state.color,
      garmentSize: document.querySelector('input[name=tee-size]:checked').value,
      previewInk: inks[state.ink][1], x: state.x, y: state.y, width: layout.width, height: layout.height,
      design: state.imported ? { type: 'lettering', image: state.imported.canvas.toDataURL('image/png') }
        : { type: 'text', text: el.text.value, font: state.font }
    };
    download(new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' }), 'json');
  });
  el.png.addEventListener('click', () => {
    if (layout) el.art.toBlob(blob => { if (blob) download(blob, 'png'); });
  });
  render();
})();
