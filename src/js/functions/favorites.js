export function favorites() {
  const cards = document.querySelectorAll('[data-favorite]');
  const heart = document.querySelector('[data-favorites-open]');
  const list = document.querySelector('[data-favorites-dropdown]');

  if (!cards.length) return;

  const get = () => JSON.parse(localStorage.getItem('fav') || '[]');

  const draw = () => {
    if (!list) return;
    const items = get();
    list.innerHTML = items.length
      ? items.map((item) => `
          <div class="fav-card">
            <img src="${item.img}" alt="${item.name}">
            <div>
              <p>${item.name}</p>
              <p>${item.price}</p>
            </div>
          </div>
        `).join('')
      : '<p>Пока пусто</p>';
  };

  cards.forEach((btn) => {
    const id = btn.dataset.favorite;
    const item = {
      id,
      name: btn.dataset.name,
      price: btn.dataset.price,
      img: btn.dataset.img,
    };

    if (get().some((x) => x.id === id)) btn.classList.add('active');

    btn.addEventListener('click', () => {
      let fav = get();
      if (fav.some((x) => x.id === id)) {
        fav = fav.filter((x) => x.id !== id);
        btn.classList.remove('active');
      } else {
        fav.push(item);
        btn.classList.add('active');
      }
      localStorage.setItem('fav', JSON.stringify(fav));
      draw();
    });
  });

  if (heart && list) {
    heart.addEventListener('click', (e) => {
      e.preventDefault();
      list.classList.toggle('open');
      draw();
    });
  }

  draw();
}