(() => {
  'use strict';
  const byId = id => document.getElementById('tee-' + id);
  const el = Object.fromEntries([
    'image', 'art', 'status', 'color', 'size', 'finish', 'layer', 'edit', 'text',
    'font', 'scale', 'align', 'add', 'remove', 'save', 'png'
  ].map(id => [id, byId(id)]));
  const colors = {
    white: 'White', black: 'Black', pink: 'Pink', red: 'Red',
    'pale-yellow': 'Pale Yellow', burgundy: 'Burgundy', blue: 'Blue', grey: 'Grey'
  };
  const fonts = { Arial: 'Sans Serif', Georgia: 'Serif', 'Courier New': 'Monospace' };
  // Populate only with confirmed production data. Each variant specifies its
  // color, size, SKU and compatible finish IDs. Finishes carry id, label and previewHex.
  const production = { variants: [], finishes: [] };
  const darkTees = new Set(['black', 'red', 'burgundy', 'blue', 'grey']);
  const area = { width: 300, height: 320 };
  const resolution = 3;
  const maxLayers = 6;
  const context = el.art.getContext('2d');
  const layers = [];
  let active = -1;
  let drag = null;

  for (const [value, label] of Object.entries(colors)) el.color.add(new Option(label, value));
  for (const [value, label] of Object.entries(fonts)) el.font.add(new Option(label, value));

  const ink = () => production.finishes.find(finish => finish.id === el.finish.value)?.previewHex
    ?? (darkTees.has(el.color.value) ? '#ffffff' : '#111111');
  const limit = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

  function setOptions(control, options, placeholder) {
    const previous = control.value;
    control.replaceChildren(new Option(options.length ? placeholder : 'Not available', ''),
      ...options.map(([value, label]) => new Option(label, value)));
    if (options.some(([value]) => value === previous)) control.value = previous;
    control.disabled = !options.length;
  }

  function variantsForColor() {
    return production.variants.filter(variant => variant.color === el.color.value);
  }

  function updateFinishes() {
    const variant = variantsForColor().find(item => item.size === el.size.value);
    const finishes = production.finishes.filter(finish => variant?.finishIds.includes(finish.id));
    setOptions(el.finish, finishes.map(finish => [finish.id, finish.label]), 'Select a finish');
  }

  function updateSizes() {
    setOptions(el.size, variantsForColor().map(variant => [variant.size, variant.size]), 'Select a size');
    updateFinishes();
  }

  function measure(layer) {
    context.font = `${layer.size}px "${layer.font}"`;
    const lines = layer.text.split('\n').map(text => ({ text, metrics: context.measureText(text) }));
    const lineHeight = Math.ceil(layer.size * 1.24);
    const ascent = Math.ceil(Math.max(layer.size, ...lines.map(line => line.metrics.actualBoundingBoxAscent)));
    const descent = Math.ceil(Math.max(layer.size * .26, ...lines.map(line => line.metrics.actualBoundingBoxDescent)));
    const width = Math.ceil(Math.max(0, ...lines.map(({ metrics: m }) =>
      Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight))));
    return { lines, width, height: ascent + (lines.length - 1) * lineHeight + descent, lineHeight, ascent };
  }

  function fit(layer, box) {
    layer.x = limit(layer.x, 0, area.width - box.width);
    layer.y = limit(layer.y, 0, area.height - box.height);
    return box.width <= area.width && box.height <= area.height;
  }

  function draw(target, entries, guides) {
    target.setTransform(resolution, 0, 0, resolution, 0, 0);
    target.clearRect(0, 0, area.width, area.height);
    target.fillStyle = ink();
    target.textBaseline = 'alphabetic';
    target.textAlign = 'left';
    target.direction = 'ltr';
    entries.forEach(({ layer, box }, index) => {
      target.font = `${layer.size}px "${layer.font}"`;
      box.lines.forEach(({ text, metrics }, i) => {
        const offset = layer.align === 'left' ? 0 : (box.width - metrics.width) / (layer.align === 'center' ? 2 : 1);
        const x = limit(offset, metrics.actualBoundingBoxLeft, box.width - metrics.actualBoundingBoxRight);
        target.fillText(text, layer.x + x, layer.y + box.ascent + i * box.lineHeight);
      });
      if (guides && active === index && layer.text.trim()) {
        target.strokeStyle = '#4275d4';
        target.lineWidth = 1.5;
        target.strokeRect(layer.x, layer.y, box.width, box.height);
      }
    });
  }

  function render() {
    const entries = layers.map(layer => ({ layer, box: measure(layer) }));
    const fits = entries.map(({ layer, box }) => !layer.text.trim() || fit(layer, box)).every(Boolean);
    const hasText = entries.some(({ layer }) => layer.text.trim());
    draw(context, entries, true);
    el.save.disabled = el.png.disabled = !hasText || !fits;
    const message = !hasText ? 'Add text to start your design.' : !fits
      ? 'Text extends outside the printable area. Shorten it or reduce Text Size.'
      : 'Text fits. Drag it or use the arrow keys to move it.';
    if (el.status.textContent !== message) el.status.textContent = message;
  }

  function select(index, focus = false) {
    active = index;
    el.layer.replaceChildren(...layers.map((_, i) => new Option('Text ' + (i + 1), i)));
    if (index < 0) el.layer.add(new Option('No text added'));
    else el.layer.value = index;
    el.layer.disabled = el.edit.disabled = index < 0;
    el.add.disabled = layers.length >= maxLayers;
    const layer = layers[index];
    el.text.value = layer?.text ?? '';
    el.font.value = layer?.font ?? 'Arial';
    el.scale.value = layer?.size ?? 34;
    el.align.value = layer?.align ?? 'center';
    render();
    if (focus) el.text.focus();
  }

  el.add.addEventListener('click', () => {
    layers.push({ text: '', font: 'Arial', size: 34, x: 28, y: 30 + 35 * layers.length, align: 'center' });
    select(layers.length - 1, true);
  });
  el.remove.addEventListener('click', () => {
    layers.splice(active, 1);
    select(Math.min(active, layers.length - 1));
    (active < 0 ? el.add : el.layer).focus();
  });
  el.layer.addEventListener('change', () => select(Number(el.layer.value)));
  for (const [control, field] of [['text', 'text'], ['font', 'font'], ['align', 'align']]) {
    el[control].addEventListener('input', () => {
      layers[active][field] = el[control].value;
      render();
    });
  }
  el.scale.addEventListener('input', () => {
    if (el.scale.validity.valid && el.scale.value !== '') {
      layers[active].size = el.scale.valueAsNumber;
      render();
    }
  });
  el.scale.addEventListener('blur', () => { if (active >= 0) el.scale.value = layers[active].size; });
  for (const [id, delta] of [['smaller', -1], ['larger', 1]]) {
    byId(id).addEventListener('click', () => {
      const layer = layers[active];
      layer.size = limit(layer.size + delta, Number(el.scale.min), Number(el.scale.max));
      el.scale.value = layer.size;
      render();
    });
  }
  el.color.addEventListener('change', () => {
    el.image.src = '/assets/img/custom-baby-tee/' + el.color.value + '.webp';
    el.image.alt = colors[el.color.value] + ' Baby Tee, front';
    updateSizes();
    render();
  });
  el.size.addEventListener('change', () => { updateFinishes(); render(); });
  el.finish.addEventListener('change', render);
  updateSizes();

  function pointer(event) {
    const r = el.art.getBoundingClientRect();
    return { x: (event.clientX - r.left) * area.width / r.width, y: (event.clientY - r.top) * area.height / r.height };
  }
  el.art.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    const p = pointer(event);
    const index = layers.findLastIndex(layer => {
      const box = measure(layer);
      return layer.text.trim() && p.x >= layer.x && p.x <= layer.x + box.width &&
        p.y >= layer.y && p.y <= layer.y + box.height;
    });
    if (index < 0) return;
    select(index);
    el.art.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: p.x - layers[index].x, y: p.y - layers[index].y };
  });
  el.art.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || active < 0) return;
    const p = pointer(event);
    Object.assign(layers[active], { x: p.x - drag.x, y: p.y - drag.y });
    render();
  });
  el.art.addEventListener('lostpointercapture', () => { drag = null; });
  el.art.addEventListener('keydown', event => {
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!move || active < 0) return;
    event.preventDefault();
    const layer = layers[active];
    const step = event.shiftKey ? 10 : 1;
    layer.x += step * move[0];
    layer.y += step * move[1];
    render();
  });

  function download(blob, extension) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'custom-baby-tee.' + extension;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }

  el.save.addEventListener('click', () => {
    const variant = variantsForColor().find(item => item.size === el.size.value);
    const draft = {
      version: 1, product: 'custom-baby-tee', side: 'front', area,
      teeColor: el.color.value, garmentSize: variant?.size ?? null, sku: variant?.sku ?? null,
      printFinish: el.finish.value || null,
      previewInk: ink(), layers: layers.filter(layer => layer.text.trim())
    };
    download(new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' }), 'json');
  });
  el.png.addEventListener('click', () => {
    const artwork = document.createElement('canvas');
    artwork.width = el.art.width;
    artwork.height = el.art.height;
    draw(artwork.getContext('2d'), layers.map(layer => ({ layer, box: measure(layer) })), false);
    artwork.toBlob(blob => { if (blob) download(blob, 'png'); });
  });
})();
