'use strict';
const hero = document.getElementById('nav-start');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function showContact() {
  location.hash = 'contact-us';
  document.getElementById('contact-us').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}
hero.querySelector('button').addEventListener('click', showContact);

for (const trigger of document.querySelectorAll('#faq button[aria-controls]')) {
  trigger.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') === 'false';
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    trigger.setAttribute('aria-expanded', String(open));
    panel.setAttribute('aria-hidden', String(!open));
    panel.classList.toggle('FaqItem-module-scss-module__O2tatW__contentOpen', open);
    trigger.querySelector('img').src = 'images/icons/' + (open ? 'minus' : 'plus') + '.svg';
  });
}

const licenseButton = document.querySelector('#licenses button');
const details = document.getElementById('license-details');
const list = details.previousElementSibling;
const summary = Array.from(list.children);
licenseButton.addEventListener('click', () => {
  const open = licenseButton.getAttribute('aria-expanded') === 'false';
  list.replaceChildren(...(open ? details.content.cloneNode(true).children : summary));
  licenseButton.setAttribute('aria-expanded', String(open));
  licenseButton.classList.toggle('LicenseCard-module-scss-module__cLIHra__expandOpen', open);
  licenseButton.querySelector('span').textContent = open ? 'Скрыть полный перечень работ' : 'Показать полный перечень работ';
});

document.querySelector('footer form').addEventListener('submit', event => event.preventDefault());

const snowfall = document.createElement('div');
snowfall.className = 'hero-snow';
snowfall.setAttribute('aria-hidden', 'true');

function arrangeSnow() {
  snowfall.replaceChildren();
  if (reducedMotion.matches) return;
  for (const p of holidaySnow.particles(hero.clientWidth)) {
    const crystal = document.createElement('i');
    crystal.textContent = holidaySnow.glyphs[p.glyph];
    crystal.style.setProperty('--x', p.x*100+'%');
    crystal.style.setProperty('--size', p.size+'px');
    crystal.style.setProperty('--alpha', p.alpha);
    crystal.style.setProperty('--duration', p.duration+'s');
    crystal.style.setProperty('--delay', -p.phase*p.duration+'s');
    crystal.style.setProperty('--drift', p.drift+'px');
    crystal.style.setProperty('--angle', p.angle+'deg');
    snowfall.append(crystal);
  }
}
hero.prepend(snowfall);
arrangeSnow();
reducedMotion.addEventListener('change', arrangeSnow);
new IntersectionObserver(([entry]) => {
  snowfall.toggleAttribute('data-paused', !entry.isIntersecting);
}).observe(hero);
