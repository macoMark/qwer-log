// 화면에 그려진 카드(DOM)를 읽어 캔버스에 배경, 사물, 도형, 글자를 그대로 그린다.
// 리캡 카드가 쓰는 CSS만 안다. 카드에 새 효과를 쓰면 여기에도 넣어야 저장한 그림에 나온다
import { split, rgba, color, place, shadow, gradient } from './css.js';

const px = s => parseFloat(s) || 0;
const blank = c => !c || c === 'none' || rgba(c)[3] === 0;

// 그림은 화면을 멈추지 않도록 따로 풀어서 가져온다. 한 장을 다 그리면 버린다
async function pic(src) {
  try {
    const r = await fetch(src);
    if (r.ok && window.createImageBitmap) return await createImageBitmap(await r.blob());
  } catch {
    // 아래의 보통 방법으로 받는다
  }
  const im = new Image();
  im.src = src;
  await im.decode();
  return im;
}
const wide = im => im.naturalWidth || im.width, tall = im => im.naturalHeight || im.height;

function roundRect(ctx, x, y, w, h, r) {
  if (!r || !r.some(v => v[0] && v[1])) {
    ctx.rect(x, y, w, h);
    return;
  }
  const f = Math.min(1, w / (r[0][0] + r[1][0]), w / (r[3][0] + r[2][0]), h / (r[0][1] + r[3][1]), h / (r[1][1] + r[2][1])), q = r.map(v => [v[0] * f, v[1] * f]);
  ctx.moveTo(x + q[0][0], y);
  ctx.lineTo(x + w - q[1][0], y);
  ctx.ellipse(x + w - q[1][0], y + q[1][1], q[1][0], q[1][1], 0, -Math.PI / 2, 0);
  ctx.lineTo(x + w, y + h - q[2][1]);
  ctx.ellipse(x + w - q[2][0], y + h - q[2][1], q[2][0], q[2][1], 0, 0, Math.PI / 2);
  ctx.lineTo(x + q[3][0], y + h);
  ctx.ellipse(x + q[3][0], y + h - q[3][1], q[3][0], q[3][1], 0, Math.PI / 2, Math.PI);
  ctx.lineTo(x, y + q[0][1]);
  ctx.ellipse(x + q[0][0], y + q[0][1], q[0][0], q[0][1], 0, Math.PI, Math.PI * 1.5);
  ctx.closePath();
}

// 자리를 잴 때만 쓰는 규칙. 재는 카드에만 표시를 달아서 다른 화면은 다시 계산하지 않게 한다
const flat = document.createElement('style');
flat.textContent = '[data-shot] *:not(svg, svg *), [data-shot] svg { transform: none !important; perspective: none !important; }';

/*
  1. read(): 모양을 모두 끄고(transform 없이) 놓인 자리를 재고, 켜진 값과 함께 나무로 만든다.
  2. draw(): 나무를 따라가며 그린다. transform은 우리가 직접 곱한다.
*/
async function read(root, breathe) {
  const tree = el => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none') return null;
    const s = {};
    for (const k of ['display', 'position', 'zIndex', 'opacity', 'visibility', 'transform', 'transformOrigin', 'filter', 'clipPath', 'overflowX', 'backfaceVisibility', 'transformStyle',
      'backgroundColor', 'backgroundImage', 'backgroundPosition', 'backgroundSize', 'backgroundRepeat', 'backgroundOrigin', 'boxShadow', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
      'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'borderTopStyle', 'borderRightStyle', 'borderBottomStyle', 'borderLeftStyle',
      'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'objectFit',
      'color', 'fontStyle', 'fontWeight', 'fontSize', 'fontFamily', 'letterSpacing', 'fontVariantNumeric', 'textShadow', 'webkitTextStrokeWidth', 'webkitTextStrokeColor', 'paintOrder']) s[k] = cs[k];
    s.mask = cs.maskImage || cs.webkitMaskImage || 'none';
    if (s.mask !== 'none') {
      s.maskPosition = cs.maskPosition || cs.webkitMaskPosition;
      s.maskSize = cs.maskSize || cs.webkitMaskSize;
      s.maskRepeat = cs.maskRepeat || cs.webkitMaskRepeat;
    }
    const n = { el, s, kids: [] };
    if (el.localName !== 'svg' && el.localName !== 'img') {
      for (const c of el.childNodes) {
        if (c.nodeType === 3 && c.data.trim()) n.kids.push({ text: c });
        else if (c.nodeType === 1 && c.localName !== 'style') {
          const k = tree(c);
          if (k) n.kids.push(k);
        }
      }
    }
    return n;
  };
  const top = tree(root);
  await breathe();
  if (!flat.isConnected) document.head.append(flat);
  root.parentNode.setAttribute('data-shot', '');
  const base = root.getBoundingClientRect(), range = document.createRange();
  const box = r => ({ x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height });
  const measure = async n => {
    await breathe();
    if (n.text) {
      // 글자를 줄마다 모은다
      const t = n.text, lines = [];
      let i = 0;
      for (const ch of t.data) {
        range.setStart(t, i);
        range.setEnd(t, i += ch.length);
        const r = [...range.getClientRects()].at(-1);
        if (!r || !r.width) continue;
        const b = box(r), last = lines.at(-1), c = /\s/.test(ch) ? ' ' : ch;
        if (last && Math.abs(last.y - b.y) < b.h / 2 && b.x > last.x - 1) {
          last.s += c;
          last.at.push(b.x);
          last.w = b.x + b.w - last.x;
        } else lines.push({ s: c, x: b.x, y: b.y, w: b.w, h: b.h, at: [b.x] });
      }
      n.lines = lines;
      return;
    }
    n.box = box(n.el.getBoundingClientRect());
    for (const k of n.kids) await measure(k);
  };
  await measure(top);
  root.parentNode.removeAttribute('data-shot');
  return top;
}

function needed(n, out = new Set()) {
  if (n.text) return out;
  if (n.el.localName === 'img') out.add(n.el.currentSrc || n.el.src);
  for (const m of n.s.backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)) out.add(m[1]);
  n.kids.forEach(k => needed(k, out));
  return out;
}

export async function paint(root, W, H, breathe) {
  const top = await read(root, breathe), K = W / top.box.w;
  const got = new Map(await Promise.all([...needed(top)].map(async s => [s, await pic(s)])));
  const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H });
  // 다 그린 뒤 바로 파일로 바꾸므로 처음부터 그렇게 쓰겠다고 알린다
  const main = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  main.imageSmoothingQuality = 'high';
  main.fillStyle = '#000';
  main.fillRect(0, 0, W, H);
  main.setTransform(K, 0, 0, H / top.box.h, 0, 0);

  // 묶음 효과(그림자, 투명도, 마스크)는 따로 그린 뒤 한 번에 얹는다. area: 그 묶음이 차지하는 화소 자리 [x, y, w, h]
  const layer = (ctx, area) => {
    const [x, y, w, h] = area, c = Object.assign(document.createElement('canvas'), { width: w, height: h }), q = c.getContext('2d', { willReadFrequently: true });
    q.imageSmoothingQuality = 'high';
    q.setTransform(new DOMMatrix([1, 0, 0, 1, -x, -y]).multiply(new DOMMatrix([1, 0, 0, 1, ...(ctx.area || [0, 0]).slice(0, 2)])).multiply(ctx.getTransform()));
    q.area = area;
    return q;
  };
  const stamp = (ctx, q) => {
    const [ox, oy] = ctx.area || [0, 0];
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(q.canvas, q.area[0] - ox, q.area[1] - oy);
    ctx.restore();
    q.canvas.width = q.canvas.height = 0;
  };
  // 자식까지 합쳐 그림이 닿는 자리. 글자 테두리와 자식의 그림자가 들어가도록 조금 넓게 잡는다
  const reach = (ctx, n) => {
    const e = [W, H, 0, 0], see = (b, m) => {
      for (const [x, y] of [[b.x, b.y], [b.x + b.w, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h]]) {
        const p = m.transformPoint({ x, y });
        e[0] = Math.min(e[0], p.x);
        e[1] = Math.min(e[1], p.y);
        e[2] = Math.max(e[2], p.x);
        e[3] = Math.max(e[3], p.y);
      }
    };
    const walk = (k, m) => {
      if (k.text) k.lines.forEach(l => see(l, m));
      else {
        see(k.box, m);
        k.kids.forEach(q => walk(q, q.text || q.s.transform === 'none' ? m : m.multiply(turned(q))));
      }
    };
    walk(n, new DOMMatrix([1, 0, 0, 1, ...(ctx.area || [0, 0]).slice(0, 2)]).multiply(ctx.getTransform()));
    const pad = 24 * K, x = Math.max(0, Math.floor(e[0] - pad)), y = Math.max(0, Math.floor(e[1] - pad));
    return [x, y, Math.max(1, Math.min(W, Math.ceil(e[2] + pad)) - x), Math.max(1, Math.min(H, Math.ceil(e[3] + pad)) - y)];
  };
  const turned = n => {
    const m = new DOMMatrix(n.s.transform), [ox, oy] = n.s.transformOrigin.split(' ').map(px), x = n.box.x + ox, y = n.box.y + oy;
    return new DOMMatrix([1, 0, 0, 1, x, y]).multiply(new DOMMatrix([m.a, m.b, m.c, m.d, m.e, m.f])).multiply(new DOMMatrix([1, 0, 0, 1, -x, -y]));
  };
  // 캔버스 그림자는 transform을 따라가지 않으므로 방향과 크기를 직접 곱한다
  const cast = (ctx, sh, k = 1) => {
    const m = ctx.getTransform(), z = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
    ctx.shadowColor = sh.color;
    ctx.shadowOffsetX = m.a * sh.x + m.c * sh.y;
    ctx.shadowOffsetY = m.b * sh.x + m.d * sh.y;
    ctx.shadowBlur = sh.blur * z * k;
  };

  // 배경 한 겹. 칸을 하나씩 직접 그려서 크기가 소수여도 밀리지 않게 한다
  const tiles = (ctx, src, area, clip, pos, size, rep) => {
    let w = area.w, h = area.h;
    const url = src.match(/^url\("?([^")]+)"?\)$/), im = url && got.get(url[1]);
    if (im) [w, h] = [wide(im), tall(im)];
    if (size !== 'auto' && size !== 'auto auto') {
      const [a, b = 'auto'] = split(size, ' '), at = (v, t) => (v.endsWith('%') ? parseFloat(v) / 100 * t : parseFloat(v));
      if (a === 'contain' || a === 'cover') {
        const f = Math[a === 'contain' ? 'min' : 'max'](area.w / w, area.h / h);
        [w, h] = [w * f, h * f];
      } else {
        const r = h / w, nw = a === 'auto' ? null : at(a, area.w), nh = b === 'auto' ? null : at(b, area.h);
        w = nw ?? (im ? nh / r : w);
        h = nh ?? (im ? w * r : h);
      }
    }
    const [ox, oy] = place(pos, [area.w - w, area.h - h]), one = /no-repeat/.test(rep), draw = im ? c => c.drawImage(im, 0, 0, w, h) : gradient(src, w, h);
    const m = ctx.getTransform(), straight = !m.b && !m.c;
    const x0 = area.x + ox, y0 = area.y + oy, x1 = one ? x0 : x0 - Math.ceil((x0 - clip.x) / w - 1e-6) * w, y1 = one ? y0 : y0 - Math.ceil((y0 - clip.y) / h - 1e-6) * h;
    for (let y = y1; y < clip.y + clip.h - 1e-6; y += h) {
      for (let x = x1; x < clip.x + clip.w - 1e-6; x += w) {
        ctx.save();
        ctx.translate(x, y);
        if (im) draw(ctx);
        else {
          draw(ctx, (c, q, k = 1) => {
            const r = q || [0, 0, w, h];
            let [a, b, e, f] = [r[0], r[1], r[0] + r[2], r[1] + r[3]];
            // 칸끼리 맞닿는 줄이 비치지 않게 화소에 맞춘다
            if (straight) {
              const sx = v => (Math.round((x + v) * m.a + m.e) - m.e) / m.a - x, sy = v => (Math.round((y + v) * m.d + m.f) - m.f) / m.d - y;
              [a, b, e, f] = [sx(a), sy(b), sx(e), sy(f)];
            }
            c.fillRect(a, b / k, e - a, (f - b) / k);
          });
        }
        ctx.restore();
        if (one) return;
      }
    }
  };
  const nth = (s, i) => {
    const l = split(s);
    return l[i % l.length];
  };

  const radii = (s, b) => ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius'].map(k => {
    const [a, c = a] = s[k].split(' '), at = (v, t) => (v.endsWith('%') ? parseFloat(v) / 100 * t : px(v));
    return [at(a, b.w), at(c, b.h)];
  });
  const widths = s => [px(s.borderTopWidth), px(s.borderRightWidth), px(s.borderBottomWidth), px(s.borderLeftWidth)];
  const inner = (b, w, r) => [b.x + w[3], b.y + w[0], b.w - w[1] - w[3], b.h - w[0] - w[2],
    [[r[0][0] - w[3], r[0][1] - w[0]], [r[1][0] - w[1], r[1][1] - w[0]], [r[2][0] - w[1], r[2][1] - w[2]], [r[3][0] - w[3], r[3][1] - w[2]]].map(v => (v[0] > 0 && v[1] > 0 ? v : [0, 0]))];

  const boxes = (ctx, n) => {
    const { s, box: b } = n, w = widths(s), r = radii(s, b);
    const shadows = s.boxShadow === 'none' ? [] : split(s.boxShadow).map(shadow);
    for (const sh of shadows.filter(q => !q.inset).reverse()) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(b.x - 999, b.y - 999, b.w + 1998, b.h + 1998);
      roundRect(ctx, b.x, b.y, b.w, b.h, r);
      ctx.clip('evenodd');
      // 상자는 멀리 치워 두고 그림자만 제자리에 떨어뜨린다
      cast(ctx, { ...sh, x: sh.x + 2000 });
      ctx.fillStyle = '#000';
      ctx.beginPath();
      roundRect(ctx, b.x - sh.spread - 2000, b.y - sh.spread, b.w + sh.spread * 2, b.h + sh.spread * 2, r.map(v => v.map(q => q && q + sh.spread)));
      ctx.fill();
      ctx.restore();
    }
    if (!blank(s.backgroundColor)) {
      ctx.fillStyle = s.backgroundColor;
      ctx.beginPath();
      roundRect(ctx, b.x, b.y, b.w, b.h, r);
      ctx.fill();
    }
    if (s.backgroundImage !== 'none') {
      const list = split(s.backgroundImage), [ix, iy, iw, ih] = inner(b, w, r);
      ctx.save();
      ctx.beginPath();
      roundRect(ctx, b.x, b.y, b.w, b.h, r);
      ctx.clip();
      for (let i = list.length - 1; i >= 0; i--) {
        const area = nth(s.backgroundOrigin, i) === 'border-box' ? b : { x: ix, y: iy, w: iw, h: ih };
        tiles(ctx, list[i], area, b, nth(s.backgroundPosition, i), nth(s.backgroundSize, i), nth(s.backgroundRepeat, i));
      }
      ctx.restore();
    }
    for (const sh of shadows.filter(q => q.inset)) {
      // 안쪽 그림자는 번짐 없는 테두리로만 쓴다
      const [ix, iy, iw, ih, ir] = inner(b, w, r), t = sh.spread;
      ctx.fillStyle = sh.color;
      ctx.beginPath();
      roundRect(ctx, ix, iy, iw, ih, ir);
      roundRect(ctx, ix + t, iy + t, iw - t * 2, ih - t * 2, ir.map(v => v.map(q => Math.max(0, q - t))));
      ctx.fill('evenodd');
    }
    const side = ['Top', 'Right', 'Bottom', 'Left'].map((k, i) => ({ w: s[`border${k}Style`] === 'none' ? 0 : w[i], c: s[`border${k}Color`], st: s[`border${k}Style`] })), on = side.filter(q => q.w && !blank(q.c));
    if (!on.length) return;
    if (on.length === 4 && on.every(q => q.c === on[0].c && q.st === 'solid')) {
      ctx.fillStyle = on[0].c;
      ctx.beginPath();
      roundRect(ctx, b.x, b.y, b.w, b.h, r);
      roundRect(ctx, ...inner(b, w, r));
      ctx.fill('evenodd');
      return;
    }
    side.forEach((q, i) => {
      if (!q.w || blank(q.c)) return;
      const tall = i % 2, L = tall ? b.h : b.w, x = i === 1 ? b.x + b.w - q.w : b.x, y = i === 2 ? b.y + b.h - q.w : b.y;
      ctx.fillStyle = q.c;
      if (q.st !== 'dashed') {
        ctx.fillRect(x, y, tall ? q.w : L, tall ? L : q.w);
        return;
      }
      // 점선: 두께의 두 배짜리 조각과 그만한 틈. 끝이 조각으로 맞도록 틈을 조금 조절한다
      const d = q.w * 2, k = Math.max(1, Math.round((L / d + 1) / 2)), gap = k > 1 ? (L - k * d) / (k - 1) : 0;
      for (let j = 0; j < k; j++) ctx.fillRect(tall ? x : x + j * (d + gap), tall ? y + j * (d + gap) : y, tall ? q.w : d, tall ? d : q.w);
    });
  };

  const letters = (ctx, n, s) => {
    ctx.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const m = ctx.measureText('가A'), up = m.fontBoundingBoxAscent, down = m.fontBoundingBoxDescent;
    const stroke = px(s.webkitTextStrokeWidth), first = /^stroke/.test(s.paintOrder);
    const put = (l, dx, dy, fillColor, strokeColor) => {
      const y = l.y + (l.h - up - down) / 2 + up + dy;
      const say = f => {
        if (s.letterSpacing === 'normal' && !/tabular/.test(s.fontVariantNumeric) && Math.abs(ctx.measureText(l.s).width - l.w) < 1) ctx[f](l.s, l.x + dx, y);
        else [...l.s].forEach((c, i) => ctx[f](c, l.at[i] + dx, y));
      };
      const line = () => {
        if (!stroke || blank(strokeColor)) return;
        ctx.lineWidth = stroke;
        ctx.lineJoin = 'miter';
        ctx.miterLimit = 4;
        ctx.strokeStyle = strokeColor;
        say('strokeText');
      };
      if (first) line();
      ctx.fillStyle = fillColor;
      say('fillText');
      if (!first) line();
    };
    const sh = s.textShadow === 'none' ? [] : split(s.textShadow).map(shadow).reverse();
    for (const l of n.lines) {
      for (const q of sh) {
        if (!q.blur) put(l, q.x, q.y, q.color, q.color);
        else {
          ctx.save();
          cast(ctx, { ...q, x: q.x + 2000 });
          put(l, -2000, 0, s.color, s.webkitTextStrokeColor);
          ctx.restore();
        }
      }
      put(l, 0, 0, s.color, s.webkitTextStrokeColor);
    }
  };

  // 도형(SVG)은 그림으로 바꾸지 않고 하나씩 그린다. 그래야 안에 든 글자에 웹 글꼴이 먹고 크게 그려도 또렷하다
  const shape = (ctx, el, host) => {
    const tag = el.localName, cs = getComputedStyle(el);
    if (/^(defs|style|title|linearGradient|radialGradient|clipPath|mask|symbol)$/.test(tag) || cs.display === 'none' || cs.visibility === 'hidden') return;
    ctx.save();
    const t = el.transform?.baseVal.numberOfItems ? el.transform.baseVal.consolidate().matrix : null;
    if (t) ctx.transform(t.a, t.b, t.c, t.d, t.e, t.f);
    const op = +cs.opacity, mask = el.getAttribute('mask')?.match(/#([^)"']+)/), group = (op < 1 && el.childElementCount) || mask, out = ctx;
    if (group) ctx = layer(ctx, ctx.area || [0, 0, W, H]);
    else ctx.globalAlpha *= op;
    if (tag === 'g' || tag === 'svg' || tag === 'a') for (const c of el.children) shape(ctx, c, host);
    else if (tag === 'use') {
      const to = host.querySelector(el.getAttribute('href') || el.getAttribute('xlink:href'));
      ctx.translate(px(el.getAttribute('x')), px(el.getAttribute('y')));
      if (to) shape(ctx, to, host);
    } else {
      const v = k => el[k].baseVal.value, p = new Path2D();
      if (tag === 'path') p.addPath(new Path2D(el.getAttribute('d')));
      else if (tag === 'circle') p.arc(v('cx'), v('cy'), v('r'), 0, 7);
      else if (tag === 'ellipse') p.ellipse(v('cx'), v('cy'), v('rx'), v('ry'), 0, 0, 7);
      else if (tag === 'line') { p.moveTo(v('x1'), v('y1')); p.lineTo(v('x2'), v('y2')); }
      else if (tag === 'polygon' || tag === 'polyline') p.addPath(new Path2D('M' + el.getAttribute('points') + (tag === 'polygon' ? 'z' : '')));
      else if (tag === 'rect') {
        const rx = v('rx') || v('ry');
        roundRect(p, v('x'), v('y'), v('width'), v('height'), Array(4).fill([rx, rx]));
      } else if (tag !== 'text') throw new Error('모르는 도형: ' + tag);
      const tint = c => {
        const ref = c.match(/^url\("?.*#([^")]+)"?\)/);
        if (!ref) return c;
        const g = host.querySelector('#' + CSS.escape(ref[1])), b = el.getBBox(), whole = g.getAttribute('gradientUnits') !== 'userSpaceOnUse';
        const num = (k, d) => { const a = g.getAttribute(k) ?? d; return a.endsWith('%') ? parseFloat(a) / 100 : +a; };
        const X = q => (whole ? b.x + q * b.width : q), Y = q => (whole ? b.y + q * b.height : q);
        const o = g.localName === 'linearGradient' ? ctx.createLinearGradient(X(num('x1', '0')), Y(num('y1', '0')), X(num('x2', '1')), Y(num('y2', '0')))
          : ctx.createRadialGradient(X(num('cx', '.5')), Y(num('cy', '.5')), 0, X(num('cx', '.5')), Y(num('cy', '.5')), num('r', '.5') * (whole ? Math.max(b.width, b.height) : 1));
        for (const st of g.querySelectorAll('stop')) {
          const q = getComputedStyle(st), k = rgba(q.stopColor), at = st.getAttribute('offset') || '0';
          o.addColorStop(at.endsWith('%') ? parseFloat(at) / 100 : +at, color([k[0], k[1], k[2], k[3] * q.stopOpacity]));
        }
        return o;
      };
      const base = ctx.globalAlpha;
      const inside = () => {
        if (cs.fill === 'none') return;
        ctx.globalAlpha = base * cs.fillOpacity;
        ctx.fillStyle = tint(cs.fill);
        if (tag === 'text') words('fillText');
        else ctx.fill(p, cs.fillRule);
      };
      const edge = () => {
        if (cs.stroke === 'none' || !px(cs.strokeWidth)) return;
        ctx.globalAlpha = base * cs.strokeOpacity;
        ctx.strokeStyle = tint(cs.stroke);
        ctx.lineWidth = px(cs.strokeWidth);
        ctx.lineCap = cs.strokeLinecap;
        ctx.lineJoin = cs.strokeLinejoin;
        ctx.miterLimit = +cs.strokeMiterlimit;
        ctx.setLineDash(cs.strokeDasharray === 'none' ? [] : cs.strokeDasharray.split(/[\s,]+/).map(px));
        ctx.lineDashOffset = px(cs.strokeDashoffset);
        if (tag === 'text') words('strokeText');
        else ctx.stroke(p);
      };
      const words = f => {
        const s = el.textContent;
        ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        // 놓이는 자리는 브라우저가 계산한 것을 그대로 쓴다(가운데 맞춤, 자간, 너비 맞춤)
        const n = el.getNumberOfChars();
        if (cs.letterSpacing === 'normal' && !el.hasAttribute('textLength')) {
          const a = el.getStartPositionOfChar(0);
          ctx[f](s, a.x, a.y);
        } else for (let i = 0; i < n; i++) { const a = el.getStartPositionOfChar(i); ctx[f](s[i], a.x, a.y); }
      };
      if (/^stroke/.test(cs.paintOrder)) { edge(); inside(); } else { inside(); edge(); }
    }
    if (group) {
      if (mask) {
        // 흰 곳은 남기고 검은 곳은 지운다. 마스크에는 흰색과 검은색만 쓴다
        const src = host.querySelector('#' + CSS.escape(mask[1])), q = layer(ctx, ctx.area);
        for (const c of src.children) shape(q, c, host);
        const im = q.getImageData(0, 0, q.canvas.width, q.canvas.height), d = im.data;
        for (let i = 0; i < d.length; i += 4) d[i + 3] = d[i + 3] * (d[i] * 0.2126 + d[i + 1] * 0.7152 + d[i + 2] * 0.0722) / 255;
        q.putImageData(im, 0, 0);
        ctx.globalCompositeOperation = 'destination-in';
        stamp(ctx, q);
      }
      out.globalAlpha *= op;
      stamp(out, ctx);
    }
    out.restore();
  };

  const vector = (ctx, n) => {
    const { el, s } = n, b = n.box, x = b.x + px(s.borderLeftWidth) + px(s.paddingLeft), y = b.y + px(s.borderTopWidth) + px(s.paddingTop);
    const w = b.w - px(s.borderLeftWidth) - px(s.paddingLeft) - px(s.borderRightWidth) - px(s.paddingRight), h = b.h - px(s.borderTopWidth) - px(s.paddingTop) - px(s.borderBottomWidth) - px(s.paddingBottom);
    const v = el.viewBox.baseVal;
    ctx.save();
    if (s.overflowX !== 'visible') {
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
    }
    ctx.translate(x, y);
    if (v && v.width) {
      const none = el.getAttribute('preserveAspectRatio') === 'none', kx = w / v.width, ky = h / v.height, k = Math.min(kx, ky);
      if (none) ctx.scale(kx, ky);
      else {
        ctx.translate((w - v.width * k) / 2, (h - v.height * k) / 2);
        ctx.scale(k, k);
      }
      ctx.translate(-v.x, -v.y);
    }
    for (const c of el.children) shape(ctx, c, el);
    ctx.restore();
  };

  const photo = (ctx, n) => {
    const { el, s } = n, im = got.get(el.currentSrc || el.src), w = widths(s), b = n.box;
    const x = b.x + w[3] + px(s.paddingLeft), y = b.y + w[0] + px(s.paddingTop), W1 = b.w - w[1] - w[3] - px(s.paddingLeft) - px(s.paddingRight), H1 = b.h - w[0] - w[2] - px(s.paddingTop) - px(s.paddingBottom);
    let iw = W1, ih = H1;
    if (s.objectFit === 'contain' || s.objectFit === 'cover') {
      const f = Math[s.objectFit === 'contain' ? 'min' : 'max'](W1 / wide(im), H1 / tall(im));
      [iw, ih] = [wide(im) * f, tall(im) * f];
    }
    const cut = s.objectFit === 'cover' || radii(s, b).some(v => v[0]);
    if (cut) {
      ctx.save();
      ctx.beginPath();
      roundRect(ctx, ...inner(b, w, radii(s, b)));
      ctx.clip();
    }
    ctx.drawImage(im, x + (W1 - iw) / 2, y + (H1 - ih) / 2, iw, ih);
    if (cut) ctx.restore();
  };

  const order = k => (k.text || (k.s.position === 'static' && k.s.zIndex === 'auto' && k.s.transform === 'none' && k.s.opacity === '1' && k.s.filter === 'none') ? 0 : k.s.zIndex === 'auto' || k.s.zIndex === '0' ? 0.5 : +k.s.zIndex);

  // flip: 뒤집힌 면이 이쪽을 보고 있는지. 카드 뒷면처럼 backface-visibility를 쓰는 곳에서만 본다
  const draw = async (ctx, n, parent, flip) => {
    if (n.text) {
      if (parent.s.visibility !== 'hidden') letters(ctx, n, parent.s);
      return;
    }
    await breathe(() => main.getImageData(0, 0, 1, 1));
    const { s, box: b } = n;
    if (s.opacity === '0') return;
    ctx.save();
    let face = flip;
    if (s.transform !== 'none') {
      const m = turned(n);
      if (new DOMMatrix(s.transform).m33 < 0) face = -flip;
      ctx.transform(m.a, m.b, m.c, m.d, m.e, m.f);
    }
    if (s.backfaceVisibility === 'hidden' && face < 0) {
      ctx.restore();
      return;
    }
    const drop = [...s.filter.matchAll(/drop-shadow\(((?:[^()]|\([^()]*\))*)\)/g)].map(q => shadow(q[1]));
    if (s.filter !== 'none' && !drop.length) throw new Error('모르는 효과: ' + s.filter);
    const lone = n.el.localName === 'img' && s.backgroundImage === 'none' && blank(s.backgroundColor) && s.borderTopWidth === '0px', masked = s.mask !== 'none', cut = s.clipPath !== 'none';
    const group = masked || (drop.length && (!lone || drop.length > 1 || cut)) || (s.opacity !== '1' && !lone), out = ctx;
    if (group) ctx = layer(ctx, reach(ctx, n));
    else {
      ctx.globalAlpha *= +s.opacity;
      if (drop.length) cast(ctx, drop[0], 2);
    }
    if (cut) {
      const at = s.clipPath.match(/polygon\((?:(?:evenodd|nonzero),)?(.*)\)/);
      if (!at) throw new Error('모르는 모양: ' + s.clipPath);
      ctx.beginPath();
      split(at[1]).forEach(p => ctx.lineTo(...p.split(' ').map((v, i) => (i ? b.y : b.x) + (v.endsWith('%') ? parseFloat(v) / 100 * (i ? b.h : b.w) : px(v)))));
      ctx.closePath();
      ctx.clip();
    }
    if (s.visibility !== 'hidden') {
      boxes(ctx, n);
      if (n.el.localName === 'img') photo(ctx, n);
      else if (n.el.localName === 'svg') vector(ctx, n);
    }
    if (n.kids.length) {
      ctx.save();
      if (s.overflowX !== 'visible') {
        ctx.beginPath();
        roundRect(ctx, ...inner(b, widths(s), radii(s, b)));
        ctx.clip();
      }
      for (const k of n.kids.map((q, i) => [order(q), i, q]).sort((p, q) => p[0] - q[0] || p[1] - q[1])) await draw(ctx, k[2], n, face);
      ctx.restore();
    }
    if (group) {
      if (masked) {
        const q = layer(ctx, ctx.area), list = split(s.mask);
        q.save();
        q.beginPath();
        q.rect(b.x, b.y, b.w, b.h);
        q.clip();
        list.forEach((v, i) => tiles(q, v, b, b, nth(s.maskPosition, i), nth(s.maskSize, i), nth(s.maskRepeat, i)));
        q.restore();
        ctx.save();
        ctx.globalCompositeOperation = 'destination-in';
        stamp(ctx, q);
        ctx.restore();
      }
      out.globalAlpha *= +s.opacity;
      if (drop.length) cast(out, drop[0], 2);
      stamp(out, ctx);
    }
    out.restore();
  };
  await draw(main, top, null, 1);
  got.forEach(im => im.close?.());
  return canvas;
}
