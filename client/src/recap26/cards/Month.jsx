import Card, { Bars } from '../Card';
import { NUM, TITLE } from '../cardText';
import { img } from '../img';
import { PEGS } from '../pegs';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes month-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
@keyframes month-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@keyframes month-enterMonth{0%{transform:translateY(-640px) rotate(5deg)}65%{transform:translateY(12px) rotate(-1deg)}100%{transform:none}}
@keyframes month-plug{0%{transform:scale(2.8) rotate(-50deg);opacity:0}60%{transform:scale(.82) rotate(8deg);opacity:1}100%{transform:none}}
@keyframes month-hop{0%,100%{transform:none}45%{transform:translateY(-7px) scale(1.35) rotate(18deg)}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

const sec = v => +v.toFixed(2);
const box = (label, value, unit, left, at) => ({ label, value, unit, left, at: sec(at), long: (value + unit).length > 5 });

// 출석한 자리에 별이 꽂히고, 출석률, 제일 많이 만난 달, 연속 횟수가 차례로 나온다
function layout(d) {
  const best = d.bestMonth, run = d.streak;
  const at = d.seats.map(q => PEGS[q.m]?.holes[q.i]);
  const hit = d.seats.map((q, k) => k).filter(k => d.seats[k].on && at[k]);
  // 별이 많아도 꽂히는 시간은 2초를 넘지 않는다
  const each = Math.min(0.085, 2 / hit.length), step = Math.min(0.12, 0.6 / run.length);
  const rateAt = 0.7 + hit.length * each + 0.3, bestAt = rateAt + 1, runAt = bestAt + 1.25;
  const stars = hit.map((k, i) => {
    const [x, y] = at[k], r = run.indexOf(k);
    const hop = d.seats[k].m === best.m ? bestAt + (i % 6) * 0.06 : r >= 0 ? runAt + r * step : null;
    return { x, y, motion: `month-plug .32s ${sec(0.7 + i * each)}s ease-out both` + (hop === null ? '' : `, month-hop .5s ${sec(hop)}s ease-in-out`) };
  });
  // 연속으로 만난 자리를 묶는 노란 테. 바로 옆이면 하나로 잇는다. 1번이면 이을 것이 없다
  const groups = [];
  run.forEach((k, i) => {
    if (!at[k] || run.length < 2) return;
    const g = groups.at(-1);
    if (g && g.last === k - 1 && at[k - 1][1] === at[k][1] && d.seats[k - 1].m === d.seats[k].m) g.last = k;
    else groups.push({ first: k, last: k, i });
  });
  const months = {};
  d.seats.forEach(q => {
    const m = (months[q.m] ||= [0, 0]);
    m[0]++;
    m[1] += q.on ? 1 : 0;
  });
  return {
    rate: d.rate,
    best,
    summary: Object.entries(months).map(([m, [all, on]]) => `${m}월 ${all}번 중 ${on}번`).join(', '),
    rateAt: sec(rateAt),
    bestAt: sec(bestAt),
    stars,
    capsules: groups.map(g => ({ x: at[g.first][0] - 14, y: at[g.first][1] - 14, w: at[g.last][0] - at[g.first][0] + 28, at: sec(runAt + g.i * step) })),
    results: [
      box('제일 많이 만난 달', best.m + '월', best.n + '번', '20px', bestAt + 0.35),
      box('연속으로 만난 횟수', String(run.length), '번', '202px', runAt + 0.35),
    ],
    end: runAt + 0.8,
  };
}

export default class Month extends Card {
  static pics() {
    return ['board', 'peg'].map(img);
  }
  constructor(props) {
    super(props);
    this.plan = layout(props.d);
    this.state = { done: !!props.still };
  }
  componentDidMount() {
    if (!this.props.still) this.t = setTimeout(() => this.setState({ done: true }), this.plan.end * 1000);
  }
  componentWillUnmount() {
    clearTimeout(this.t);
  }
  ready() {
    return this.state.done;
  }
  cardVals() {
    return this.plan;
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, rate, best, summary, rateAt, bestAt, stars, capsules, results, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,.4), transparent 60%), linear-gradient(transparent 60%, rgba(170,50,0,.3)), repeating-linear-gradient(90deg, #ff9430 0 39px, #ff8a1f 39px 78px)', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', ...TITLE, fontSize: '30px', lineHeight: 1.16 }}>나의 출석판</h1>
          <div role="img" aria-label={`출석률 ${rate}%, 팬싸, 해외, 비공개 스케줄 제외, ${summary}`} style={{ position: 'absolute', left: '0px', top: '98px', width: '390px', height: '532px', animation: 'month-enterMonth .6s ease-out' }}>
            <img src={img('board')} alt="" style={{ position: 'absolute', inset: '0', width: '390px', height: '532px', filter: 'drop-shadow(0 12px 10px rgba(120,40,0,.45))' }} />
            <div aria-hidden="true" style={{ position: 'absolute', left: '144.1px', top: '443px', width: '224px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '9px', whiteSpace: 'nowrap', color: '#ff2f7d', textShadow: '0 1px 0 #ffffff, 0 -1px 0 rgba(120,30,40,.45)', animation: `month-pop .4s ${rateAt}s ease-out both` }}><span style={{ ...TITLE, fontSize: '23px', lineHeight: '50px' }}>출석률</span><span style={{ ...NUM, fontSize: '42px', lineHeight: '50px' }}>{rate}%</span></div>
            <div aria-hidden="true" style={{ position: 'absolute', left: '144.1px', top: '489px', width: '224px', textAlign: 'center', whiteSpace: 'nowrap', color: '#7a2436', fontSize: '13px', lineHeight: '18px', fontWeight: 700, animation: `month-pop .4s ${rateAt}s ease-out both` }}>팬싸, 해외, 비공개 스케줄 제외</div>
            {Object.entries(PEGS).map(([m, { label }]) => (
              <div key={m} style={{ position: 'absolute', left: label[0], top: label[1], ...NUM, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>
                {+m === best.m && <span style={{ position: 'absolute', left: '-5px', top: '0', padding: '0 9px', height: '26px', background: '#17131a', color: '#ffe14a', whiteSpace: 'nowrap', animation: `month-pop .35s ${bestAt}s ease-out both` }}>{m}월</span>}
                {m}월
              </div>
            ))}
            {capsules.map(c => (
              <div key={c.x + ',' + c.y} aria-hidden="true" style={{ position: 'absolute', left: c.x, top: c.y, width: c.w, height: '28px', boxSizing: 'border-box', border: '3px solid #17131a', borderRadius: '14px', background: '#ffd21f', animation: `month-pop .35s ${c.at}s ease-out both` }} />
            ))}
            {stars.map(q => (
              <img key={q.x + ',' + q.y} src={img('peg')} alt="" style={{ position: 'absolute', left: q.x - 12.5, top: q.y - 12.5, width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: q.motion }} />
            ))}
          </div>
          {results.map(r => (
            <div key={r.label} style={{ position: 'absolute', left: r.left, top: '660px', width: '168px', animation: `month-pop .35s ${r.at}s ease-out both` }}>
              <div style={{ display: 'inline-block', padding: '3px 9px', background: '#17131a', color: '#ffffff', fontSize: '15px', lineHeight: '20px', fontWeight: 900 }}>{r.label}</div>
              <div style={{ background: '#ffffff', border: '3px solid #17131a', height: '86px', display: 'flex', alignItems: 'baseline', justifyContent: 'center', ...NUM, fontSize: r.long ? '46px' : '54px', lineHeight: '82px', gap: '3px' }}>{r.value}<span style={{ fontSize: r.long ? '24px' : '27px' }}>{r.unit}</span></div>
            </div>
          ))}
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-ui data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-ui data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-ui aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-42px', top: '18px', width: '60px', height: '60px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
