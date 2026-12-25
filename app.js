'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navegacion');

  if (header && menu && nav) {
    header.classList.add('enhanced');
    menu.hidden = false;
    function setOpen(open) {
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    }
    menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        menu.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!header.contains(event.target) && menu.getAttribute('aria-expanded') === 'true') setOpen(false);
    });
    const desktop = window.matchMedia('(min-width: 841px)');
    desktop.addEventListener('change', () => setOpen(false));
  }

  const service = document.getElementById('servicio');
  document.querySelectorAll('[data-service]').forEach(link => {
    link.addEventListener('click', () => {
      if (service && Array.from(service.options).some(option => option.value === link.dataset.service)) {
        service.value = link.dataset.service;
      }
    });
  });
});
