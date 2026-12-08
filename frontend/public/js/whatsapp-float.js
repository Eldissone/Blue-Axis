/* Botão flutuante de WhatsApp (injeta o seu próprio CSS e HTML). */
(() => {
  const NUMERO = '244933170799';
  if (document.getElementById('waFloat')) return;

  const css = `
  .wa-float { position: fixed; right: 1.25rem; bottom: 1.25rem; z-index: 9000; display: flex; align-items: center; gap: .6rem; padding: .85rem; border-radius: 999px; color: #fff; background: #25d366; box-shadow: 0 10px 28px rgba(18, 140, 70, .45); text-decoration: none; font-weight: 800; transition: transform .2s, box-shadow .2s, padding .25s; }
  .wa-float:hover, .wa-float:focus-visible { transform: translateY(-3px); box-shadow: 0 14px 34px rgba(18, 140, 70, .55); padding-right: 1.2rem; }
  .wa-float:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
  .wa-float svg { width: 1.9rem; height: 1.9rem; flex: none; }
  .wa-float span { max-width: 0; overflow: hidden; white-space: nowrap; transition: max-width .3s ease; }
  .wa-float:hover span, .wa-float:focus-visible span { max-width: 12rem; }
  .wa-float::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: #25d366; z-index: -1; animation: waPulse 2.4s ease-out infinite; }
  @keyframes waPulse { 0% { transform: scale(1); opacity: .55; } 80%, 100% { transform: scale(1.6); opacity: 0; } }
  /* Páginas com barra fixa no fundo (telemóvel): sobe o botão */
  body.curso-page .wa-float { bottom: 1.25rem; }
  @media (max-width: 960px) { body.curso-page .wa-float { bottom: 5rem; } }
  @media (max-width: 640px) { .wa-float { right: 1rem; bottom: 1rem; } }
  @media print { .wa-float { display: none; } }
  @media (prefers-reduced-motion: reduce) { .wa-float, .wa-float span { transition: none; } .wa-float::before { animation: none; display: none; } }`;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // O título pode mudar depois do carregamento (páginas dinâmicas): calcula ao interagir.
  const montarHref = () => `https://wa.me/${NUMERO}?text=` + encodeURIComponent(`Olá! Vim pelo site da BLUE HORIZON (${(document.title || '').replace(/\s*\|\s*BLUE HORIZON\s*$/i, '').trim() || 'página inicial'}) e gostaria de mais informações.`);
  const a = document.createElement('a');
  a.id = 'waFloat';
  a.className = 'wa-float';
  a.href = montarHref();
  ['mouseenter', 'focus', 'touchstart', 'click'].forEach((ev) => a.addEventListener(ev, () => { a.href = montarHref(); }, { passive: true }));
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', 'Falar connosco no WhatsApp');
  a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M16.04 3C9 3 3.3 8.7 3.3 15.72c0 2.25.6 4.45 1.73 6.38L3 29l7.05-1.99a12.7 12.7 0 0 0 5.99 1.52h.01c7.03 0 12.74-5.7 12.74-12.72C28.79 8.7 23.07 3 16.04 3zm0 23.3h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.18 1.18 1.12-4.07-.25-.42a10.55 10.55 0 0 1-1.62-5.56c0-5.83 4.76-10.58 10.63-10.58 2.84 0 5.5 1.1 7.5 3.1a10.5 10.5 0 0 1 3.1 7.48c0 5.84-4.77 10.58-10.5 10.58zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.35-.26-.62-.52-.53-.71-.54l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.07 1.3 3.28c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z"/></svg><span>Fale connosco</span>';
  document.body.appendChild(a);
})();
