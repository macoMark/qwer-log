// 2026 리캡을 열기 전에 미리 받는다. 여러 번 불러도 한 번만 받고, 실패하면 리캡을 열 때 다시 받는다
export const prefetchRecap = () => {
  import('./Recap26').catch(() => {});
  import('./deck').then(m => m.warm(), () => {});
};
