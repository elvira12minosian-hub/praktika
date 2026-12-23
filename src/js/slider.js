const slider = document.querySelector('[data-slider]');
const prev = document.querySelector('[data-slider-prev]');
const next = document.querySelector('[data-slider-next]');

if (slider && prev && next) {
  const step = 310; // 280 карточка + 30 gap

  next.addEventListener('click', () => {
    slider.scrollLeft += step;
  });

  prev.addEventListener('click', () => {
    slider.scrollLeft -= step;
  });
}