// 유튜브 IFrame Player API. 한 번만 받고, 못 받으면 다음에 다시 시도한다
let api = null;

export function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  api ||= new Promise((done, fail) => {
    const before = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      before?.();
      done(window.YT);
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    s.onerror = () => {
      api = null;
      s.remove();
      fail(new Error('YouTube API'));
    };
    document.head.append(s);
  });
  return api;
}
