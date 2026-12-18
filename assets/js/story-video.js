(() => {
  'use strict';
  const videos = Array.from(document.querySelectorAll('[data-story-video]'));
  const hero = document.querySelector('.hero');
  if (!videos.length || !hero) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 640px)');
  let visible = !('IntersectionObserver' in window);

  const apply = () => {
    const shouldPlay = visible && !document.hidden && !reducedMotion.matches;
    videos.forEach(video => {
      // The third column is hidden by landing.css on small screens.
      const displayed = getComputedStyle(video).display !== 'none';
      if (displayed && video.dataset.poster && !video.poster) {
        video.poster = video.dataset.poster;
      }
      if (!displayed || !shouldPlay) {
        video.pause();
        return;
      }
      // invite.html already provides its own responsive sources.
      if (video.dataset.src && !video.hasAttribute('src')) {
        video.src = video.dataset.src;
      }
      video.play().catch(() => {});
    });
  };

  compact.addEventListener('change', apply);
  reducedMotion.addEventListener('change', apply);
  document.addEventListener('visibilitychange', apply);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      apply();
    }).observe(hero);
  }
  apply();
})();
