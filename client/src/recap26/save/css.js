// 계산된 CSS 값을 읽는 도구

// 괄호 밖의 구분자로만 자른다
export function split(s, sep = ',') {
  const out = [];
  let deep = 0, cur = '';
  for (const c of s) {
    if (c === '(') deep++;
    else if (c === ')') deep--;
    if (!deep && (sep === ' ' ? /\s/.test(c) : c === sep)) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const NAMED = { transparent: [0, 0, 0, 0], black: [0, 0, 0, 1], white: [255, 255, 255, 1] };
export function rgba(s) {
  if (NAMED[s]) return NAMED[s];
  if (s[0] === '#') {
    const h = s.length < 6 ? [...s.slice(1)].map(c => c + c).join('') : s.slice(1);
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).concat(h.length > 6 ? parseInt(h.slice(6, 8), 16) / 255 : 1);
  }
  const n = s.match(/[\d.]+%?/g).map(v => (v.endsWith('%') ? parseFloat(v) / 100 : +v));
  return [n[0], n[1], n[2], n[3] ?? 1];
}
export const color = c => `rgba(${c[0]},${c[1]},${c[2]},${c[3]})`;

const len = (s, base) => (s.endsWith('%') ? parseFloat(s) / 100 * base : parseFloat(s) || 0);
const SIDE = { left: '0%', top: '0%', center: '50%', right: '100%', bottom: '100%' };

// "x y"를 [기준 길이에서의 위치]로. room은 가로와 세로의 남는 길이
export function place(s, room) {
  let p = split(s, ' ');
  if (p.length === 1) p = /top|bottom/.test(p[0]) ? ['center', p[0]] : [p[0], 'center'];
  if (/top|bottom/.test(p[0]) && !/top|bottom/.test(p[1])) p = [p[1], p[0]];
  return [0, 1].map(i => len(SIDE[p[i]] ?? p[i], room[i]));
}

// "drop-shadow(색 x y 번짐)", "색 x y 번짐 퍼짐 inset"을 읽는다
export function shadow(s) {
  const parts = split(s, ' '), inset = parts.includes('inset');
  const c = parts.find(p => /^(rgb|#|transparent)/.test(p)), n = parts.filter(p => /^-?[\d.]/.test(p)).map(parseFloat);
  return { color: c || 'rgb(0,0,0)', x: n[0], y: n[1], blur: n[2] || 0, spread: n[3] || 0, inset };
}

// 색 멈춤 목록을 [위치(px), 색] 으로 편다. total은 100%의 길이
function stops(list, total) {
  const out = [];
  for (const s of list) {
    const m = s.match(/^((?:rgba?|hsla?)\([^)]*\)|#\w+|[a-z]+)\s*(.*)$/i), at = split(m[2], ' ');
    if (!at.length) out.push([null, rgba(m[1])]);
    for (const a of at) out.push([len(a, total), rgba(m[1])]);
  }
  if (out[0][0] === null) out[0][0] = 0;
  if (out.at(-1)[0] === null) out.at(-1)[0] = total;
  for (let i = 1; i < out.length; i++) {
    if (out[i][0] === null) {
      let j = i;
      while (out[j][0] === null) j++;
      const a = out[i - 1][0], step = (out[j][0] - a) / (j - i + 1);
      for (let k = i; k < j; k++) out[k][0] = a + step * (k - i + 1);
    }
    out[i][0] = Math.max(out[i][0], out[i - 1][0]);
  }
  return out;
}

// 캔버스는 투명한 검정을 거쳐 섞여서 가장자리가 탁해진다. 투명한 자리는 옆 색의 투명한 값으로 바꾼다
function clear(list) {
  return list.flatMap(([p, c], i) => {
    if (c[3]) return [[p, c]];
    const near = [list[i - 1], list[i + 1]].filter(q => q && q[1][3]);
    return near.length ? near.map(q => [p, [q[1][0], q[1][1], q[1][2], 0]]) : [[p, c]];
  });
}

function fill(g, list, from, to) {
  const size = to - from || 1e-6;
  for (const [p, c] of clear(list)) g.addColorStop(Math.min(1, Math.max(0, (p - from) / size)), color(c));
  return g;
}

function repeat(list, end) {
  const from = list[0][0], span = list.at(-1)[0] - from, out = [];
  for (let k = Math.floor(-from / span); from + k * span < end; k++) out.push(...list.map(([p, c]) => [p + k * span, c]));
  return out;
}

// 그라데이션을 w x h 칸에 그리는 함수로 바꾼다. rect(ctx, 칸 안의 네모, 세로 배율)는 부르는 쪽이 준다
export function gradient(src, w, h) {
  const m = src.match(/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s);
  if (!m) throw new Error('모르는 배경: ' + src);
  const args = split(m[3]), first = /^(rgb|hsl|#|transparent|black|white)/.test(args[0]) ? '' : args.shift();

  if (m[2] === 'linear') {
    let a = Math.PI;
    if (first.startsWith('to ')) {
      const t = first.split(' ').slice(1), sx = t.includes('right') ? 1 : t.includes('left') ? -1 : 0, sy = t.includes('bottom') ? 1 : t.includes('top') ? -1 : 0;
      // 모서리로 가는 방향은 칸의 비율에 따라 달라진다
      a = sx && sy ? Math.atan2(sx * h, -sy * w) : Math.atan2(sx, -sy);
    } else if (first) a = parseFloat(first) * Math.PI / 180;
    const dx = Math.sin(a), dy = -Math.cos(a), L = Math.abs(w * dx) + Math.abs(h * dy);
    let list = stops(args, L), from = 0, to = L;
    if (m[1]) list = repeat(list, L);
    from = Math.min(0, list[0][0]);
    to = Math.max(L, list.at(-1)[0]);
    const at = p => [w / 2 + dx * (p - L / 2), h / 2 + dy * (p - L / 2)];
    return (ctx, rect) => {
      ctx.fillStyle = fill(ctx.createLinearGradient(...at(from), ...at(to)), list, from, to);
      rect(ctx);
    };
  }

  if (m[2] === 'radial') {
    const [shape, pos = '50% 50%'] = first.split(/\s*\bat\s+/), [cx, cy] = place(pos || '50% 50%', [w, h]);
    const L = Math.abs(cx), R = Math.abs(w - cx), T = Math.abs(cy), B = Math.abs(h - cy), circle = /circle/.test(shape), px = shape.match(/([\d.]+)px/);
    let rx, ry;
    if (px) rx = ry = +px[1];
    else if (/closest-side/.test(shape)) {
      rx = Math.min(L, R);
      ry = Math.min(T, B);
      if (circle) rx = ry = Math.min(rx, ry);
    } else {
      const X = Math.max(L, R), Y = Math.max(T, B);
      if (circle) rx = ry = Math.hypot(X, Y);
      else {
        rx = X * Math.SQRT2;
        ry = Y * Math.SQRT2;
      }
    }
    const list = stops(args, rx), to = Math.max(rx, list.at(-1)[0]);
    return (ctx, rect) => {
      const k = ry / rx;
      ctx.save();
      ctx.scale(1, k);
      ctx.fillStyle = fill(ctx.createRadialGradient(cx, cy / k, 0, cx, cy / k, to), list, 0, to);
      rect(ctx, null, k);
      ctx.restore();
    };
  }

  // 원뿔은 두 색 바둑판으로만 쓴다: repeating-conic-gradient(A 0 25%, B 0 50%)
  const c = args.map(s => rgba(s.match(/^(rgba?\([^)]*\)|#\w+|[a-z]+)/)[1]));
  return (ctx, rect) => {
    ctx.fillStyle = color(c[0]);
    rect(ctx);
    ctx.fillStyle = color(c.at(-1));
    rect(ctx, [w / 2, h / 2, w / 2, h / 2]);
    rect(ctx, [0, 0, w / 2, h / 2]);
  };
}
