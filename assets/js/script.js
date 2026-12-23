(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const titulo = document.querySelector('.abertura h1');

  if (!calmo) {
    const mover = () => titulo.style.setProperty('--desliza', (innerWidth > 700 ? -scrollY * 0.35 : 0) + 'px');
    addEventListener('scroll', mover, { passive: true });
    mover();
  }

  const bolha = document.querySelector('.bolha');
  const abertura = document.getElementById('inicio');
  if (!calmo && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let x = 0, y = 0, alvoX = 0, alvoY = 0, rodando = false;
    const passo = () => {
      x += (alvoX - x) * 0.14; y += (alvoY - y) * 0.14;
      bolha.style.transform = `translate(${x}px, ${y}px)`;
      rodando = Math.abs(alvoX - x) + Math.abs(alvoY - y) > 0.5;
      if (rodando) requestAnimationFrame(passo);
    };
    abertura.addEventListener('pointermove', (e) => {
      alvoX = e.clientX; alvoY = e.clientY;
      if (!bolha.classList.contains('on')) { x = alvoX; y = alvoY; bolha.classList.add('on'); }
      if (!rodando) { rodando = true; requestAnimationFrame(passo); }
    });
    abertura.addEventListener('pointerleave', () => bolha.classList.remove('on'));
    addEventListener('scroll', () => bolha.classList.remove('on'), { passive: true });
  }

  const menu = document.querySelectorAll('.topo nav a');
  const olho = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) menu.forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('main section').forEach((s) => olho.observe(s));

  const hora = document.getElementById('hora');
  const marcar = () => { hora.textContent = new Date().toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo' }); };
  marcar(); setInterval(marcar, 1000);
})();
