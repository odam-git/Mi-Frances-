// Si Mi Francés ya se abrió en este navegador, la primera visita puede traer su página en esta dirección,
// y esa página pide este archivo. Aquí se activa Mi Inglés y se vuelve a cargar.
(async () => {
  const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
  const sw = reg.installing || reg.waiting || reg.active;
  if (sw.state !== 'activated') await new Promise((ok) => sw.addEventListener('statechange', () => sw.state === 'activated' && ok()));
  location.reload();
})();
