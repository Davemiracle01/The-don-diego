// Save each photo in assets/images/<folder>/ using exactly these names (all lowercase, .jpg)
const photos = {
  food: ['nyama-choma.jpg', 'chicken-choma.jpg', 'pork-ribs.jpg', 'chips.jpg', 'kachumbari.jpg'],
  drinks: ['cocktails.jpg', 'tusker.jpg', 'white-cap.jpg', 'gilbeys-gin.jpg', 'johnnie-walker.jpg'],
  gallery: ['night.jpg', 'outside.jpg', 'crowd.jpg', 'seating.jpg', 'bar.jpg']
};
// Captions (or photo descriptions) that differ from the file name
const names = {
  'tusker.jpg': 'Tusker Cider', 'gilbeys-gin.jpg': 'Gilbey’s Gin', 'johnnie-walker.jpg': 'Johnnie Walker Black Label',
  'night.jpg': 'The lit Don Diego Lounge sign at night', 'outside.jpg': 'Outside the lounge at night',
  'crowd.jpg': 'A full house at the lounge', 'seating.jpg': 'The seating area', 'bar.jpg': 'The bar'
};

document.querySelectorAll('.grid').forEach(grid => {
  const folder = grid.dataset.folder;
  photos[folder].forEach(file => {
    const name = names[file] || file.replace(/\.\w+$/, '').replace(/-/g, ' ');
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
