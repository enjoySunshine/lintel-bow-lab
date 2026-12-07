function el(name) {
  const node = {
    nodeType: 1, nodeName: name, tagName: name, attrs: {}, children: [], style: {}, parentNode: null,
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    setAttributeNS(_n, k, v) { this.attrs[k] = String(v); },
    removeAttribute(k) { delete this.attrs[k]; },
    getAttribute(k) { return this.attrs[k]; },
    querySelector() { return null; },
    get childNodes() { return this.children; },
    get lastChild() { return this.children[this.children.length - 1] || null; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    getContext() { return { measureText() { return { width: 0, actualBoundingBoxAscent: 0, actualBoundingBoxDescent: 0 }; } }; },
  };
  return node;
}
globalThis.document = { createElementNS: (_n, n) => el(n), createElement: (n) => el(n), body: el('body') };
globalThis.window = globalThis;
const Two = (await import('../src/two.js')).default;

function vert(v) {
  const head = `${v.command} ${v.x} ${v.y}`;
  if (v.command === 'Q') return `${head} ${v.controls.right.x} ${v.controls.right.y}`;
  return head;
}

function row(name, x, y, w, h, bow) {
  const two = new Two({ width: 300, height: 200 });
  const plate = two.makeRectangle(x, y, w, h);
  if (bow !== undefined) plate.bow = bow;
  plate._update();
  const verts = plate.vertices.map(vert).join(' | ');
  two.update();
  const attrs = plate._renderer.elem.attrs;
  const cell = (v) => (v === undefined || v === null ? '' : String(v));
  process.stdout.write([name, cell(plate.bow), verts, attrs.d, attrs.transform].join('\t') + '\n');
}

row('plate', 10, 6, 100, 40);
row('arch', 10, 6, 100, 40, 12);
row('tall', 10, 6, 100, 40, 20);
row('chip', 0, 0, 80, 20, 8);
row('flat', 0, 0, 80, 20, 0);
