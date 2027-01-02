import { img } from './img';

const CSS = `
@keyframes r26-wait { from { opacity: 0 } }
@keyframes r26-sway { from { transform: rotate(-7deg) } to { transform: rotate(7deg) } }
@media (prefers-reduced-motion: reduce) { .r26-sway { animation: none !important } }
`;

// 리캡을 시작하기 전에 받는 동안 보이는 화면. 금방 받으면 막대가 나오기 전에 시작한다
export default function Loading({ part, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 101, background: '#000' }}>
      <style>{CSS}</style>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, animation: 'r26-wait .25s .35s both' }}>
        <img className="r26-sway" src={img('guitar')} alt="" style={{ height: 92, width: 'auto', animation: 'r26-sway .7s ease-in-out infinite alternate' }} />
        <div role="progressbar" aria-label="리캡 불러오는 중" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(part * 100)} style={{ width: 168, height: 6, borderRadius: 3, overflow: 'hidden', background: 'rgba(255,255,255,0.22)' }}>
          <div style={{ width: part * 100 + '%', height: '100%', borderRadius: 3, background: '#ff8fb8', transition: 'width .3s ease-out' }} />
        </div>
      </div>
      <button type="button" aria-label="닫기" onClick={onClose} style={{ position: 'absolute', right: 6, top: 'calc(6px + env(safe-area-inset-top, 0px))', width: 52, height: 52, padding: 0, border: 0, background: 'transparent', color: '#ffffff', cursor: 'pointer' }}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l12 12M17 5L5 17" /></svg>
      </button>
    </div>
  );
}
