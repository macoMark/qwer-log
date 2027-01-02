import { img } from './img';

const CSS = `
@keyframes r26-wait { from { opacity: 0 } }
@keyframes r26-sway { from { transform: rotate(-7deg) } to { transform: rotate(7deg) } }
@media (prefers-reduced-motion: reduce) { .r26-sway { animation: none !important } }
`;

// 리캡을 시작하기 전에 받는 동안 보이는 화면. 금방 받으면 나오기 전에 시작한다
export default function Loading({ onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 101, background: '#000' }}>
      <style>{CSS}</style>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, animation: 'r26-wait .25s .35s both' }}>
        <img className="r26-sway" src={img('guitar')} alt="" style={{ height: 92, width: 'auto', animation: 'r26-sway .7s ease-in-out infinite alternate' }} />
        <span role="status" style={{ color: '#ffffff', fontSize: 17, fontWeight: 700, letterSpacing: '0.02em' }}>Loading...</span>
      </div>
      <button type="button" aria-label="닫기" onClick={onClose} style={{ position: 'absolute', right: 6, top: 'calc(6px + env(safe-area-inset-top, 0px))', width: 52, height: 52, padding: 0, border: 0, background: 'transparent', color: '#ffffff', cursor: 'pointer' }}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l12 12M17 5L5 17" /></svg>
      </button>
    </div>
  );
}
