(() => {
  document.querySelectorAll('[data-paper-link]').forEach(link => {
    link.addEventListener('click', event => {
      if (!link.getAttribute('href')) event.preventDefault();
    });
  });

  const videos = [...document.querySelectorAll('video')];
  videos.forEach(video => {
    video.muted = true;
    video.defaultMuted = true;
  });

  if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver(entries => {
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting && !document.hidden) {
          const playback = video.play();
          if (playback) playback.catch(() => {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.15 });
    videos.forEach(video => videoObserver.observe(video));

    const links = [...document.querySelectorAll('.nav-links a')];
    const sections = [...document.querySelectorAll('main section[id]')];
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-10% 0px -65% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  document.addEventListener('visibilitychange', () => {
    videos.forEach(video => {
      if (document.hidden) video.pause();
      else {
        const bounds = video.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < innerHeight) {
          const playback = video.play();
          if (playback) playback.catch(() => {});
        }
      }
    });
  });
})();
