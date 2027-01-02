// 리캡 카드의 순서와, 시작하기 전에 받아 둘 그림과 글꼴
import Warp from './cards/Warp';
import Song from './cards/Song';
import Count from './cards/Count';
import Month from './cards/Month';
import Type from './cards/Type';
import City from './cards/City';
import Distance from './cards/Distance';
import Fan from './cards/Fan';
import Gacha from './cards/Gacha';
import Keys from './cards/Keys';
import End from './cards/End';
import Thanks from './cards/Thanks';
import Save from './cards/Save';
import { stickerFonts } from './cityStickers';
import './recap26.css';

// stay: 머무는 시간(초). 본편 카드는 상호작용과 움직임이 모두 끝난 뒤 3초, 도시와 팬 유형은 5초, 받은 키링은 한 쪽에 걸린 개수에 따라 3초에서 6초(Keys의 dwell). 노래 고르기는 저절로 넘기지 않는다(0).
// 이미지 저장은 아무것도 고르지 않으면 시간이 다 됐을 때, 저장하면 3초 뒤에 리캡을 닫는다. body: 움직임이 끝나기를 기다리는 본편 카드
const CARDS = [
  { id: 'warp', C: Warp, stay: 7 },
  { id: 'song', C: Song, stay: 0 },
  { id: 'count', C: Count, stay: 3, body: true },
  { id: 'month', C: Month, stay: 3, body: true },
  { id: 'type', C: Type, stay: 3, body: true },
  { id: 'city', C: City, stay: 5, body: true, when: d => d.cities.length > 0 },
  { id: 'distance', C: Distance, stay: 3, body: true, when: d => d.hasDistance },
  { id: 'fan', C: Fan, stay: 5, body: true },
  { id: 'gacha', C: Gacha, stay: 3, body: true },
  { id: 'keys', C: Keys, stay: 3, body: true },
  { id: 'end', C: End, stay: 3, body: true },
  { id: 'thanks', C: Thanks, stay: 3.95 },
  { id: 'save', C: Save, stay: 10 },
];

export const cardsOf = d => CARDS.filter(c => !c.when || c.when(d));
export const picsOf = (c, d) => c.C.pics?.(d) || [];

// 그림 한 묶음 받기. 하나가 실패하거나 멈춰도 넘어간다
const cache = new Map();
export const fetchPic = src => {
  if (!cache.has(src)) {
    cache.set(src, new Promise(done => {
      const im = new Image();
      im.onload = () => (im.decode ? im.decode().then(done, done) : done());
      im.onerror = () => { cache.delete(src); done(); };
      im.src = src;
      setTimeout(done, 8000);
    }));
  }
  return cache.get(src);
};

const FONTS = 'https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Black+Han+Sans&family=Do+Hyeon&family=Gasoek+One&family=Gugi&family=Hahmlet:wght@900&family=Jua&family=Noto+Sans+KR:wght@400;500;700;900&family=Single+Day&family=Yeon+Sung&display=swap';

const face = (name, text) => document.fonts?.load(name, text).catch(() => {});

// 리캡에서만 쓰는 글꼴. 오래 걸리면 기다리지 않는다
let fonts = null;
export const loadFonts = () => {
  fonts ??= new Promise(done => {
    document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: FONTS, onload: done, onerror: done }));
    setTimeout(done, 3000);
  }).then(() => Promise.all(['400 40px "Bagel Fat One"', '400 30px "QL Jalnan"', '900 20px "Noto Sans KR"', '400 30px "Gasoek One"', '400 20px "Do Hyeon"', '400 30px "QL Partial"'].map(f => face(f, '가나다 QWER 2026'))));
  return fonts;
};

// 다녀온 도시의 스티커 글꼴
export const loadStickerFonts = d => loadFonts().then(() => stickerFonts(d.cities).forEach(([f, text]) => face(f, text)));

// 사는 곳을 고르는 동안 미리 받는다. 앞 카드 세 장은 누구에게나 같은 그림을 쓴다
export const warm = () => {
  loadFonts();
  for (const c of CARDS.slice(0, 3)) picsOf(c).forEach(fetchPic);
};
