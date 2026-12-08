(() => {
  const API = 'http://localhost:3333';
  const root = document.getElementById('cursoRoot');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  // O banco repete a descrição ("XX XX"); remove a duplicação.
  const cleanDesc = (d, titulo) => {
    let t = String(d || '').trim();
    const h = Math.floor(t.length / 2);
    if (t.length > 6 && t.slice(0, h).trim() === t.slice(h).trim()) t = t.slice(0, h).trim();
    return norm(t) === norm(titulo) ? '' : t;
  };
  const img = (s) => (s.iconeUrl ? API + s.iconeUrl : '');

  function notFound() {
    root.innerHTML = `<div class="curso-empty curso-wrap"><h1>Curso não encontrado</h1><p>Este curso pode já não estar disponível.</p><p><a class="btn-c btn-c-outline" href="/academia" style="display:inline-flex;margin-top:1rem">Voltar à Academia</a></p></div>`;
  }

  function render(s, todos) {
    const key = norm(s.titulo);
    const c = { ...window.CURSO_DEFAULT, ...(window.CURSO_CONTEUDO[key] || {}), ...(s.detalhes || {}) };
    const desc = cleanDesc(s.descricao, s.titulo);
    const resumo = c.resumo || desc || `Formação em ${s.titulo}, desenhada para a realidade do sector azul em Angola.`;
    const area = s.area || 'Academia';
    const areaShort = area.split('–')[0].trim();
    const foto = img(s);
    const titulo = esc(s.titulo);
    document.title = `${s.titulo} | BLUE HORIZON`;

    const modulos = c.modulos.map((m, i) => `
      <details class="mod"${i === 0 ? ' open' : ''}>
        <summary><span class="mod-num"></span><span class="mod-title">${esc(m.t)}<small>${esc(m.d)}</small></span><span class="material-symbols-outlined mod-chev">expand_more</span></summary>
        <div class="mod-body"><ul>${m.topicos.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      </details>`).join('');

    const rel = todos.filter((x) => x.id !== s.id && x.ativo)
      .sort((a, b) => (b.area === s.area) - (a.area === s.area)).slice(0, 3)
      .map((x) => `<a class="rel-card" href="${s.facts ? '/curso?c=' : '/curso?id='}${x.id}">${img(x) ? `<img loading="lazy" src="${esc(img(x))}" alt="">` : ''}<strong>${esc(x.titulo)}</strong></a>`).join('');

    const cta = `onclick="abrirModalInscricao(${esc(JSON.stringify(s.titulo))})"`;

    root.innerHTML = `
    <section class="curso-hero">
      ${foto ? `<img class="curso-hero-bg" src="${esc(foto)}" alt="" fetchpriority="high">` : ''}
      <div class="curso-wrap">
        <nav class="curso-crumbs" aria-label="Navegação"><a href="/academia">Academia</a><span>/</span><span>${esc(areaShort)}</span></nav>
        <span class="curso-badge"><span class="material-symbols-outlined" style="font-size:1rem">${esc(c.icon || 'school')}</span>${esc(area)}</span>
        <h1>${titulo}</h1>
        <p class="curso-lead">${esc(resumo)}</p>
        ${s.facts ? `<div class="curso-facts">
          <div class="curso-fact"><span class="material-symbols-outlined">schedule</span><div><small>Duração</small><strong>${esc(s.facts.carga)}</strong></div></div>
          <div class="curso-fact"><span class="material-symbols-outlined">devices</span><div><small>Modalidade</small><strong>${esc(s.facts.modalidade)}</strong></div></div>
          <div class="curso-fact"><span class="material-symbols-outlined">verified</span><div><small>Certificado</small><strong>${esc(s.facts.certificadora)}</strong></div></div>
        </div>` : ''}
        <div class="curso-cta-row">
          <button class="btn-c btn-c-primary" type="button" ${cta}>Inscrever-me <span class="material-symbols-outlined">arrow_forward</span></button>
          <a class="btn-c btn-c-ghost" href="#programa">Ver programa</a>
        </div>
      </div>
    </section>

    <section class="curso-highlights"><div class="curso-wrap">
      <div class="curso-hl"><span class="material-symbols-outlined">menu_book</span><p>${c.modulos.length} módulos práticos e objetivos</p></div>
      <div class="curso-hl"><span class="material-symbols-outlined">groups</span><p>Formadores e casos do sector azul</p></div>
      <div class="curso-hl"><span class="material-symbols-outlined">workspace_premium</span><p>Certificado de conclusão Blue Horizon</p></div>
    </div></section>

    <nav class="curso-tabs" aria-label="Secções do curso"><div class="curso-wrap">
      <a href="#sobre">Sobre</a><a href="#aprender">O que vai aprender</a><a href="#programa">Programa</a><a href="#metodo">Metodologia</a><a href="#carreira">Carreira</a><a href="#faq">FAQ</a>
    </div></nav>

    <div class="curso-wrap">
      <div class="curso-layout">
        <div>
          <section class="curso-section" id="sobre">
            <h2>Sobre o <span>curso</span></h2>
            <p class="curso-prose" style="font-size:1.15rem">${esc(resumo)}</p>
            <h3 style="margin:1.5rem 0 .75rem;color:#0b1f3a">Para quem é</h3>
            <div class="curso-chips">${c.publico.map((p) => `<span class="curso-chip">${esc(p)}</span>`).join('')}</div>
          </section>

          <section class="curso-section" id="aprender">
            <h2>O que vai <span>aprender</span></h2>
            <div class="curso-grid2">${c.resultados.map((r) => `<div class="curso-check"><span class="material-symbols-outlined">check_circle</span><span>${esc(r)}</span></div>`).join('')}</div>
          </section>

          <section class="curso-section" id="programa">
            <h2>Programa <span>curricular</span></h2>
            <p class="curso-prose" style="margin-top:-.5rem;margin-bottom:1.25rem">${c.modulos.length} módulos. Abra cada um para ver os tópicos.</p>
            <div class="mod-list">${modulos}</div>
          </section>

          <section class="curso-section" id="metodo">
            <h2>Como <span>aprende</span></h2>
            <div class="curso-steps">
              <div class="curso-step"><span class="material-symbols-outlined">menu_book</span><h3>Conteúdo orientado</h3><p>Sessões focadas, com materiais de apoio e linguagem do sector.</p></div>
              <div class="curso-step"><span class="material-symbols-outlined">engineering</span><h3>Prática real</h3><p>Estudos de caso e simulações baseados na realidade angolana.</p></div>
              <div class="curso-step"><span class="material-symbols-outlined">workspace_premium</span><h3>Certificação</h3><p>Certificado de conclusão emitido pela Blue Horizon.</p></div>
            </div>
          </section>

          <section class="curso-section" id="carreira">
            <h2>Saídas <span>profissionais</span></h2>
            <div class="curso-chips">${c.saidas.map((p) => `<span class="curso-chip">${esc(p)}</span>`).join('')}</div>
          </section>

          <section class="curso-section" id="faq">
            <h2>Perguntas <span>frequentes</span></h2>
            ${c.faq.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
          </section>

          ${rel ? `<section class="curso-section"><h2>Outros <span>cursos</span></h2><div class="rel-grid">${rel}</div></section>` : ''}
        </div>

        <aside class="curso-aside">
          ${foto ? `<img loading="lazy" src="${esc(foto)}" alt="${titulo}">` : ''}
          <h3>Garanta a sua vaga</h3>
          <ul>
            <li><span class="material-symbols-outlined">menu_book</span>${c.modulos.length} módulos</li>
            <li><span class="material-symbols-outlined">workspace_premium</span>Certificado de conclusão</li>
            <li><span class="material-symbols-outlined">support_agent</span>Acompanhamento da equipa Blue Horizon</li>
          </ul>
          <button class="btn-c btn-c-primary" type="button" ${cta}>Inscrever-me agora</button>
          <a class="btn-c btn-c-outline" href="/contacto">Falar com a equipa</a>
        </aside>
      </div>
    </div>
    <div class="curso-mobile-bar"><a class="btn-c btn-c-outline" href="/contacto">Contactar</a><button class="btn-c btn-c-primary" type="button" ${cta}>Inscrever-me</button></div>`;

    // Destaque do separador ativo
    const links = [...root.querySelectorAll('.curso-tabs a')];
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    root.querySelectorAll('.curso-section[id]').forEach((el) => io.observe(el));
  }

  const q = new URLSearchParams(location.search);
  const cursoId = Number(q.get('c'));
  if (cursoId) {
    // Curso do catálogo (/cursos): tem carga horária, modalidade e certificadora reais.
    fetch(API + '/cursos').then((r) => r.json()).then((lista) => {
      const todos = lista.map((c) => ({
        id: c.id, titulo: c.titulo, area: c.categoria, descricao: c.descricao, iconeUrl: c.imagemUrl, ativo: c.ativo, detalhes: c.detalhes || null,
        facts: { carga: /^\d+$/.test(String(c.cargaHoraria).trim()) ? `${String(c.cargaHoraria).trim()} horas` : c.cargaHoraria, modalidade: c.modalidade, certificadora: c.certificadora }
      }));
      const s = todos.find((x) => x.id === cursoId && x.ativo);
      s ? render(s, todos) : notFound();
    }).catch(notFound);
  } else {
    const id = Number(q.get('id'));
    fetch(API + '/servicos').then((r) => r.json()).then((todos) => {
      const s = todos.find((x) => x.id === id && x.ativo);
      s ? render(s, todos) : notFound();
    }).catch(notFound);
  }
})();
