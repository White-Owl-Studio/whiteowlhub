// Videos marked data-play-in-view load and play only while on screen,
// so a page full of clips doesn't download and decode all of them at once.
const observer = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    const video = target as HTMLVideoElement;
    if (isIntersecting) video.play().catch(() => {});
    else video.pause();
  }
}, { rootMargin: '200px 0px' });

document.querySelectorAll<HTMLVideoElement>('video[data-play-in-view]').forEach(video => observer.observe(video));
