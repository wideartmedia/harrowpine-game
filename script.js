// Screenshot viewer: click to enlarge, Esc closes, arrow keys and swipes change the picture.
(() => {
  const links = [...document.querySelectorAll('.gallery a')];
  const viewer = document.querySelector('.viewer');
  if (!viewer.showModal) return; // very old browsers simply open the picture
  const picture = viewer.querySelector('img');
  const label = viewer.querySelector('figcaption');
  let at = 0;

  const show = (i) => {
    at = (i + links.length) % links.length;
    const small = links[at].querySelector('img');
    picture.src = links[at].href;
    picture.alt = small.alt;
    picture.width = small.width;
    picture.height = small.height;
    label.textContent = `${links[at].textContent.trim()} (${at + 1} of ${links.length})`;
  };

  links.forEach((link, i) => link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    show(i);
    viewer.showModal();
  }));

  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.prev').addEventListener('click', () => show(at - 1));
  viewer.querySelector('.next').addEventListener('click', () => show(at + 1));
  viewer.addEventListener('click', (e) => { if (!e.target.closest('button, img')) viewer.close(); });
  viewer.addEventListener('close', () => links[at].focus());
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });

  let start = null;
  viewer.addEventListener('touchstart', (e) => { start = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    const way = e.changedTouches[0].clientX - start;
    if (Math.abs(way) > 50) show(at + (way < 0 ? 1 : -1));
  });
})();

// Trailer: the player of YouTube replaces the picture after the click, nothing is loaded from there before.
document.querySelector('.player').addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const link = e.currentTarget;
  const box = document.createElement('div');
  box.className = 'player';
  const film = document.createElement('iframe');
  film.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
  film.title = 'Harrowpine cinematic trailer';
  film.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  film.allowFullscreen = true;
  film.referrerPolicy = 'strict-origin-when-cross-origin';
  box.append(film);
  link.replaceWith(box);
  film.focus();
});
