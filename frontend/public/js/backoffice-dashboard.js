document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('backoffice_token');
  const user = JSON.parse(localStorage.getItem('backoffice_user') || '{}');

  if (!token) {
    window.location.href = '/backoffice/login';
    return;
  }

  document.getElementById('adminNome').textContent = `Olá, ${user.nome}`;

  document.getElementById('btnSair').addEventListener('click', () => {
    localStorage.removeItem('backoffice_token');
    localStorage.removeItem('backoffice_user');
    window.location.href = '/backoffice/login';
  });

  // --- Função para trocar de painéis (SPA) ---
  window.showPanel = function showPanel(panelId) {
    // Esconde todos
    document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.remove('bg-primary/10', 'text-primary', 'font-bold');
      l.classList.add('text-gray-600', 'font-medium');
    });

    // Mostra o atual
    const painelAtual = document.getElementById(`panel-${panelId}`);
    if (painelAtual) painelAtual.classList.remove('hidden');

    // Estiliza o link ativo (baseado no onclick="showPanel('id')")
    const linkAtivo = document.querySelector(`[onclick="showPanel('${panelId}')"]`);
    if (linkAtivo) {
      linkAtivo.classList.remove('text-gray-600', 'font-medium');
      linkAtivo.classList.add('bg-primary/10', 'text-primary', 'font-bold');
    }

    // Carrega os dados correspondentes
    if (panelId === 'usuarios') carregarUsuarios();
    if (panelId === 'inscricoes') carregarInscricoes();
    if (panelId === 'consultorias') carregarConsultorias();
    if (panelId === 'parceiros') carregarParceiros();
    if (panelId === 'banners') carregarBanners();
    if (panelId === 'servicos') carregarServicos();
    if (panelId === 'cursos') carregarCursos();
    if (panelId === 'parceiros-institucionais') carregarParceirosInstitucionais();
    if (panelId === 'newsletter') carregarNewsletter();
    if (panelId === 'publicacoes') carregarPublicacoes();
  }

  function setButtonLoading(form, isLoading) {
    const btn = form.querySelector('button[type="submit"]');
    if (!btn) return;
    if (isLoading) {
      btn.dataset.originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.style.opacity = '0.7';
      btn.innerHTML = '<div class="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2 align-middle"></div><span class="align-middle">A aguardar...</span>';
    } else {
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.innerHTML = btn.dataset.originalHtml;
    }
  }

  // Removido showPanel daqui

  // --- MÓDULOS DE FETCH ---
  const headerComum = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };

  async function fetchData(endpoint, tableId, renderCallback) {
    try {
      const res = await fetch(`http://localhost:3333${endpoint}`, { headers: headerComum });
      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('backoffice_token');
        window.location.href = '/backoffice/login';
        return;
      }
      const data = await res.json();
      renderCallback(data, document.getElementById(tableId));
    } catch (err) {
      console.error(`Erro ao buscar ${endpoint}`, err);
    }
  }

  // 1. USUÁRIOS
  function carregarUsuarios() {
    fetchData('/backoffice/usuarios', 'tabelaUsuarios', (dados, tbody) => {
      tbody.innerHTML = '';
      dados.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap"><div class="text-sm font-medium text-gray-900">${item.nome}</div><div class="text-sm text-gray-500">${item.email}</div></td>
          <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.perfil === 'ADMIN' || item.perfil === 'SUPER_ADMIN' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}">${item.perfil}</span></td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${new Date(item.criadoEm).toLocaleDateString('pt-BR')}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
            <select onchange="alterarPerfil('${item.id}', this.value)" class="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm sm:text-sm">
              <option value="USUARIO" ${item.perfil === 'USUARIO' ? 'selected' : ''}>Usuário</option>
              <option value="ADMIN" ${item.perfil === 'ADMIN' ? 'selected' : ''}>Admin</option>
            </select>
          </td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  // 2. BANNERS
  let bannersData = [];
  function carregarBanners() {
    fetchData('/backoffice/banners', 'tabelaBanners', (dados, tbody) => {
      bannersData = dados;
      tbody.innerHTML = '';
      dados.forEach(item => {
        const imagemSrc = item.imagemUrl ? `http://localhost:3333${item.imagemUrl}` : '';
        const imgTag = imagemSrc ? `<img src="${imagemSrc}" alt="Banner" class="h-12 w-24 object-cover rounded shadow-sm border border-gray-200">` : '<span class="text-xs text-gray-400">Sem imagem</span>';
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-bold">${item.ordem}</td>
          <td class="px-6 py-4 whitespace-nowrap">${imgTag}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-[250px] truncate" title="${item.titulo}">${item.titulo}</td>
          <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs font-semibold rounded-full ${item.ativo ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">${item.ativo ? 'Ativo' : 'Inativo'}</span></td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4"><span class="text-blue-600 hover:text-blue-900 cursor-pointer" onclick="editarBanner(${item.id})">Editar</span><span class="text-red-600 hover:text-red-900 cursor-pointer font-bold" onclick="deletarBanner(${item.id})">Excluir</span></td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  // 3. SERVIÇOS
  let servicosData = [];
  function carregarServicos() {
    fetchData('/backoffice/servicos', 'tabelaServicos', (dados, tbody) => {
      servicosData = dados;
      tbody.innerHTML = '';
      dados.forEach(item => {
        const imgTag = item.iconeUrl ? `<img src="http://localhost:3333${item.iconeUrl}" class="h-12 w-16 object-cover rounded shadow-sm border border-gray-200">` : '<span class="text-xs text-gray-400">S/ Imagem</span>';
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap">${imgTag}</td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm font-bold text-gray-900">${item.titulo}</div>
            <div class="text-xs text-gray-500">${item.area || 'Outras Áreas'}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs font-semibold rounded-full ${item.ativo ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">${item.ativo ? 'Ativo' : 'Inativo'}</span></td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4"><span class="text-blue-600 hover:text-blue-900 cursor-pointer" onclick="editarServico(${item.id})">Editar</span><span class="text-red-600 hover:text-red-900 cursor-pointer font-bold" onclick="deletarServico(${item.id})">Excluir</span></td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  // 3.5 CURSOS
  let cursosData = [];
  function carregarCursos() {
    fetchData('/backoffice/cursos', 'tabelaCursos', (dados, tbody) => {
      cursosData = dados;
      tbody.innerHTML = '';
      dados.forEach(item => {
        const imgTag = item.imagemUrl ? `<img src="http://localhost:3333${item.imagemUrl}" class="h-12 w-16 object-cover rounded shadow-sm border border-gray-200">` : '<span class="text-xs text-gray-400">S/ Imagem</span>';
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap">${imgTag}</td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm font-bold text-gray-900">${item.titulo}</div>
            <div class="text-xs text-gray-500">${item.categoria}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-xs text-gray-500">
            <div>${item.cargaHoraria}</div>
            <div>${item.modalidade}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs font-semibold rounded-full ${item.ativo ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">${item.ativo ? 'Ativo' : 'Inativo'}</span></td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4"><span class="text-blue-600 hover:text-blue-900 cursor-pointer" onclick="editarCurso(${item.id})">Editar</span><span class="text-red-600 hover:text-red-900 cursor-pointer font-bold" onclick="deletarCurso(${item.id})">Excluir</span></td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  // 3.8 PARCEIROS INSTITUCIONAIS
  let parceirosInstitucionaisData = [];
  function carregarParceirosInstitucionais() {
    fetchData('/backoffice/parceiros-institucionais', 'tabelaParceirosInstitucionais', (dados, tbody) => {
      parceirosInstitucionaisData = dados;
      tbody.innerHTML = '';
      if (!dados || dados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="px-6 py-8 text-center text-gray-400">Nenhum parceiro registado ainda.</td></tr>';
        return;
      }
      dados.forEach(item => {
        let imgTag = '<span class="text-xs text-gray-400">S/ Imagem</span>';
        if (item.imagemUrl) {
          const src = item.imagemUrl.startsWith('http') ? item.imagemUrl : `http://localhost:3333${item.imagemUrl}`;
          imgTag = `<img src="${src}" class="h-12 w-12 object-cover rounded-[12px] shadow-sm border border-gray-200">`;
        }

        const tagsHtml = (item.tags || '')
          .split(',')
          .map(t => t.trim())
          .filter(Boolean)
          .map(t => `<span class="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full font-semibold mr-1">${t}</span>`)
          .join('') || '<span class="text-xs text-gray-400">-</span>';

        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap">${imgTag}</td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm font-bold text-gray-900">${item.nome}</div>
            <div class="text-xs text-gray-500">${item.categoria || 'Universidades & Academia'}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">${tagsHtml}</td>
          <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs font-semibold rounded-full ${item.ativo ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">${item.ativo ? 'Ativo' : 'Inativo'}</span></td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
            <span class="text-blue-600 hover:text-blue-900 cursor-pointer font-bold" onclick="editarParceiroInstitucional(${item.id})">Editar</span>
            <span class="text-red-600 hover:text-red-900 cursor-pointer font-bold" onclick="deletarParceiroInstitucional(${item.id})">Excluir</span>
          </td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  // 4. INSCRIÇÕES
  let inscricoesData = [];
  const escHtml = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function renderInscricoes() {
    const tbody = document.getElementById('tabelaInscricoes');
    const st = document.getElementById('filtroInscStatus').value;
    const q = document.getElementById('filtroInscBusca').value.trim().toLowerCase();
    const lista = inscricoesData.filter((i) => (!st || i.status === st) && (!q || [i.nome, i.email, i.curso].some((v) => String(v || '').toLowerCase().includes(q))));
    tbody.innerHTML = lista.length ? '' : '<tr><td colspan="5" class="px-6 py-8 text-center text-sm text-gray-500">Nenhuma inscrição encontrada.</td></tr>';
    lista.forEach((item) => {
      const tr = document.createElement('tr');
      tr.className = 'insc-row-click';
      tr.tabIndex = 0;
      tr.setAttribute('role', 'button');
      tr.setAttribute('aria-label', `Ver detalhes da inscrição de ${item.nome}`);
      // Clicar no seletor de estado não deve abrir o painel.
      tr.addEventListener('click', (e) => { if (!e.target.closest('select, a, button')) abrirInscricao(item.id); });
      tr.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === tr) { e.preventDefault(); abrirInscricao(item.id); } });
      let statusColor = 'bg-yellow-100 text-yellow-800';
      if (item.status === 'APROVADO') statusColor = 'bg-green-100 text-green-800';
      if (item.status === 'REJEITADO') statusColor = 'bg-red-100 text-red-800';
      const perfil = [item.provincia, item.habilitacoes, item.situacao, item.empresa].filter(Boolean).map(escHtml).join(' · ');
      const data = item.criadoEm ? new Date(item.criadoEm).toLocaleDateString('pt-PT') : '';
      const tel = item.telefone ? `<div class="text-sm text-gray-500">${escHtml(item.telefone)}</div>` : '';
      tr.innerHTML = `
        <td class="px-6 py-4"><div class="text-sm font-medium text-gray-900">${escHtml(item.nome)}</div><div class="text-sm text-gray-500">${escHtml(item.email)}</div>${tel}<div class="text-xs text-gray-400">${data}</div></td>
        <td class="px-6 py-4 text-sm text-gray-900">${escHtml(item.curso)}</td>
        <td class="px-6 py-4 text-xs text-gray-600 max-w-xs">${perfil || '<span class="text-gray-400">—</span>'}${item.origem ? `<div class="text-gray-400 mt-1">Origem: ${escHtml(item.origem)}</div>` : ''}${item.mensagem ? `<div class="mt-1 italic text-gray-500">“${escHtml(item.mensagem)}”</div>` : ''}</td>
        <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs font-semibold rounded-full ${statusColor}">${item.status}</span></td>
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
          <select onchange="alterarStatusInscricao('${item.id}', this.value)" class="mt-1 block w-full py-1.5 px-3 border border-gray-300 bg-white rounded-md shadow-sm sm:text-sm">
            <option value="PENDENTE" ${item.status === 'PENDENTE' ? 'selected' : ''}>Pendente</option>
            <option value="APROVADO" ${item.status === 'APROVADO' ? 'selected' : ''}>Aprovar</option>
            <option value="REJEITADO" ${item.status === 'REJEITADO' ? 'selected' : ''}>Rejeitar</option>
          </select>
        </td>`;
      tbody.appendChild(tr);
    });
  }
  function carregarInscricoes() {
    fetchData('/backoffice/inscricoes', 'tabelaInscricoes', (dados) => {
      inscricoesData = dados;
      renderInscricoes();
      if (inscricaoAbertaId != null) abrirInscricao(inscricaoAbertaId); // atualiza o painel após mudar o estado
    });
  }

  // --- Painel lateral com os detalhes da inscrição ---
  let inscricaoAbertaId = null;
  let inscPainel = null;
  const inscCSS = `
    .insc-row-click { cursor: pointer; transition: background-color .15s; }
    .insc-row-click:hover, .insc-row-click:focus-visible { background: #f1f7fd; outline: none; }
    .insd-overlay { position: fixed; inset: 0; z-index: 9998; background: rgba(7,21,38,.45); opacity: 0; pointer-events: none; transition: opacity .2s; }
    .insd-overlay.is-open { opacity: 1; pointer-events: auto; }
    .insd-panel { position: fixed; top: 0; right: 0; bottom: 0; z-index: 9999; width: min(560px, 100%); display: flex; flex-direction: column; background: #fff; box-shadow: -20px 0 50px rgba(0,0,0,.2); transform: translateX(100%); transition: transform .28s cubic-bezier(.22,1,.36,1); }
    .insd-overlay.is-open .insd-panel { transform: none; }
    .insd-head { display: flex; gap: .9rem; align-items: center; padding: 1.25rem 1.5rem; color: #fff; background: linear-gradient(135deg,#0b1f3a,#024792); }
    .insd-avatar { display: grid; place-items: center; flex: none; width: 3rem; height: 3rem; border-radius: 50%; background: rgba(255,255,255,.18); font-weight: 800; }
    .insd-head h2 { margin: 0; font-size: 1.1rem; font-weight: 800; line-height: 1.2; }
    .insd-head small { opacity: .8; }
    .insd-close { margin-left: auto; display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border: 0; border-radius: 50%; color: #fff; background: rgba(255,255,255,.15); cursor: pointer; }
    .insd-body { flex: 1; overflow-y: auto; padding: 1.25rem 1.5rem; display: grid; gap: 1.25rem; align-content: start; }
    .insd-sec h3 { margin: 0 0 .6rem; font-size: .72rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #6b7a8c; }
    .insd-card { display: grid; gap: .1rem; padding: .25rem 1rem; border: 1px solid #e3e9f0; border-radius: .9rem; }
    .insd-row { display: flex; justify-content: space-between; gap: 1rem; padding: .65rem 0; border-bottom: 1px solid #eef2f6; font-size: .9rem; }
    .insd-row:last-child { border-bottom: 0; }
    .insd-row span:first-child { color: #6b7a8c; flex: none; }
    .insd-row strong { text-align: right; color: #0b1f3a; font-weight: 600; word-break: break-word; }
    .insd-row a { color: #024792; text-decoration: underline; }
    .insd-msg { padding: .9rem 1rem; border-radius: .9rem; background: #f3f7fb; font-size: .92rem; line-height: 1.55; color: #3d5166; white-space: pre-wrap; }
    .insd-actions { display: flex; flex-wrap: wrap; gap: .6rem; }
    .insd-btn { display: inline-flex; align-items: center; gap: .4rem; padding: .6rem 1rem; border-radius: 999px; border: 1.5px solid #d3dce6; font-weight: 700; font-size: .88rem; color: #0b1f3a; text-decoration: none; background: #fff; }
    .insd-btn:hover { background: #eef3f8; }
    .insd-btn.wa { background: #25d366; border-color: #25d366; color: #fff; }
    .insd-btn.wa:hover { background: #1ebd5a; }
    .insd-btn .material-symbols-outlined { font-size: 1.15rem; }
    .insd-foot { padding: 1rem 1.5rem 1.25rem; border-top: 1px solid #e3e9f0; display: grid; gap: .4rem; }
    .insd-foot label { font-size: .8rem; font-weight: 700; color: #3d5166; }
    .insd-foot select { padding: .6rem .8rem; border: 1px solid #cbd5e1; border-radius: .6rem; background: #fff; }
    .insd-badge { display: inline-block; padding: .15rem .6rem; border-radius: 999px; font-size: .72rem; font-weight: 800; background: rgba(255,255,255,.2); }
  `;
  function garantirPainelInscricao() {
    if (inscPainel) return;
    const st = document.createElement('style'); st.textContent = inscCSS; document.head.appendChild(st);
    inscPainel = document.createElement('div');
    inscPainel.className = 'insd-overlay';
    inscPainel.setAttribute('aria-hidden', 'true');
    inscPainel.innerHTML = '<aside class="insd-panel" role="dialog" aria-modal="true" aria-labelledby="insdNome"></aside>';
    document.body.appendChild(inscPainel);
    inscPainel.addEventListener('click', (e) => { if (e.target === inscPainel || e.target.closest('[data-insd-close]')) fecharInscricao(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && inscPainel.classList.contains('is-open')) fecharInscricao(); });
  }
  window.fecharInscricao = function () {
    if (!inscPainel) return;
    inscPainel.classList.remove('is-open');
    inscPainel.setAttribute('aria-hidden', 'true');
    inscricaoAbertaId = null;
  };
  window.abrirInscricao = function (id) {
    const i = inscricoesData.find((x) => String(x.id) === String(id));
    if (!i) return;
    garantirPainelInscricao();
    inscricaoAbertaId = i.id;
    const row = (k, v) => (v ? `<div class="insd-row"><span>${k}</span><strong>${v}</strong></div>` : '');
    const dt = i.criadoEm ? new Date(i.criadoEm) : null;
    const dataTxt = dt ? dt.toLocaleDateString('pt-PT') + ' às ' + dt.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }) : '';
    const iniciais = String(i.nome || '?').trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
    let digitos = String(i.telefone || '').replace(/\D/g, '');
    if (digitos.length === 9) digitos = '244' + digitos;
    const estados = { PENDENTE: 'Pendente', APROVADO: 'Aprovado', REJEITADO: 'Rejeitado' };
    const assunto = encodeURIComponent('Inscrição - ' + (i.curso || ''));
    const msgWa = encodeURIComponent(`Olá ${String(i.nome || '').split(' ')[0]}, recebemos a sua inscrição em "${i.curso}". `);
    inscPainel.querySelector('.insd-panel').innerHTML = `
      <header class="insd-head">
        <div class="insd-avatar" aria-hidden="true">${escHtml(iniciais)}</div>
        <div><h2 id="insdNome">${escHtml(i.nome)}</h2><small>Inscrição #${i.id}${dataTxt ? ' · ' + dataTxt : ''}</small></div>
        <button type="button" class="insd-close" data-insd-close aria-label="Fechar"><span class="material-symbols-outlined">close</span></button>
      </header>
      <div class="insd-body">
        <div class="insd-sec"><h3>Curso</h3><div class="insd-card">${row('Curso', escHtml(i.curso))}${row('Estado', `<span>${escHtml(estados[i.status] || i.status)}</span>`)}</div></div>
        <div class="insd-sec"><h3>Contacto</h3><div class="insd-card">
          ${row('E-mail', `<a href="mailto:${escHtml(i.email)}">${escHtml(i.email)}</a>`)}
          ${row('Telefone', i.telefone ? `<a href="tel:+${digitos}">${escHtml(i.telefone)}</a>` : '')}
        </div>
        <div class="insd-actions" style="margin-top:.7rem">
          ${digitos ? `<a class="insd-btn wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/${digitos}?text=${msgWa}"><span class="material-symbols-outlined">chat</span>WhatsApp</a>` : ''}
          <a class="insd-btn" href="mailto:${escHtml(i.email)}?subject=${assunto}"><span class="material-symbols-outlined">mail</span>Enviar e-mail</a>
        </div></div>
        <div class="insd-sec"><h3>Perfil</h3><div class="insd-card">
          ${row('Província', escHtml(i.provincia))}${row('Habilitações', escHtml(i.habilitacoes))}${row('Situação', escHtml(i.situacao))}${row('Empresa / instituição', escHtml(i.empresa))}${row('Como soube', escHtml(i.origem))}
          ${(i.provincia || i.habilitacoes || i.situacao || i.empresa || i.origem) ? '' : '<div class="insd-row"><span>Sem dados de perfil (inscrição anterior ao novo formulário).</span></div>'}
        </div></div>
        ${i.mensagem ? `<div class="insd-sec"><h3>Observações do candidato</h3><div class="insd-msg">${escHtml(i.mensagem)}</div></div>` : ''}
        <div class="insd-sec"><h3>Privacidade</h3><div class="insd-card">${row('Consentimento', i.consentimento ? 'Aceitou o uso dos dados para contacto' : 'Não registado')}</div></div>
      </div>
      <footer class="insd-foot">
        <label for="insdStatus">Alterar estado da inscrição</label>
        <select id="insdStatus" onchange="alterarStatusInscricao('${i.id}', this.value)">
          ${Object.entries(estados).map(([v, t]) => `<option value="${v}" ${i.status === v ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
      </footer>`;
    inscPainel.classList.add('is-open');
    inscPainel.setAttribute('aria-hidden', 'false');
    const fechar = inscPainel.querySelector('[data-insd-close]'); if (fechar) fechar.focus();
  };
  document.getElementById('filtroInscStatus').addEventListener('change', renderInscricoes);
  document.getElementById('filtroInscBusca').addEventListener('input', renderInscricoes);

  // 5. CONSULTORIAS
  function carregarConsultorias() {
    fetchData('/backoffice/consultorias', 'tabelaConsultorias', (dados, tbody) => {
      tbody.innerHTML = '';
      dados.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap"><div class="text-sm font-medium text-gray-900">${item.nomeEmpresa}</div><div class="text-sm text-gray-500">${item.nomeContato} (${item.email})</div></td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">${item.necessidade}</td>
          <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs font-semibold rounded-full bg-blue-100 text-blue-800">${item.status}</span></td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  // 6. PARCEIROS
  function carregarParceiros() {
    fetchData('/backoffice/parceiros', 'tabelaParceiros', (dados, tbody) => {
      tbody.innerHTML = '';
      dados.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap"><div class="text-sm font-medium text-gray-900">${item.nomeEmpresa}</div><div class="text-sm text-gray-500">${item.email}</div></td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${item.setor}</td>
          <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs font-semibold rounded-full bg-gray-100 text-gray-800">${item.status}</span></td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  // 7. NEWSLETTER
  function carregarNewsletter() {
    fetchData('/backoffice/newsletter', 'tabelaNewsletter', (dados, tbody) => {
      tbody.innerHTML = '';
      dados.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${item.email}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${new Date(item.criadoEm).toLocaleDateString('pt-BR')}</td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  // 8. PUBLICAÇÕES
  let publicacoesData = [];
  function carregarPublicacoes() {
    fetchData('/backoffice/publicacoes', 'tabelaPublicacoes', (dados, tbody) => {
      publicacoesData = dados || [];
      tbody.innerHTML = '';
      if (!dados || dados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="px-6 py-8 text-center text-gray-400">Nenhuma publicação registada ainda.</td></tr>';
        return;
      }
      dados.forEach(item => {
        let imgTag = '<span class="text-xs text-gray-400">S/ Capa</span>';
        if (item.imagemCapaUrl) {
          const src = item.imagemCapaUrl.startsWith('http') ? item.imagemCapaUrl : `http://localhost:3333${item.imagemCapaUrl}`;
          imgTag = `<img src="${src}" class="h-12 w-12 object-cover rounded-xl shadow-sm border border-gray-200">`;
        }

        let statusClass = 'bg-gray-100 text-gray-800';
        if (item.status === 'PUBLICADO') statusClass = 'bg-green-100 text-green-800';
        else if (item.status === 'RASCUNHO') statusClass = 'bg-amber-100 text-amber-800';
        else if (item.status === 'AGENDADO') statusClass = 'bg-blue-100 text-blue-800';

        const docsCount = item.documentos ? item.documentos.length : 0;
        const vistas = item._count?.visualizacoes ?? 0;
        const downloads = item._count?.downloads ?? 0;

        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="flex items-center gap-3">
              ${imgTag}
              <div>
                <div class="text-sm font-bold text-gray-900 max-w-xs truncate" title="${item.titulo}">${item.titulo}</div>
                <div class="text-xs text-gray-500">${item.autor ? `Por ${item.autor} · ` : ''}${new Date(item.atualizadoEm || item.criadoEm).toLocaleDateString('pt-BR')}</div>
              </div>
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">${item.categoria}</span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="px-2.5 py-1 inline-flex text-xs font-semibold rounded-full ${statusClass}">${item.status}</span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-xs text-gray-600">
            <div class="flex items-center gap-1"><span class="material-symbols-outlined align-middle" style="font-size:16px">visibility</span> ${vistas} views</div>
            <div class="flex items-center gap-1"><span class="material-symbols-outlined align-middle" style="font-size:16px">download</span> ${downloads} downloads (${docsCount} pdf)</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
            <span class="text-blue-600 hover:text-blue-900 cursor-pointer font-bold" onclick="editarPublicacao(${item.id})">Editar</span>
            ${item.status === 'PUBLICADO' ? `<a href="/noticias/${item.slug}" target="_blank" class="text-emerald-600 hover:text-emerald-900 font-bold">Ver</a>` : ''}
            <span class="text-red-600 hover:text-red-900 cursor-pointer font-bold" onclick="deletarPublicacao(${item.id})">Excluir</span>
          </td>
        `;
        tbody.appendChild(tr);
      });
    });

    carregarAnalyticsPublicacoes();
  }

  async function carregarAnalyticsPublicacoes() {
    try {
      const res = await fetch('http://localhost:3333/backoffice/publicacoes-analytics', { headers: headerComum });
      if (res.ok) {
        const data = await res.json();
        const elTotal = document.getElementById('metricPublicacoes');
        const elVis = document.getElementById('metricVisualizacoes');
        const elDown = document.getElementById('metricDownloads');
        const elTaxa = document.getElementById('metricTaxaDownload');
        if (elTotal) elTotal.textContent = data.totalPublicacoes ?? 0;
        if (elVis) elVis.textContent = data.visualizacoes ?? 0;
        if (elDown) elDown.textContent = data.downloads ?? 0;
        if (elTaxa) elTaxa.textContent = `${data.taxaDownload ?? 0}%`;
      }
    } catch (err) {
      console.error('Erro ao buscar métricas de publicações', err);
    }
  }

  // --- ACTIONS ---
  window.alterarPerfil = async function (idUsuario, novoPerfil) {
    if (!confirm(`Tem certeza que deseja mudar este usuário para ${novoPerfil}?`)) {
      carregarUsuarios(); // Reverte
      return;
    }
    try {
      const res = await fetch(`http://localhost:3333/backoffice/usuarios/${idUsuario}/perfil`, {
        method: 'PATCH',
        headers: headerComum,
        body: JSON.stringify({ novoPerfil })
      });
      if (res.ok) {
        alert('Perfil alterado!');
        carregarUsuarios();
      } else {
        alert('Erro ao alterar perfil');
      }
    } catch (e) {
      alert('Erro de conexão');
    }
  }

  window.alterarStatusInscricao = async function (idInscricao, novoStatus) {
    if (!confirm(`Tem certeza que deseja marcar esta inscrição como ${novoStatus}?`)) {
      carregarInscricoes(); // Reverte
      return;
    }
    try {
      const res = await fetch(`http://localhost:3333/backoffice/inscricoes/${idInscricao}/status`, {
        method: 'PATCH',
        headers: headerComum,
        body: JSON.stringify({ status: novoStatus })
      });
      if (res.ok) {
        alert(`Inscrição ${novoStatus.toLowerCase()}!`);
        carregarInscricoes();
      } else {
        alert('Erro ao alterar status');
      }
    } catch (e) {
      alert('Erro de conexão');
    }
  }

  // --- MODAL BANNER ---
  window.criarBanner = function () {
    document.getElementById('bannerId').value = '';
    document.getElementById('bannerImagem').required = true;
    document.getElementById('modalBanner').classList.remove('hidden');
  }

  window.editarBanner = function (id) {
    const banner = bannersData.find(b => b.id === id);
    if (!banner) return;
    document.getElementById('bannerId').value = banner.id;
    document.getElementById('bannerTitulo').value = banner.titulo;
    document.getElementById('bannerTituloDestaque').value = banner.tituloDestaque || '';
    document.getElementById('bannerDescricao').value = banner.descricao || '';
    document.getElementById('bannerOrdem').value = banner.ordem || 1;
    document.getElementById('bannerImagem').required = false; // Não é obrigatório alterar a imagem
    document.getElementById('modalBanner').classList.remove('hidden');
  }

  window.fecharModalBanner = function () {
    document.getElementById('modalBanner').classList.add('hidden');
    document.getElementById('formBanner').reset();
    const previewContainer = document.getElementById('bannerPreviewContainer');
    if (previewContainer) previewContainer.classList.add('hidden');
  }

  document.getElementById('formBanner').addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = document.getElementById('bannerTitulo').value;
    const tituloDestaque = document.getElementById('bannerTituloDestaque').value;
    const descricao = document.getElementById('bannerDescricao').value;
    const ordem = document.getElementById('bannerOrdem').value;
    const fileInput = document.getElementById('bannerImagem');
    const formData = new FormData();

    formData.append('titulo', titulo);
    if (tituloDestaque) formData.append('tituloDestaque', tituloDestaque);
    if (descricao) formData.append('descricao', descricao);
    formData.append('ativo', 'true');
    formData.append('ordem', ordem);
    if (fileInput.files[0]) {
      formData.append('imagem', fileInput.files[0]);
    }

    const bannerId = document.getElementById('bannerId').value;

    setButtonLoading(document.getElementById('formBanner'), true);
    try {
      let url = 'http://localhost:3333/backoffice/banners';
      let method = 'POST';

      if (bannerId) {
        url = `http://localhost:3333/backoffice/banners/${bannerId}`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method: method,
        headers: { 'Authorization': `Bearer ${token}` }, // NOTA: O FormData define automaticamente o Content-Type para multipart
        body: formData
      });
      if (res.ok) {
        alert('Banner salvo com sucesso!');
        fecharModalBanner();
        carregarBanners();
      } else {
        alert('Erro ao salvar banner');
      }
    } catch (e) { alert('Erro ao salvar: ' + e.message); }
    finally { setButtonLoading(document.getElementById('formBanner'), false); }
  });

  // --- Detalhes do curso: conversão texto <-> JSON ---
  const linhas = (id) => document.getElementById(id).value.split('\n').map(l => l.trim()).filter(Boolean);
  function modulosParaTexto(mods) {
    return (mods || []).map(m => `# ${m.t}${m.d ? ' | ' + m.d : ''}\n` + (m.topicos || []).map(t => `- ${t}`).join('\n')).join('\n\n');
  }
  function textoParaModulos(txt) {
    const mods = [];
    txt.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
      if (l.startsWith('#')) {
        const [t, ...d] = l.replace(/^#\s*/, '').split('|');
        mods.push({ t: t.trim(), d: d.join('|').trim(), topicos: [] });
      } else if (mods.length) {
        mods[mods.length - 1].topicos.push(l.replace(/^[-•*]\s*/, ''));
      }
    });
    return mods.filter(m => m.t);
  }
  function lerDetalhes(p = 'servico') {
    const d = {};
    const resumo = document.getElementById(p + 'Resumo').value.trim();
    if (resumo) d.resumo = resumo;
    const publico = linhas(p + 'Publico'); if (publico.length) d.publico = publico;
    const resultados = linhas(p + 'Resultados'); if (resultados.length) d.resultados = resultados;
    const modulos = textoParaModulos(document.getElementById(p + 'Modulos').value); if (modulos.length) d.modulos = modulos;
    const saidas = linhas(p + 'Saidas'); if (saidas.length) d.saidas = saidas;
    const faq = linhas(p + 'Faq').map(l => l.split('|')).filter(p => p.length >= 2).map(p => [p[0].trim(), p.slice(1).join('|').trim()]);
    if (faq.length) d.faq = faq;
    return Object.keys(d).length ? d : null;
  }
  // Conteúdo padrão que o site mostra quando o banco não tem detalhes (js/curso-content.js).
  const normTitulo = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  function descLimpa(desc, titulo) {
    let t = String(desc || '').trim();
    const h = Math.floor(t.length / 2);
    if (t.length > 6 && t.slice(0, h).trim() === t.slice(h).trim()) t = t.slice(0, h).trim();
    return normTitulo(t) === normTitulo(titulo) ? '' : t;
  }
  function padroesDoCurso(item) {
    const base = window.CURSO_DEFAULT || {};
    const esp = (window.CURSO_CONTEUDO || {})[normTitulo(item && item.titulo)] || {};
    const m = { ...base, ...esp };
    if (!m.resumo && item) m.resumo = descLimpa(item.descricao, item.titulo);
    return m;
  }
  function preencherDetalhes(d, p = 'servico', item = null) {
    // Campo guardado no banco tem prioridade; vazio -> mostra o padrão do site para editar.
    const pad = item ? padroesDoCurso(item) : {};
    const v = (k) => (d && d[k] != null ? d[k] : pad[k]);
    document.getElementById(p + 'Resumo').value = v('resumo') || '';
    document.getElementById(p + 'Publico').value = (v('publico') || []).join('\n');
    document.getElementById(p + 'Resultados').value = (v('resultados') || []).join('\n');
    document.getElementById(p + 'Modulos').value = modulosParaTexto(v('modulos'));
    document.getElementById(p + 'Saidas').value = (v('saidas') || []).join('\n');
    document.getElementById(p + 'Faq').value = (v('faq') || []).map((q) => q.join(' | ')).join('\n');
  }

  // --- MODAL SERVIÇO ---
  window.criarServico = function () {
    document.getElementById('servicoId').value = '';
    document.getElementById('servicoImagem').required = true;
    document.getElementById('modalServico').classList.remove('hidden');
    document.getElementById('servicoPreviewContainer').classList.add('hidden');
    document.getElementById('formServico').reset();
    preencherDetalhes(null);
  }

  window.editarServico = function (id) {
    const servico = servicosData.find(s => s.id === id);
    if (!servico) return;
    document.getElementById('servicoId').value = servico.id;
    document.getElementById('servicoTitulo').value = servico.titulo;
    document.getElementById('servicoArea').value = servico.area || '';
    document.getElementById('servicoDescricao').value = servico.descricao;
    document.getElementById('servicoAtivo').checked = servico.ativo;
    document.getElementById('servicoImagem').required = false;
    preencherDetalhes(servico.detalhes, 'servico', servico);

    if (servico.iconeUrl) {
      document.getElementById('servicoPreview').src = `http://localhost:3333${servico.iconeUrl}`;
      document.getElementById('servicoPreviewContainer').classList.remove('hidden');
    }
    document.getElementById('modalServico').classList.remove('hidden');
  }
  window.fecharModalServico = function () {
    document.getElementById('modalServico').classList.add('hidden');
    document.getElementById('formServico').reset();
  }

  document.getElementById('formServico').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('servicoId').value;
    const titulo = document.getElementById('servicoTitulo').value;
    const area = document.getElementById('servicoArea').value;
    const descricao = document.getElementById('servicoDescricao').value;
    const ativo = document.getElementById('servicoAtivo').checked;
    const fileInput = document.getElementById('servicoImagem');

    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('area', area);
    formData.append('descricao', descricao);
    formData.append('ativo', ativo);
    formData.append('detalhes', JSON.stringify(lerDetalhes()));
    if (fileInput.files[0]) {
      formData.append('imagem', fileInput.files[0]);
    }

    let url = 'http://localhost:3333/backoffice/servicos';
    let method = 'POST';
    if (id) {
      url = `${url}/${id}`;
      method = 'PUT';
    }

    setButtonLoading(document.getElementById('formServico'), true);
    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        alert(`Serviço ${id ? 'atualizado' : 'criado'} com sucesso!`);
        fecharModalServico();
        carregarServicos();
      } else {
        alert('Erro ao salvar serviço');
      }
    } catch (e) { alert('Erro ao salvar: ' + e.message); }
    finally { setButtonLoading(document.getElementById('formServico'), false); }
  });

  // --- MODAL CURSO ---
  window.criarCurso = function () {
    document.getElementById('cursoId').value = '';
    document.getElementById('cursoImagem').required = true;
    document.getElementById('modalCurso').classList.remove('hidden');
    document.getElementById('cursoPreviewContainer').classList.add('hidden');
    document.getElementById('formCurso').reset();
    preencherDetalhes(null, 'curso');
  }

  window.editarCurso = function (id) {
    const curso = cursosData.find(c => c.id === id);
    if (!curso) return;
    document.getElementById('cursoId').value = curso.id;
    document.getElementById('cursoTitulo').value = curso.titulo;
    document.getElementById('cursoCategoria').value = curso.categoria;
    document.getElementById('cursoDescricao').value = curso.descricao;
    document.getElementById('cursoCargaHoraria').value = curso.cargaHoraria;
    document.getElementById('cursoModalidade').value = curso.modalidade;
    document.getElementById('cursoCertificadora').value = curso.certificadora;
    document.getElementById('cursoAtivo').checked = curso.ativo;
    document.getElementById('cursoImagem').required = false;
    preencherDetalhes(curso.detalhes, 'curso', curso);

    if (curso.imagemUrl) {
      document.getElementById('cursoPreview').src = `http://localhost:3333${curso.imagemUrl}`;
      document.getElementById('cursoPreviewContainer').classList.remove('hidden');
    }
    document.getElementById('modalCurso').classList.remove('hidden');
  }

  window.fecharModalCurso = function () {
    document.getElementById('modalCurso').classList.add('hidden');
    document.getElementById('formCurso').reset();
  }

  document.getElementById('formCurso').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('cursoId').value;
    const formData = new FormData();
    formData.append('titulo', document.getElementById('cursoTitulo').value);
    formData.append('categoria', document.getElementById('cursoCategoria').value);
    formData.append('descricao', document.getElementById('cursoDescricao').value);
    formData.append('cargaHoraria', document.getElementById('cursoCargaHoraria').value);
    formData.append('modalidade', document.getElementById('cursoModalidade').value);
    formData.append('certificadora', document.getElementById('cursoCertificadora').value);
    formData.append('ativo', document.getElementById('cursoAtivo').checked);
    formData.append('detalhes', JSON.stringify(lerDetalhes('curso')));

    const fileInput = document.getElementById('cursoImagem');
    if (fileInput.files[0]) formData.append('imagemUrl', fileInput.files[0]);

    let url = 'http://localhost:3333/backoffice/cursos';
    let method = 'POST';
    if (id) {
      url = `${url}/${id}`;
      method = 'PUT';
    }

    setButtonLoading(document.getElementById('formCurso'), true);
    try {
      const res = await fetch(url, { method, headers: { 'Authorization': `Bearer ${token}` }, body: formData });
      if (res.ok) {
        alert(`Curso ${id ? 'atualizado' : 'criado'} com sucesso!`);
        fecharModalCurso();
        carregarCursos();
      } else alert('Erro ao salvar curso');
    } catch (e) { alert('Erro: ' + e.message); }
    finally { setButtonLoading(document.getElementById('formCurso'), false); }
  });

  // --- PARCEIROS INSTITUCIONAIS MODAL HANDLERS ---
  window.criarParceiroInstitucional = function () {
    document.getElementById('modalParceiroInstitucionalTitulo').textContent = 'Novo Parceiro Institucional';
    document.getElementById('parceiroInstitucionalId').value = '';
    document.getElementById('formParceiroInstitucional').reset();
    document.getElementById('parceiroAtivo').checked = true;
    document.getElementById('parceiroOrdem').value = 0;
    document.getElementById('parceiroPreview').src = '';
    document.getElementById('parceiroPreviewContainer').classList.add('hidden');
    document.getElementById('modalParceiroInstitucional').classList.remove('hidden');
  };

  window.editarParceiroInstitucional = function (id) {
    const parceiro = parceirosInstitucionaisData.find(p => p.id === id);
    if (!parceiro) return;
    document.getElementById('modalParceiroInstitucionalTitulo').textContent = 'Editar Parceiro Institucional';
    document.getElementById('parceiroInstitucionalId').value = parceiro.id;
    document.getElementById('parceiroNome').value = parceiro.nome || '';
    document.getElementById('parceiroCategoria').value = parceiro.categoria || 'Universidades & Academia';
    document.getElementById('parceiroTags').value = parceiro.tags || '';
    document.getElementById('parceiroOrdem').value = parceiro.ordem !== undefined ? parceiro.ordem : 0;
    document.getElementById('parceiroDescricao').value = parceiro.descricao || '';
    document.getElementById('parceiroAtivo').checked = parceiro.ativo !== false;

    if (parceiro.imagemUrl) {
      const src = parceiro.imagemUrl.startsWith('http') ? parceiro.imagemUrl : `http://localhost:3333${parceiro.imagemUrl}`;
      document.getElementById('parceiroPreview').src = src;
      document.getElementById('parceiroPreviewContainer').classList.remove('hidden');
    } else {
      document.getElementById('parceiroPreview').src = '';
      document.getElementById('parceiroPreviewContainer').classList.add('hidden');
    }
    document.getElementById('modalParceiroInstitucional').classList.remove('hidden');
  };

  window.fecharModalParceiroInstitucional = function () {
    document.getElementById('modalParceiroInstitucional').classList.add('hidden');
    document.getElementById('formParceiroInstitucional').reset();
  };

  window.deletarBanner = async function (id) {
    const item = bannersData.find((b) => b.id === id);
    if (!confirm(`Excluir o banner "${item ? item.titulo : ''}"? Esta ação não pode ser desfeita.`)) return;
    try {
      const res = await fetch(`http://localhost:3333/backoffice/banners/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      if (res.ok) { alert('Banner excluído com sucesso!'); carregarBanners(); }
      else alert('Erro ao excluir o banner.');
    } catch (e) { alert('Erro: ' + e.message); }
  };

  window.deletarServico = async function (id) {
    const item = servicosData.find((s) => s.id === id);
    if (!confirm(`Excluir "${item ? item.titulo : 'este curso'}" de Carreiras Azuis? Esta ação não pode ser desfeita.`)) return;
    try {
      const res = await fetch(`http://localhost:3333/backoffice/servicos/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      if (res.ok) { alert('Curso excluído com sucesso!'); carregarServicos(); }
      else alert('Erro ao excluir o curso.');
    } catch (e) { alert('Erro: ' + e.message); }
  };

  window.deletarCurso = async function (id) {
    const item = cursosData.find((c) => c.id === id);
    if (!confirm(`Excluir o curso "${item ? item.titulo : ''}"? Esta ação não pode ser desfeita.`)) return;
    try {
      const res = await fetch(`http://localhost:3333/backoffice/cursos/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      if (res.ok) { alert('Curso excluído com sucesso!'); carregarCursos(); }
      else alert('Erro ao excluir o curso.');
    } catch (e) { alert('Erro: ' + e.message); }
  };

  window.deletarParceiroInstitucional = async function (id) {
    if (!confirm('Tem a certeza que deseja excluir este parceiro institucional?')) return;
    try {
      const res = await fetch(`http://localhost:3333/backoffice/parceiros-institucionais/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        alert('Parceiro excluído com sucesso!');
        carregarParceirosInstitucionais();
      } else {
        alert('Erro ao excluir parceiro.');
      }
    } catch (e) {
      alert('Erro: ' + e.message);
    }
  };

  document.getElementById('formParceiroInstitucional').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('parceiroInstitucionalId').value;
    const formData = new FormData();
    formData.append('nome', document.getElementById('parceiroNome').value);
    formData.append('categoria', document.getElementById('parceiroCategoria').value);
    formData.append('tags', document.getElementById('parceiroTags').value);
    formData.append('ordem', document.getElementById('parceiroOrdem').value);
    formData.append('descricao', document.getElementById('parceiroDescricao').value);
    formData.append('ativo', document.getElementById('parceiroAtivo').checked);

    const fileInput = document.getElementById('parceiroImagem');
    if (fileInput.files[0]) formData.append('imagem', fileInput.files[0]);

    let url = 'http://localhost:3333/backoffice/parceiros-institucionais';
    let method = 'POST';
    if (id) {
      url = `${url}/${id}`;
      method = 'PUT';
    }

    setButtonLoading(document.getElementById('formParceiroInstitucional'), true);
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        alert(`Parceiro ${id ? 'atualizado' : 'criado'} com sucesso!`);
        fecharModalParceiroInstitucional();
        carregarParceirosInstitucionais();
      } else {
        alert('Erro ao salvar parceiro institucional.');
      }
    } catch (err) {
      alert('Erro: ' + err.message);
    } finally {
      setButtonLoading(document.getElementById('formParceiroInstitucional'), false);
    }
  });

  // --- PUBLICAÇÕES MODAL HANDLERS ---
  window.criarPublicacao = function () {
    document.getElementById('modalPublicacaoTitulo').textContent = 'Nova Publicação';
    document.getElementById('publicacaoId').value = '';
    document.getElementById('formPublicacao').reset();
    document.getElementById('publicacaoStatus').value = 'PUBLICADO';
    const previewContainer = document.getElementById('publicacaoPreviewContainer');
    if (previewContainer) previewContainer.classList.add('hidden');
    const preview = document.getElementById('publicacaoPreview');
    if (preview) preview.src = '';
    const docsInfo = document.getElementById('publicacaoDocsAtuais');
    if (docsInfo) docsInfo.innerHTML = '';
    document.getElementById('modalPublicacao').classList.remove('hidden');
  };

  window.editarPublicacao = function (id) {
    const pub = publicacoesData.find(p => p.id === id);
    if (!pub) return;
    document.getElementById('modalPublicacaoTitulo').textContent = 'Editar Publicação';
    document.getElementById('publicacaoId').value = pub.id;
    document.getElementById('publicacaoTitulo').value = pub.titulo || '';
    document.getElementById('publicacaoCategoria').value = pub.categoria || 'Notícias';
    document.getElementById('publicacaoAutor').value = pub.autor || '';
    document.getElementById('publicacaoStatus').value = pub.status || 'RASCUNHO';
    document.getElementById('publicacaoResumo').value = pub.resumo || '';
    document.getElementById('publicacaoConteudo').value = pub.conteudo || '';
    document.getElementById('publicacaoTags').value = pub.tags || '';

    const previewContainer = document.getElementById('publicacaoPreviewContainer');
    const preview = document.getElementById('publicacaoPreview');
    if (pub.imagemCapaUrl && preview && previewContainer) {
      const src = pub.imagemCapaUrl.startsWith('http') ? pub.imagemCapaUrl : `http://localhost:3333${pub.imagemCapaUrl}`;
      preview.src = src;
      previewContainer.classList.remove('hidden');
    } else if (previewContainer) {
      previewContainer.classList.add('hidden');
    }

    const docsInfo = document.getElementById('publicacaoDocsAtuais');
    if (docsInfo) {
      if (pub.documentos && pub.documentos.length > 0) {
        docsInfo.innerHTML = `<div class="mt-1 text-xs text-gray-600 font-medium">Documentos anexados: ${pub.documentos.map(d => `<span class="bg-gray-100 px-2 py-0.5 rounded text-gray-700 mr-1">${d.nomeArquivo}</span>`).join('')}</div>`;
      } else {
        docsInfo.innerHTML = '';
      }
    }

    document.getElementById('modalPublicacao').classList.remove('hidden');
  };

  window.fecharModalPublicacao = function () {
    document.getElementById('modalPublicacao').classList.add('hidden');
    document.getElementById('formPublicacao').reset();
    const previewContainer = document.getElementById('publicacaoPreviewContainer');
    if (previewContainer) previewContainer.classList.add('hidden');
    const preview = document.getElementById('publicacaoPreview');
    if (preview) preview.src = '';
    const docsInfo = document.getElementById('publicacaoDocsAtuais');
    if (docsInfo) docsInfo.innerHTML = '';
  };

  window.deletarPublicacao = async function (id) {
    if (!confirm('Tem a certeza que deseja excluir esta publicação? Esta ação não pode ser desfeita.')) return;
    try {
      const res = await fetch(`http://localhost:3333/backoffice/publicacoes/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        alert('Publicação excluída com sucesso!');
        carregarPublicacoes();
      } else {
        const err = await res.json().catch(() => ({}));
        alert(err.mensagem || 'Erro ao excluir publicação.');
      }
    } catch (e) {
      alert('Erro: ' + e.message);
    }
  };

  document.getElementById('formPublicacao').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('publicacaoId').value;
    const formData = new FormData();
    formData.append('titulo', document.getElementById('publicacaoTitulo').value);
    formData.append('categoria', document.getElementById('publicacaoCategoria').value);
    formData.append('autor', document.getElementById('publicacaoAutor').value);
    formData.append('status', document.getElementById('publicacaoStatus').value);
    formData.append('resumo', document.getElementById('publicacaoResumo').value);
    formData.append('conteudo', document.getElementById('publicacaoConteudo').value);
    formData.append('tags', document.getElementById('publicacaoTags').value);

    const fileInput = document.getElementById('publicacaoImagem');
    if (fileInput.files[0]) {
      formData.append('imagemCapa', fileInput.files[0]);
    }

    let url = 'http://localhost:3333/backoffice/publicacoes';
    let method = 'POST';
    if (id) {
      url = `${url}/${id}`;
      method = 'PUT';
    }

    setButtonLoading(document.getElementById('formPublicacao'), true);
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.mensagem || 'Erro ao guardar publicação.');
      }

      const publicacaoSalva = await res.json();
      const pubId = id || publicacaoSalva.id;

      const docInput = document.getElementById('publicacaoDocumento');
      if (docInput && docInput.files[0] && pubId) {
        const docFormData = new FormData();
        docFormData.append('documento', docInput.files[0]);
        const docRes = await fetch(`http://localhost:3333/backoffice/publicacoes/${pubId}/documentos`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: docFormData
        });
        if (!docRes.ok) {
          console.warn('Erro ao anexar documento PDF à publicação');
        }
      }

      alert(`Publicação ${id ? 'atualizada' : 'criada'} com sucesso!`);
      fecharModalPublicacao();
      carregarPublicacoes();
    } catch (err) {
      alert('Erro: ' + err.message);
    } finally {
      setButtonLoading(document.getElementById('formPublicacao'), false);
    }
  });

  // --- START ---
  showPanel('usuarios');
});

// Custom Alert/Toast Notification System
window.showAlert = function (message, type = 'info') {
  let container = document.getElementById('alert-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'alert-toast-container';
    container.style.cssText = 'position: fixed; bottom: 32px; right: 32px; z-index: 99999; display: flex; flex-direction: column; gap: 12px; pointer-events: none;';
    document.body.appendChild(container);
  }

  const isError = message.toLowerCase().includes('erro');
  const borderColor = isError ? '#BA1A1A' : '#005A9C';
  const iconName = isError ? 'error' : 'check_circle';
  const iconColor = isError ? '#BA1A1A' : '#005A9C';

  const toast = document.createElement('div');
  toast.style.cssText = `background: white; border-radius: 16px; padding: 16px 24px 16px 20px; box-shadow: 0 10px 40px -10px rgba(0,0,0,0.15); border-left: 6px solid ${borderColor}; transform: translateY(150%) scale(0.9); opacity: 0; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); display: flex; align-items: center; justify-content: space-between; gap: 16px; pointer-events: auto; min-width: 300px;`;

  toast.innerHTML = `
        <div style="display: flex; items-center: center; gap: 12px;">
            <span class="material-symbols-outlined" style="color: ${iconColor}; font-size: 24px;" style="font-variation-settings: 'FILL' 1;">${iconName}</span>
            <span style="color: #1a202c; font-weight: 600; font-family: 'Manrope', sans-serif; font-size: 15px; line-height: 1.4;">${message}</span>
        </div>
        <button style="background: none; border: none; cursor: pointer; color: #a0aec0; padding: 4px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.2s;" onmouseover="this.style.background='#f1f5f9'; this.style.color='#4a5568'" onmouseout="this.style.background='transparent'; this.style.color='#a0aec0'">
            <span class="material-symbols-outlined" style="font-size: 20px;">close</span>
        </button>
    `;

  const closeBtn = toast.querySelector('button');
  const close = () => {
    toast.style.transform = 'translateY(150%) scale(0.9)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  };
  closeBtn.onclick = close;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0) scale(1)';
      toast.style.opacity = '1';
    });
  });

  setTimeout(close, 4500);
};

// Override native alert globally
window.alert = function (msg) {
  window.showAlert(msg);
};
