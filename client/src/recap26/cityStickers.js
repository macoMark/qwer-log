// 도시 스티커 32개와 붙이는 자리. 도시마다 글꼴, 모양, 그림이 다르다
// 글꼴: [이름, 크기 배율, 굵기를 더하는 테두리, font-weight]
const FT={BG:['Bagel Fat One',1,0],JN:['QL Jalnan',.88,0],PS:['QL Partial',.86,0],GS:['Gasoek One',.98,0],BH:['Black Han Sans',1.06,0],DH:['Do Hyeon',1.12,.6],JU:['Jua',1.08,.5],GG:['Gugi',1,1],YS:['Yeon Sung',1.2,1],HM:['Hahmlet',.98,.6,900],SD:['Single Day',1.14,1.3]};
const FM={BH:'서울 오사카 포항 라스베이거스 과천',JU:'창원 방콕 경산 안성 하노이 쿠알라 룸푸르',JN:'부산 싱가포르 마카오 요코하마',DH:'도쿄 타이베이 원주 타오위안',GG:'인천 홍콩',HM:'진주 세종 ㄱ ㅏ ㅎ',BG:'고양 제주 가오슝',PS:'영암',YS:'전주 수원 후쿠 오카',GS:'대전',SD:'여수'};
const FK={};for(const[k,v]of Object.entries(FM))for(const t of v.split(' '))FK[t]=k;
const T=(t,x,y,s,c='#ffffff',o='')=>{const k=FK[t];if(!k)throw 'font '+t;const[n,z,b,w]=FT[k];return `<text x="${x}" y="${y}" text-anchor="middle" font-family="'${n}', 'Noto Sans KR', sans-serif"${w?` font-weight="${w}"`:''} font-size="${+(s*z).toFixed(1)}" fill="${c}"${o||(b?` stroke="${c}" stroke-width="${b}" stroke-linejoin="round"`:'')}>${t}</text>`};
const K='#17131a',O=` stroke="${K}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`,W='#ffffff';
const P=(d,c,x='')=>`<path d="${d}" fill="${c}"${x}></path>`,L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"></path>`,C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"></circle>`,E=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"></ellipse>`;
const R=(w,h,r=8)=>`M${r+3} 3h${w-2*r-6}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r-6}a${r} ${r} 0 0 1-${r} ${r}H${r+3}a${r} ${r} 0 0 1-${r}-${r}V${r+3}a${r} ${r} 0 0 1 ${r}-${r}z`;
const OV=(w,h)=>`M3 ${h/2}a${w/2-3} ${h/2-3} 0 1 1 ${w-6} 0a${w/2-3} ${h/2-3} 0 1 1-${w-6} 0z`;
const HX=(w,h)=>`M${w/2} 3L${w-3} ${h*.27}V${h*.73}L${w/2} ${h-3} 3 ${h*.73}V${h*.27}z`,AR=(w,h)=>`M5 ${h-4}V${h*.46}a${w/2-5} ${h*.42} 0 0 1 ${w-10} 0V${h-4}z`,DI=(w,h)=>`M${w*.16} 4h${w*.68}L${w-3} ${h/2} ${w*.84} ${h-4}H${w*.16}L3 ${h/2}z`;
const CITY=[
 ['서울',100,100,OV(100,100),'#e2323a',P('M50 11v20M44 31h12l3 9H41z M47 40h6v14h-6z',W,` stroke="${W}" stroke-width="3" stroke-linejoin="round"`)+T('서울',50,84,31)],
 ['창원',92,92,'M46 4c9 0 15 7 14 16 8-4 17 0 20 8 2 9-3 16-11 18 6 6 6 15-1 21-7 5-17 3-21-5-4 8-14 10-21 5-7-6-7-15-1-21-8-2-13-9-11-18 3-8 12-12 20-8-1-9 5-16 12-16z','#ff7fb4',T('창원',46,55,30,W,O)],
 ['부산',108,76,R(108,76),'#1b78d0',P('M3 54q8-10 17 0t17 0 17 0 17 0 17 0 17-2v13a8 8 0 0 1-8 8H11a8 8 0 0 1-8-8z','#7fd3ff')+T('부산',54,46,35)],
 ['전주',94,92,AR(94,92),W,P('M20 46h54a27 23 0 0 1-54 0z','#e2323a')+E(47,46,27,8,'#ffd21f')+C(47,45,5,'#ff8a1f')+L('M29 45q6-5 10 0M55 45q5-5 10 0','#4fa52a',4)+T('전주',47,33,24,K)],
 ['도쿄',100,100,OV(100,100),'#2a2f8f',P('M50 9l4 21 12 32h-8l-5-13h-6l-5 13h-8l12-32z','#ff9ec8')+T('도쿄',50,86,31,W,O)],
 ['인천',88,92,HX(88,92),'#17a398',P('M22 45h44l-7 12H29z M40 25h8v18h-8z M50 29l12 13H50z',W)+T('인천',44,79,23)],
 ['진주',104,104,OV(104,104),'#ffb3cf',P('M31 95Q28 74 37 66h30q9 8 6 29-10 5-21 5t-21-5z','#aecbff',` stroke="${K}" stroke-width="2.6" stroke-linejoin="round"`)+P('M68 67q7 9 4 28l-7 3q4-16-2-31z','#85b1ff')+E(51,86,13,16,W)+E(21.5,37,4.5,6.5,'#aecbff')+E(82.5,37,4.5,6.5,'#85b1ff')+`<ellipse cx="21.5" cy="37" rx="4.5" ry="6.5" fill="none" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"></ellipse><ellipse cx="82.5" cy="37" rx="4.5" ry="6.5" fill="none" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"></ellipse>`+P('M52 11C72 11 83 23 83 40S71 66 52 66 21 57 21 40 32 11 52 11z',W)+P('M52 11C72 11 83 23 83 40l-.5 3Q74 47.5 65 45.5 52 42.5 39 45.5 30 47.5 21.5 43L21 40C21 23 32 11 52 11z','#aecbff')+P('M64 13C77 18 83 27 83 40l-.5 3q-4 2.5-9 3Q78 28 64 13z','#85b1ff')+`<path d="M52 11C72 11 83 23 83 40S71 66 52 66 21 57 21 40 32 11 52 11z" fill="none" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"></path>`+C(35.5,42,2.3,K)+C(68.5,42,2.3,K)+E(52,46.5,7.5,3.6,K)+L('M45 53q4 2.5 7-.5 3 3 7 .5','#6d6a75',1.8)+L('M30 53l-10 1.5M31 57.5l-9 4M74 53l10 1.5M73 57.5l9 4',K,1.8)+P('M38 14q-1-4 4-6 3-5 10-5t10 5q5 2 4 6-3 4-7 2-3 3.5-7 1.5-4 2-7-1.5-4 2-7-2z',W,` stroke="${K}" stroke-width="2.6" stroke-linejoin="round"`)+L('M47 12l-1-4M52 13V8M57 12l1-4','#9dbcf2',1.6)+[[31,65.5],[41,69.5],[52,71],[63,69.5],[73,65.5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.4" fill="#ffffff" stroke="${K}" stroke-width="2"></circle>`).join('')+T('진주',52,98,23,W,O)],
 ['고양',106,84,'M14 26L18 4l18 13h34L88 4l4 22q10 12 8 28-3 26-47 26T6 54q-2-16 8-28z','#ffd21f',C(36,35,4.5,K)+C(70,35,4.5,K)+L('M47 40q6 6 12 0',K,3.5)+T('고양',53,70,27,K)],
 ['과천',108,96,R(108,96),'#6a3fc4',L('M18 52v10M36 40v22M54 28v34M72 40v22M90 52v10','#c9b3ff',3)+L('M4 62h100','#c9b3ff',3)+L('M5 55Q20 54 32 40 54 14 76 40 88 54 103 55','#ffd21f',5.5)+[[28,33,-45],[54,20,0],[80,33,45]].map(([x,y,r],i)=>`<g transform="translate(${x} ${y}) rotate(${r})">${C(-4,-7,4.6,'#ffd9b8')+C(5,-7,4.6,'#ffd9b8')+P('M-9 -8.5a5 4.6 0 0 1 10 0zM0 -8.5a5 4.6 0 0 1 10 0z',['#5b2d12','#17131a','#5b2d12'][i])+P('M-11 -4h22v5a4 4 0 0 1-4 4h-14a4 4 0 0 1-4-4z',['#ff4f6d','#ff8a1f','#ff4f6d'][i],` stroke="${K}" stroke-width="2" stroke-linejoin="round"`)}</g>`).join('')+T('과천',54,88,28)],
 ['타이베이',94,104,AR(94,104),'#0e8f6e',P('M47 8v10M40 18h14l3 10H37z M36 28h22l3 10H33z M33 38h28l4 11H29z','#ffe14a',` stroke="#0e8f6e" stroke-width="2"`)+L('M47 8v10','#ffe14a',3)+T('타이베이',47,78,19)],
 ['수원',104,78,R(104,78),'#2f9e44',P('M16 32Q30 26 34 12h36q4 14 18 20l-4 6H20z',K)+P('M28 38h48v10H28z','#ffd9a0')+P('M44 48v-3a8 8 0 0 1 16 0v3z',K)+T('수원',52,71,25)],
 ['오사카',100,88,OV(100,88),'#d6336c',L('M14 34h74','#ffe0a3',4)+[29,50,71].map(x=>C(x,32,13,'#b5651d')+L(`M${x-7} 27q4 5 7 0t7 0`,W,3)+C(x-2,37,1.8,'#4fa52a')+C(x+5,35,1.8,'#4fa52a')).join('')+T('오사카',50,70,26)],
 ['대전',104,92,R(104,92,14),'#2f7bd6',P('M12 44Q10 14 48 9q14-1 25 5a11 11 0 0 0 4 15 11 11 0 0 0 14 9q3 6 0 12-6 10-40 10T12 44z','#d98a35',` stroke="${K}" stroke-width="2.5" stroke-linejoin="round"`)+P('M73 14a11 11 0 0 0 4 15 11 11 0 0 0 14 9q2 4 1 8-7 2-15-3-9-6-11-15-1-8 1-15z','#7a2430')+P('M18 36q-4-7 3-10 0-8 9-8 4-7 12-3 8-6 14 1 7 1 5 9 5 5 0 10 0 7-8 6-5 6-12 1-7 5-12-1-9 2-11-5z','#f7c66a')+[[27,27],[37,21],[48,22],[33,35],[45,34],[55,29]].map(([x,y],i)=>E(x,y,4.6,3.4,i%2?'#ffe2a0':'#e6a548')).join('')+L('M22 49q12 6 28 6','#f0ae5b',3)+T('대전',52,84,25,W,O)],
 ['후쿠오카',86,104,'M26 3h34v7h-3q24 12 24 38T57 88h3v12H26V88h3Q5 74 5 48t24-38h-3z','#e8402c',P('M26 3h34v7H26z M26 88h34v12H26z',K)+L('M14 28h58M14 68h58','#ffb3a3',2.5)+T('후쿠',43,46,19)+T('오카',43,67,19)],
 ['원주',92,88,HX(92,88),'#3b7dd8',P('M10 60L34 22l13 18 10-12 25 32z','#1c4f9c')+P('M34 22l8 12-8 5-7-5z M57 28l6 8-6 4-5-5z',W)+T('원주',46,76,24,W,O)],
 ['방콕',90,102,AR(90,102),'#5f3dc4',P('M45 8l4 20q2 12 12 18v8H29v-8q10-6 12-18z','#ffd21f')+P('M24 54h42v7H24z','#ffb01f')+T('방콕',45,87,29)],
 ['세종',88,80,R(88,80,6),'#ffe9c4',T('ㄱ',22,34,25,'#e2323a')+T('ㅏ',44,34,25,'#1b78d0')+T('ㅎ',66,34,25,'#2f9e44')+T('세종',44,68,30,K)],
 ['홍콩',106,78,R(106,78),'#1a1446',P('M10 46V28h12v18z M25 46V16h11v30z M39 46V24h14v22z M57 46V10l7-5 7 5v36z M75 46V22h10v24z M88 46V32h9v14z','#ff5fa2')+P('M28 21h5v4h-5z M43 29h6v4h-6z M61 16h6v4h-6z M61 25h6v4h-6z M78 27h4v4h-4z','#ffe14a')+T('홍콩',53,71,27)],
 ['제주',92,92,OV(92,92),'#ff9f1a',P('M46 16q4-13 20-11-2 13-20 11z','#2f9e44')+L('M46 17v7','#7a4a12',4)+C(24,42,2,'#e07f00')+C(68,38,2,'#e07f00')+C(34,74,2,'#e07f00')+C(62,76,2,'#e07f00')+T('제주',46,61,33,W,O)],
 ['싱가포르',108,82,R(108,82),'#0b9fc4',P('M20 24h12v25H20z M46 24h12v25H46z M72 24h12v25H72z',W)+P('M10 16q44 6 88-4-3 12-14 13H24q-12-1-14-9z','#ffd21f')+T('싱가포르',54,71,23)],
 ['경산',86,90,'M43 5q36 0 36 40T43 85 7 45 43 5z','#a61e2b',P('M43 14q3-11 14-10-1 11-14 10z','#4fa52a')+L('M22 26q-6 14-2 30','#e0656f',4)+T('경산',43,59,29)],
 ['쿠알라룸푸르',98,104,AR(98,104),'#14213d',P('M31 8l4 10v30H27V18z M67 8l4 10v30h-8V18z','#cfe3ff')+P('M35 27h28v5H35z','#cfe3ff')+T('쿠알라',49,69,19)+T('룸푸르',49,90,19)],
 ['여수',106,76,R(106,76),'#12235e',P('M84 9a13 13 0 1 0 11 20 11 11 0 0 1-11-20z','#ffe14a')+C(20,17,2,W)+C(42,12,1.6,W)+C(60,22,1.8,W)+L('M10 60q8-8 17 0t17 0 17 0 17 0 17 0','#4f8dff',5)+T('여수',46,50,31)],
 ['하노이',100,82,'M50 5Q58 9 95 60q3 7-6 9-39 12-78 0-9-2-6-9Q42 9 50 5z','#f2cf7a',L('M34 30q16 6 32 0M22 46q28 9 56 0','#c99a35',2.5)+T('하노이',50,64,25,'#6b3f00')],
 ['포항',88,96,AR(88,96),'#1098ad',P('M36 22h16l5 36H31z',W)+P('M34.5 34h19l1.5 11h-22z','#e2323a')+P('M35 12h18v10H35z','#ffe14a')+P('M33 12l11-8 11 8z',K)+T('포항',44,85,29)],
 ['라스베이거스',116,78,DI(116,78),'#ffd21f',P('M34 10h20v20H34z','#e2323a',' transform="rotate(-10 44 20)"')+P('M62 10h20v20H62z',W,` stroke="${K}" stroke-width="2.5" transform="rotate(9 72 20)"`)+C(40,16,2.4,W)+C(48,24,2.4,W)+C(72,20,2.6,K)+T('라스베이거스',58,56,19,K)],
 ['안성',88,92,'M44 5q38 0 38 38T44 87 6 43 44 5z','#eaf7d6',P('M44 14q2-10 15-9-1 10-15 9z','#2f9e44')+[[28,22],[44,22],[60,22],[36,34],[52,34],[44,46]].map(([x,y])=>C(x,y,8.5,'#7a3fb8')+C(x-2.5,y-2.5,2,'#d9b8ff')).join('')+T('안성',44,76,27,K)],
 ['마카오',100,100,OV(100,100),'#0f8a5f',[0,60,120,180,240,300].map(a=>`<path d="M42 4.2h16v11H42z" fill="#ffd84d" transform="rotate(${a+30} 50 50)"></path>`).join('')+`<circle cx="50" cy="50" r="32" fill="#fffaf0" stroke="#17131a" stroke-width="2.5"></circle><circle cx="50" cy="50" r="28" fill="none" stroke="#0f8a5f" stroke-width="1.8" stroke-dasharray="4 3"></circle>`+P('M50 22q7.5 6.5 7.5 10a3.8 3.8 0 0 1-6.3 2.8l1.5 4h-5.4l1.5-4A3.8 3.8 0 0 1 42.5 32q0-3.5 7.5-10z',K)+P('M50 65l5 5.5-5 5.5-5-5.5z','#e2323a')+T('마카오',50,59,19,K)],
 ['영암',104,78,R(104,78),W,[0,1,2].map(r=>Array.from({length:10},(_,c)=>(r+c)%2?'':P(`M${7+c*9} ${7+r*9}h9v9h-9z`,K)).join('')).join('')+T('영암',52,68,33,'#e2323a')],
 ['요코하마',106,82,R(106,82),'#1864ab',L('M53 13v32M44 20h18M36 33q2 13 17 13t17-13',W,5)+C(53,10,4,W)+T('요코하마',53,71,24)],
 ['타오위안',110,76,R(110,76),'#8ce0ff',P('M20 34l14-4L20 12h9l24 14 26-6q10-1 9 5-2 5-10 7l-44 11q-8 1-14-9z',W,` stroke="${K}" stroke-width="3" stroke-linejoin="round"`)+T('타오위안',55,67,23,K)],
 ['가오슝',86,106,'M43 27Q77 27 77 64t-34 38T9 64t34-37z','#ffb01f',P('M43 30Q22 22 22 8q11 2 15 10 0-10 6-15 6 5 6 15 4-8 15-10 0 14-21 22z','#2f9e44')+L('M16 50l22-20M14 70l44-38M22 88l50-44M40 99l36-32M70 50L48 30M72 70L28 32M64 88L14 44M46 99L10 67','#e08a00',2.5)+T('가오슝',43,74,24,W,O)]];

// 비스듬히 비치는 비닐 광택. 저장할 때 스티커를 하나씩 그림으로 바꿀 수 있게 스티커마다 넣는다
const gloss = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".42"></stop><stop offset=".38" stop-color="#ffffff" stop-opacity=".04"></stop><stop offset=".5" stop-color="#ffffff" stop-opacity=".2"></stop><stop offset=".6" stop-color="#ffffff" stop-opacity="0"></stop><stop offset="1" stop-color="#000000" stop-opacity=".1"></stop></linearGradient></defs>`;

// 도시 수에 맞춰 줄을 나눈다. 스티커는 모두 같은 크기이고, 첫 줄과 끝 줄은 가죽 모서리를 피해 적게 넣는다
const layout=(n,aw,ah)=>{let best;for(let r=1;r<=n&&r<=8;r++){const b=Math.floor(n/r),x=n-b*r,rows=Array(r).fill(b),mid=[...rows.keys()].sort((p,q)=>Math.abs(p-(r-1)/2)-Math.abs(q-(r-1)/2)||p-q);for(let i=0;i<x;i++)rows[mid[i]]++;const m=Math.max(...rows),s=Math.min(1.7,aw/m/98,ah/r/88);if(!best||s>best.s)best={s,rows,m}}
 const {rows,s}=best,out=[],ch=ah/rows.length;let k=0;rows.forEach((c,ri)=>{const cw=Math.min(aw/c,s*98*1.32);for(let i=0;i<c;i++,k++){const j=q=>{const v=Math.sin((k+1)*q)*43758.5453;return v-Math.floor(v)-.5};out.push({x:aw/2+(i-(c-1)/2)*cw+j(12.9)*cw*.08,y:ch*(ri+.5)+(c>1?(i%2?1:-1)*ch*.05:0)+j(78.2)*ch*.06,r:(k%2?1:-1)*(3+Math.abs(j(37.7))*10),s,ch,row:ri})}});return out};

// 캐리어의 (ax, ay)부터 aw x ah 안에 도시마다 하나씩. { name, i, x, y, w, h, r, box, svg }. i는 붙는 순서
// 이름이 대부분 스티커 아래쪽에 있어서, 아랫줄을 먼저 그려 윗줄이 그 위에 오게 한다
export function stickers(names, ax, ay, aw, ah) {
  const list = names.map(n => CITY.findIndex(c => c[0] === n)).filter(i => i >= 0), f = v => +v.toFixed(1), seats = layout(list.length, aw, ah);
  const size = (i, k) => {
    const [, w, h] = CITY[list[i]], p = seats[i], z = Math.min(p.s * 1.05 * k, p.ch * 1.03 / h);
    return [w * z, h * z];
  };
  const rows = [];
  seats.forEach((p, i) => (rows[p.row] ||= []).push(i));
  // 라스베이거스처럼 넓은 스티커가 옆 이름을 가리면 그 줄은 폭에 맞춰 다시 나누고, 그래도 좁으면 모두 조금씩 줄인다
  const total = (row, k) => row.reduce((t, i) => t + size(i, k)[0], 0);
  const tight = rows.filter(row => row.some((i, n) => n && (size(i, 1)[0] + size(row[n - 1], 1)[0]) / 2 - (seats[i].x - seats[row[n - 1]].x) > Math.min(size(i, 1)[0], size(row[n - 1], 1)[0]) * (row.some(q => CITY[list[q]][1] > 108) ? 0.04 : 0.14)));
  let k = 1;
  while (tight.some(row => total(row, k) * (1 - 0.06 * (row.length - 1) / row.length) > aw)) k -= 0.01;
  tight.forEach(row => {
    const gap = (aw - total(row, k)) / (row.length + 1);
    let x = Math.max(0, gap);
    const g = gap < 0 ? (aw - total(row, k)) / (row.length - 1) : gap;
    row.forEach(i => {
      const w = size(i, k)[0];
      seats[i].x = x + w / 2;
      x += w + g;
    });
  });
  return list.map((c, i) => {
    const [name, w, h, shape, color, art] = CITY[c], p = seats[i], [sw, sh] = size(i, k), W1 = f(sw), H1 = f(sh), id = 'r26gl' + c;
    const x = Math.max(W1 / 2, Math.min(aw - W1 / 2, p.x)), y = Math.max(H1 / 2, Math.min(ah - H1 / 2, p.y));
    return {
      name, i, row: p.row, x: f(ax + x - W1 / 2), y: f(ay + y - H1 / 2), w: W1, h: H1, r: f(p.r), box: `0 0 ${w} ${h}`,
      svg: `${gloss(id)}<path d="${shape}" fill="${color}" stroke="#ffffff" stroke-width="8" stroke-linejoin="round" paint-order="stroke"></path>${art}<path d="${shape}" fill="url(#${id})"></path>`,
    };
  }).sort((a, b) => b.row - a.row || a.i - b.i);
}
