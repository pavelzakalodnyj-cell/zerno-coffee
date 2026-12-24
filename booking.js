'use strict';

const toggle = document.querySelector('.toggle');
const nav = document.querySelector('nav');

function navigation(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Закрыть навигацию' : 'Открыть навигацию');
  if (open) nav.querySelector('a').focus({preventScroll:true});
}
toggle.addEventListener('click', () => navigation(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !toggle.contains(event.target)) navigation(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    navigation(false);
    toggle.focus();
  }
});
matchMedia('(min-width:65.625rem)').addEventListener('change', () => navigation(false));

