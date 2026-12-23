import { disableScroll } from '../functions/disable-scroll.js';
import { enableScroll } from '../functions/enable-scroll.js';

export function burger() {
  const btn = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  const menuItems = document.querySelectorAll('[data-menu-item]');
  const overlay = document.querySelector('[data-menu-overlay]');

  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('header__burger--active');
    menu.classList.toggle('header__nav--active');

    if (menu.classList.contains('header__nav--active')) {
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('aria-label', 'Закрыть меню');
      disableScroll();
    } else {
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Открыть меню');
      enableScroll();
    }
  });

  if (overlay) {
    overlay.addEventListener('click', () => {
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Открыть меню');
      btn.classList.remove('header__burger--active');
      menu.classList.remove('header__nav--active');
      enableScroll();
    });
  }

  menuItems.forEach((el) => {
    el.addEventListener('click', () => {
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Открыть меню');
      btn.classList.remove('header__burger--active');
      menu.classList.remove('header__nav--active');
      enableScroll();
    });
  });
}