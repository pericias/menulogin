'use strict';

// La medición y el panel privado pertenecen a la cuenta de Cloudflare del titular.
(() => {
  const token = typeof window.BIT0_ANALYTICS_TOKEN === 'string'
    ? window.BIT0_ANALYTICS_TOKEN.trim() : '';
  if (!/^[a-f0-9]{32}$/i.test(token)) return;
  if (location.protocol !== 'https:' || location.hostname !== 'pericias.github.io') return;
  const script = document.createElement('script');
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.defer = true;
  script.setAttribute('data-cf-beacon', JSON.stringify({ token }));
  document.head.appendChild(script);
})();
