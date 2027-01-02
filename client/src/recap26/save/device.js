// 어떤 방법으로 저장할 수 있는 브라우저인지
const ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
// 카카오톡, 인스타그램처럼 앱 안에서 열린 화면은 내려받기와 공유가 막혀 있는 곳이 많다
const inApp = /KAKAOTALK|Instagram|FBA[NV]|FB_IAB|Barcelona|NAVER\(inapp|DaumApps|\bLine\/|Twitter|everytime|; wv\)/i.test(ua) || (/iPhone|iPad|iPod/.test(ua) && !/Safari\//.test(ua) && !navigator.standalone);

// 삼성 브라우저는 자동 다운로드를 막아 두면 화면을 연 뒤 첫 파일만 받고 나머지를 말없이 버린다. 누를 때마다 한 장씩 받아도 마찬가지다
const samsung = /SamsungBrowser/i.test(ua);
let used = false;

// 'download' 바로 내려받기, 'share' 공유 창, 'hold' 크게 띄워 길게 누르기
export function saveWay(files) {
  if (inApp || (samsung && (used || files.length > 1))) return 'hold';
  if (!ios) return 'download';
  return navigator.canShare?.({ files }) ? 'share' : 'hold';
}

export async function download(list) {
  used = true;
  for (const [i, s] of list.entries()) {
    // 한꺼번에 누르면 브라우저가 뒤의 것을 버린다
    if (i) await new Promise(r => setTimeout(r, 350));
    const a = document.createElement('a');
    a.href = s.url;
    a.download = s.file.name;
    document.body.append(a);
    a.click();
    a.remove();
  }
}

// 앱 안 브라우저는 blob 주소를 저장하지 못하는 곳이 있어서 내용을 그대로 담은 주소로 바꾼다
export const inline = file => new Promise((ok, no) => {
  const f = new FileReader();
  f.onload = () => ok(f.result);
  f.onerror = () => no(f.error);
  f.readAsDataURL(file);
});
