(() => {
'use strict';

const header = document.querySelector('header');
const menu = document.getElementById('mobile-menu');
const burger = header.querySelector('button');
const hero = document.getElementById('nav-start');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const headerClass = name => 'Header-module-scss-module__wS1-Va__' + name;

function setMenu(open) {
  header.classList.toggle(headerClass('menuOpen'), open);
  menu.classList.toggle(headerClass('mobileNavOpen'), open);
  menu.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  for (const link of menu.querySelectorAll('a')) link.tabIndex = open ? 0 : -1;
}

burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') === 'false'));
menu.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    burger.focus();
  }
});
window.addEventListener('resize', () => {
  if (!burger.offsetWidth) setMenu(false);
});

let previousScroll = window.scrollY;
let scheduled = false;
function updateOnScroll() {
  const y = Math.max(0, window.scrollY);
  const atTop = y <= 140;
  header.classList.toggle(headerClass('inverted'), header.hasAttribute('data-dark-header') || (Boolean(hero) && atTop));
  header.classList.toggle(headerClass('expanded'), Boolean(hero) && atTop);
  if (atTop || previousScroll !== y) header.classList.toggle(headerClass('hidden'), !atTop && y > previousScroll);

  if (hero) hero.style.setProperty('--hero-parallax', -(reducedMotion.matches ? 0 : Math.min(y * .2, hero.offsetHeight * .25)) + 'px');
  previousScroll = y;
  scheduled = false;
}
updateOnScroll();
window.addEventListener('scroll', () => {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateOnScroll);
  }
}, { passive: true });

})();
