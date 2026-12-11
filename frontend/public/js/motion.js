/* motion.js — movimento e estados de carregamento.
   Expõe window.Motion:
     Motion.skeleton(el, n = 3)                 esqueleto a brilhar dentro de el (marca aria-busy)
     Motion.state(el, icone, texto, retry?)     estado vazio/erro com botão "Tentar novamente" (retry = função)
     Motion.done(el)                            remove aria-busy
     Motion.buttonSuccess(btn, restaurar, ms)   confirmação verde no botão e depois restaura
   Além disso: inclinação 3D dos cartões .solution-card e parallax do hero (só com rato). */
(() => {
  const esc = (v = '') => String(v).replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' })[c]);

  window.Motion = {
    skeleton(el, n = 3) {
      if (!el) return;
      el.setAttribute('aria-busy', 'true');
      el.innerHTML = '<div class="skeleton-card"></div>'.repeat(n);
    },
    state(el, icone, texto, retry) {
      if (!el) return;
      el.innerHTML = `<div class="data-state" role="status"><span class="material-symbols-outlined" aria-hidden="true">${esc(icone)}</span><p>${esc(texto)}</p>${retry ? '<button type="button" data-retry>Tentar novamente</button>' : ''}</div>`;
      const b = el.querySelector('[data-retry]');
      if (b && retry) b.addEventListener('click', retry);
    },
    done(el) { if (el) el.removeAttribute('aria-busy'); },
    buttonSuccess(btn, restaurar, ms = 1800) {
      btn.style.opacity = '1';
      btn.classList.add('is-success');
      btn.innerHTML = '<span class="material-symbols-outlined align-middle mr-1" aria-hidden="true">check_circle</span><span class="align-middle">Enviado!</span>';
      setTimeout(restaurar, ms);
    }
  };
})();

/* Movimento 3D: tilt dos cartões e parallax do hero (só com rato e sem "reduzir movimento"). */
(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || calm.matches) return;

    const CARDS = '.solution-card';
    let current = null, raf = 0;

    const reset = (el) => { el.classList.remove('is-tilting'); el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); };

    document.addEventListener('pointermove', (e) => {
        const card = e.target.closest ? e.target.closest(CARDS) : null;
        if (current && current !== card) { reset(current); current = null; }
        const pai = card && card.closest('.reveal-stagger-parent');
        if (card && (!pai || pai.classList.contains('is-revealed'))) {
            card.classList.add('tilt-3d');
            current = card;
            const x = e.clientX, y = e.clientY;
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const r = card.getBoundingClientRect();
                const px = (x - r.left) / r.width - 0.5, py = (y - r.top) / r.height - 0.5;
                card.classList.add('is-tilting');
                card.style.setProperty('--ry', (px * 4).toFixed(2) + 'deg');
                card.style.setProperty('--rx', (-py * 4).toFixed(2) + 'deg');
            });
        }

        const hero = document.querySelector('.hero-carousel');
        if (hero) {
            const r = hero.getBoundingClientRect();
            if (e.clientY >= r.top && e.clientY <= r.bottom) {
                const px = (e.clientX / window.innerWidth - 0.5) * 2, py = (e.clientY - r.top) / r.height - 0.5;
                hero.querySelectorAll('.hero-slide').forEach((s) => { s.style.setProperty('--hx', (-px * 14).toFixed(1) + 'px'); s.style.setProperty('--hy', (-py * 10).toFixed(1) + 'px'); });
                const arc = hero.querySelector('.hero-decoration-arc');
                if (arc) { arc.style.setProperty('--hax', (px * 22).toFixed(1) + 'px'); arc.style.setProperty('--hay', (py * 16).toFixed(1) + 'px'); }
            }
        }
    }, { passive: true });

    document.addEventListener('pointerleave', () => { if (current) { reset(current); current = null; } }, true);
})();
