document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.product-media-gallery').forEach((gallery) => {
    const slides = gallery.querySelectorAll('.media-slide');
    let index = 0;
    if (!slides.length) return;
    setInterval(() => {
      slides.forEach((slide, idx) => {
        slide.style.opacity = idx === index ? '1' : '0';
        slide.style.transform = idx === index ? 'translateY(0)' : 'translateY(10px)';
      });
      index = (index + 1) % slides.length;
    }, 4500);
  });
});
