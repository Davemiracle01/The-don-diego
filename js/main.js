// Save each photo in assets/images/<folder>/ using exactly these names (all lowercase, .jpg)
const photos = {
  food: ['nyama-choma.jpg', 'chicken-choma.jpg', 'pork-ribs.jpg', 'chips.jpg', 'kachumbari.jpg'],
  drinks: ['tusker.jpg', 'white-cap.jpg', 'gilbeys-gin.jpg', 'johnnie-walker.jpg', 'cocktails.jpg'],
  gallery: ['outside.jpg', 'bar.jpg', 'seating.jpg', 'night.jpg']
};

document.querySelectorAll('.grid').forEach(grid => {
  const folder = grid.dataset.folder;
  photos[folder].forEach(file => {
    const name = file.replace(/\.\w+$/, '').replace(/-/g, ' ');
    const fig = document.createElement('figure');
    fig.innerHTML = `<img src="assets/images/${folder}/${file}" alt="${name}" loading="lazy">` +
      (folder === 'gallery' ? '' : `<figcaption>${name}</figcaption>`);
    const img = fig.querySelector('img');
    // Missing photo: show which file is still needed
    img.onerror = () => {
      const box = document.createElement('div');
      box.textContent = file;
      box.style.cssText = 'aspect-ratio:1;display:grid;place-items:center;padding:.5rem;text-align:center;background:#ddd';
      img.replaceWith(box);
    };
    grid.appendChild(fig);
  });
});

// Background video: skipped on data saver or reduced motion (the poster still shows)
const video = document.getElementById('bg');
const saveData = navigator.connection && navigator.connection.saveData;
if (!saveData && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.src = 'assets/video/bg.mp4';
  video.play().catch(() => {});
}

// "Menu" button appears once the first screen is scrolled away
const topLink = document.querySelector('.top');
new IntersectionObserver(([e]) => { topLink.hidden = e.intersectionRatio >= .1; }, { threshold: .1 })
  .observe(document.querySelector('.hero'));
