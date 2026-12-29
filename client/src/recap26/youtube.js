// 유튜브 IFrame Player API. 한 번만 받고, 못 받으면 다음에 다시 시도한다
let api = null;

export function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  api ||= new Promise((done, fail) => {
    const before = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      before?.();
      clearTimeout(late);
      done(window.YT);
    };
    // 일부만 받고 멈추면 끝나지 않으므로 시간을 정해 두고 다시 받을 수 있게 한다
    const late = setTimeout(() => s.onerror(), 10000);
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    s.onerror = () => {
      clearTimeout(late);
      api = null;
      s.remove();
      // 받다 만 것을 지워야 다음에 처음부터 다시 받는다
      if (!window.YT?.Player) window.YT = undefined;
      document.getElementById('www-widgetapi-script')?.remove();
      fail(new Error('YouTube API'));
    };
    document.head.append(s);
  });
  return api;
}
