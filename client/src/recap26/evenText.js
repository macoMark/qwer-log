// 앱 안 브라우저는 휴대폰의 글자 크기 설정만큼 글자만 키우기도 한다. 카드가 어긋나지 않게 그만큼 되돌린다
export function evenText(box) {
  const probe = Object.assign(document.createElement('span'), { textContent: '가나다라' });
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:400 100px sans-serif';
  box.append(probe);
  const q = document.createElement('canvas').getContext('2d');
  q.font = '400 100px sans-serif';
  const k = probe.getBoundingClientRect().width / q.measureText('가나다라').width;
  probe.remove();
  if (Math.abs(k - 1) > 0.03) box.style.setProperty('-webkit-text-size-adjust', 100 / k + '%');
}
