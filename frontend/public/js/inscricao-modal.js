/* Modal de Ficha de Inscrição (3 passos). Injeta-se a si próprio em qualquer página.
   API pública: abrirModalInscricao(tituloDoCurso?) e fecharModalInscricao(). */
(() => {
  const API = 'http://localhost:3333';
  const PROVINCIAS = ['Bengo', 'Benguela', 'Bié', 'Cabinda', 'Cuando', 'Cubango', 'Cunene', 'Cuanza Norte', 'Cuanza Sul', 'Huambo', 'Huíla', 'Icolo e Bengo', 'Luanda', 'Lunda Norte', 'Lunda Sul', 'Malanje', 'Moxico', 'Moxico Leste', 'Namibe', 'Uíge', 'Zaire', 'Fora de Angola'];
  const HABILITACOES = ['Ensino médio', 'Técnico médio', 'Bacharelato', 'Licenciatura', 'Mestrado ou superior'];
  const SITUACOES = ['Estudante', 'Empregado', 'Desempregado', 'Empresário / Empresa'];
  const ORIGENS = ['Redes sociais', 'Amigo ou colega', 'Pesquisa na internet', 'Empresa ou instituição', 'Evento', 'Outro'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const opts = (arr, ph) => `<option value="">${ph}</option>` + arr.map((o) => `<option>${esc(o)}</option>`).join('');
  const radios = (name, arr) => arr.map((o, i) => `<label><input type="radio" name="${name}" value="${esc(o)}"${i === 0 ? ' required' : ''}><span>${esc(o)}</span></label>`).join('');

  const html = `
  <div class="insc-overlay" id="inscOverlay" role="dialog" aria-modal="true" aria-labelledby="inscTitulo" aria-hidden="true">
    <div class="insc-dialog" id="inscDialog">
      <button type="button" class="insc-close" data-insc-close aria-label="Fechar"><span class="material-symbols-outlined">close</span></button>
      <header class="insc-head">
        <small>Ficha de inscrição</small>
        <h2 id="inscTitulo">Inscrição no curso</h2>
        <div class="insc-chips" id="inscChips"></div>
      </header>
      <div class="insc-steps" id="inscSteps" aria-hidden="true">
        <div class="insc-step-dot">1. Dados</div><div class="insc-step-dot">2. Perfil</div><div class="insc-step-dot">3. Confirmar</div>
      </div>
      <form class="insc-form" id="formInscricao" novalidate>
        <div class="insc-body">
          <section class="insc-pane" data-pane="0">
            <div class="insc-field"><label for="iNome">Nome completo</label>
              <div class="insc-input"><span class="material-symbols-outlined">person</span><input id="iNome" name="nome" autocomplete="name" maxlength="120" required></div><span class="insc-err">Indique o seu nome completo.</span></div>
            <div class="insc-row">
              <div class="insc-field"><label for="iEmail">E-mail</label>
                <div class="insc-input"><span class="material-symbols-outlined">mail</span><input id="iEmail" name="email" type="email" autocomplete="email" maxlength="160" required></div><span class="insc-err">Indique um e-mail válido.</span></div>
              <div class="insc-field"><label for="iTel">Telefone / WhatsApp</label>
                <div class="insc-input has-prefix"><span class="insc-prefix">+244</span><input id="iTel" name="telefone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="9XX XXX XXX" maxlength="11" required></div><span class="insc-err">Indique 9 dígitos, a começar por 9.</span></div>
            </div>
            <div class="insc-field"><label for="iCurso">Curso</label>
              <div class="insc-input"><span class="material-symbols-outlined">school</span><select id="iCurso" name="curso" required><option value="">A carregar cursos…</option></select></div><span class="insc-err">Escolha um curso.</span></div>
          </section>

          <section class="insc-pane" data-pane="1">
            <div class="insc-row">
              <div class="insc-field"><label for="iProv">Província</label>
                <select id="iProv" name="provincia" required>${opts(PROVINCIAS, 'Selecione…')}</select><span class="insc-err">Escolha a província.</span></div>
              <div class="insc-field"><label for="iHab">Habilitações literárias</label>
                <select id="iHab" name="habilitacoes" required>${opts(HABILITACOES, 'Selecione…')}</select><span class="insc-err">Escolha uma opção.</span></div>
            </div>
            <div class="insc-field"><label>Situação profissional</label>
              <div class="insc-radios" id="iSit">${radios('situacao', SITUACOES)}</div><span class="insc-err">Escolha uma opção.</span></div>
            <div class="insc-field"><label for="iEmp">Empresa ou instituição <i>(opcional)</i></label>
              <div class="insc-input"><span class="material-symbols-outlined">apartment</span><input id="iEmp" name="empresa" maxlength="120" autocomplete="organization"></div></div>
            <div class="insc-field"><label for="iOri">Como soube da Blue Horizon? <i>(opcional)</i></label>
              <select id="iOri" name="origem">${opts(ORIGENS, 'Selecione…')}</select></div>
            <div class="insc-field"><label for="iMsg">Observações <i>(opcional)</i></label>
              <textarea id="iMsg" name="mensagem" maxlength="1000" rows="3" placeholder="Alguma dúvida, necessidade ou horário preferido?"></textarea></div>
          </section>

          <section class="insc-pane" data-pane="2">
            <dl class="insc-review" id="inscReview"></dl>
            <div class="insc-hp" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
            <label class="insc-consent"><input type="checkbox" id="iConsent" required>
              <span>Autorizo a Blue Horizon a usar os meus dados apenas para contacto sobre esta formação. Posso pedir a remoção a qualquer momento.</span></label>
            <span class="insc-err" id="iConsentErr" style="display:none;color:#d92d20;font-size:.78rem">É necessário aceitar para continuar.</span>
            <div class="insc-formerr" id="inscFormErr" role="alert"></div>
          </section>
        </div>
        <footer class="insc-foot">
          <button type="button" class="insc-btn insc-btn-ghost" id="inscBack">Cancelar</button>
          <button type="submit" class="insc-btn insc-btn-primary" id="inscNext">Continuar <span class="material-symbols-outlined">arrow_forward</span></button>
        </footer>
      </form>
      <div class="insc-success" role="status">
        <div class="insc-ok"><span class="material-symbols-outlined">check</span></div>
        <h3>Inscrição recebida!</h3>
        <p id="inscOkMsg">Obrigado. A nossa equipa vai entrar em contacto consigo.</p>
        <ul class="insc-next">
          <li><span class="material-symbols-outlined">mark_email_read</span>Verificamos os seus dados e a disponibilidade de turma.</li>
          <li><span class="material-symbols-outlined">call</span>Contactamos por telefone ou e-mail para confirmar valores e documentos.</li>
          <li><span class="material-symbols-outlined">workspace_premium</span>Após confirmação, recebe tudo para iniciar a formação.</li>
        </ul>
        <div class="insc-success-actions">
          <a class="insc-btn insc-btn-ghost" href="/contacto">Falar com a equipa</a>
          <button type="button" class="insc-btn insc-btn-primary" data-insc-close style="margin-left:0">Concluir</button>
        </div>
      </div>
    </div>
  </div>`;

  let overlay, dialog, form, step = 0, lastFocus = null, catalog = null, loading = null;
  const $ = (id) => document.getElementById(id);

  function loadCourses() {
    if (loading) return loading;
    loading = Promise.all([
      fetch(API + '/cursos').then((r) => (r.ok ? r.json() : [])).catch(() => []),
      fetch(API + '/servicos').then((r) => (r.ok ? r.json() : [])).catch(() => [])
    ]).then(([cursos, servicos]) => {
      const map = new Map();
      cursos.filter((c) => c.ativo).forEach((c) => map.set(c.titulo, c));
      servicos.filter((s) => s.ativo).forEach((s) => { if (!map.has(s.titulo)) map.set(s.titulo, { titulo: s.titulo, categoria: s.area }); });
      catalog = map;
    });
    return loading;
  }

  function fillSelect(preselect) {
    const sel = $('iCurso');
    const titles = catalog ? [...catalog.keys()] : [];
    if (preselect && !titles.includes(preselect)) titles.unshift(preselect);
    sel.innerHTML = '<option value="">Selecione um curso…</option>' + titles.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
    if (preselect) sel.value = preselect;
    updateHead();
  }

  function updateHead() {
    const t = $('iCurso').value;
    $('inscTitulo').textContent = t || 'Inscrição no curso';
    const c = catalog && catalog.get(t);
    const chips = [];
    if (c && c.cargaHoraria) chips.push(['schedule', /^\d+$/.test(String(c.cargaHoraria).trim()) ? c.cargaHoraria + ' horas' : c.cargaHoraria]);
    if (c && c.modalidade) chips.push(['devices', c.modalidade]);
    if (c && c.certificadora) chips.push(['verified', c.certificadora]);
    if (c && !c.cargaHoraria && c.categoria) chips.push(['category', c.categoria.split('–')[0].trim()]);
    $('inscChips').innerHTML = chips.map(([i, tx]) => `<span><span class="material-symbols-outlined">${i}</span>${esc(tx)}</span>`).join('');
  }

  function fmtTel(v) {
    const d = v.replace(/\D/g, '').slice(0, 9);
    return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean).join(' ');
  }

  const rules = {
    iNome: (v) => v.trim().split(/\s+/).filter(Boolean).length >= 2 && v.trim().length >= 5,
    iEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    iTel: (v) => /^9\d{8}$/.test(v.replace(/\s/g, '')),
    iCurso: (v) => !!v,
    iProv: (v) => !!v,
    iHab: (v) => !!v
  };

  function setInvalid(el, bad) {
    const f = el.closest('.insc-field');
    if (f) f.classList.toggle('is-invalid', bad);
    el.setAttribute('aria-invalid', bad ? 'true' : 'false');
  }

  function validateStep(n) {
    const ids = n === 0 ? ['iNome', 'iEmail', 'iTel', 'iCurso'] : n === 1 ? ['iProv', 'iHab'] : [];
    let first = null;
    ids.forEach((id) => { const el = $(id); const bad = !rules[id](el.value); setInvalid(el, bad); if (bad && !first) first = el; });
    if (n === 1) {
      const ok = !!form.querySelector('input[name=situacao]:checked');
      $('iSit').closest('.insc-field').classList.toggle('is-invalid', !ok);
      if (!ok && !first) first = form.querySelector('input[name=situacao]');
    }
    if (n === 2) {
      const ok = $('iConsent').checked;
      $('iConsentErr').style.display = ok ? 'none' : 'block';
      if (!ok) first = $('iConsent');
    }
    if (first) first.focus();
    return !first;
  }

  function review() {
    const g = (n) => (form.elements[n] && form.elements[n].value || '').trim();
    const rows = [['Nome', g('nome')], ['E-mail', g('email')], ['Telefone', '+244 ' + g('telefone')], ['Curso', g('curso')], ['Província', g('provincia')], ['Habilitações', g('habilitacoes')], ['Situação', (form.querySelector('input[name=situacao]:checked') || {}).value || ''], ['Empresa', g('empresa')]];
    $('inscReview').innerHTML = rows.filter((r) => r[1]).map(([k, v]) => `<div><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
  }

  function show(n) {
    step = n;
    form.querySelectorAll('.insc-pane').forEach((p) => p.classList.toggle('is-active', Number(p.dataset.pane) === n));
    $('inscSteps').querySelectorAll('.insc-step-dot').forEach((d, i) => { d.classList.toggle('is-current', i === n); d.classList.toggle('is-done', i < n); });
    $('inscBack').textContent = n === 0 ? 'Cancelar' : 'Voltar';
    $('inscNext').innerHTML = n === 2 ? 'Confirmar inscrição <span class="material-symbols-outlined">send</span>' : 'Continuar <span class="material-symbols-outlined">arrow_forward</span>';
    if (n === 2) review();
    form.querySelector('.insc-body').scrollTop = 0;
  }

  async function submit() {
    const btn = $('inscNext'), err = $('inscFormErr');
    err.classList.remove('is-visible');
    const payload = {
      nome: form.nome.value.trim(), email: form.email.value.trim(),
      telefone: '+244 ' + fmtTel(form.telefone.value), curso: form.curso.value,
      provincia: form.provincia.value, habilitacoes: form.habilitacoes.value,
      situacao: (form.querySelector('input[name=situacao]:checked') || {}).value || '',
      empresa: form.empresa.value.trim(), origem: form.origem.value,
      mensagem: form.mensagem.value.trim(), website: form.website.value, consentimento: true
    };
    const html = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = '<span class="insc-spin"></span> A enviar…';
    try {
      const res = await fetch(API + '/inscricoes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (res.ok) {
        $('inscOkMsg').textContent = `Obrigado, ${payload.nome.split(' ')[0]}. Recebemos a sua inscrição em "${payload.curso}" e vamos contactá-lo em breve.`;
        dialog.classList.add('is-success');
        form.reset();
        return;
      }
      const j = await res.json().catch(() => ({}));
      err.textContent = j.message || 'Não foi possível enviar a inscrição. Tente novamente.';
    } catch (e) {
      err.textContent = 'Sem ligação ao servidor. Verifique a internet e tente novamente.';
    }
    err.classList.add('is-visible');
    btn.disabled = false; btn.innerHTML = html;
  }

  function open(curso) {
    lastFocus = document.activeElement;
    dialog.classList.remove('is-success');
    form.reset();
    form.querySelectorAll('.is-invalid').forEach((e) => e.classList.remove('is-invalid'));
    $('inscFormErr').classList.remove('is-visible');
    $('inscNext').disabled = false;
    show(0);
    fillSelect(curso || '');
    overlay.classList.add('is-open'); overlay.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    loadCourses().then(() => { const cur = $('iCurso').value || curso || ''; fillSelect(cur); });
    setTimeout(() => $('iNome').focus(), 60);
  }

  function close() {
    overlay.classList.remove('is-open'); overlay.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function init() {
    document.body.insertAdjacentHTML('beforeend', html);
    overlay = $('inscOverlay'); dialog = $('inscDialog'); form = $('formInscricao');
    overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target.closest('[data-insc-close]')) close(); });
    document.addEventListener('keydown', (e) => {
      if (!overlay.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { // prende o foco dentro do modal
        const f = [...dialog.querySelectorAll('button, input, select, textarea, a[href]')].filter((x) => x.offsetParent && !x.disabled && x.tabIndex >= 0);
        if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    $('iTel').addEventListener('input', (e) => { e.target.value = fmtTel(e.target.value); });
    $('iCurso').addEventListener('change', updateHead);
    Object.keys(rules).forEach((id) => $(id).addEventListener('blur', (e) => { if (e.target.value) setInvalid(e.target, !rules[id](e.target.value)); }));
    form.addEventListener('change', (e) => { if (e.target.name === 'situacao') $('iSit').closest('.insc-field').classList.remove('is-invalid'); });
    $('inscBack').addEventListener('click', () => (step === 0 ? close() : show(step - 1)));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStep(step)) return;
      step < 2 ? show(step + 1) : submit();
    });
  }

  window.abrirModalInscricao = (c) => open(c);
  window.fecharModalInscricao = close;
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
