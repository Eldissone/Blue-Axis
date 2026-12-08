document.addEventListener('DOMContentLoaded', () => {
  
  function setButtonLoading(form, isLoading) {
    const btn = form.querySelector('button[type="submit"]');
    if (!btn) return;
    if (isLoading) {
      btn.dataset.originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.style.opacity = '0.7';
      btn.innerHTML = '<div class="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2 align-middle"></div><span class="align-middle">A aguardar...</span>';
    } else {
      const ok = form.dataset.ok === '1';
      delete form.dataset.ok;
      const restaurar = () => { btn.disabled = false; btn.style.opacity = '1'; btn.classList.remove('is-success'); btn.innerHTML = btn.dataset.originalHtml; };
      if (ok) {
        // Confirmação visual curta antes de voltar ao estado normal
        btn.style.opacity = '1';
        btn.classList.add('is-success');
        btn.innerHTML = '<span class="material-symbols-outlined align-middle mr-1" aria-hidden="true">check_circle</span><span class="align-middle">Enviado!</span>';
        setTimeout(restaurar, 1800);
      } else restaurar();
    }
  }
  
  // Consultoria Form
  const formConsultoria = document.getElementById('formConsultoria');
  if(formConsultoria) {
    formConsultoria.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        nomeEmpresa: document.getElementById('consEmpresa').value,
        nomeContato: document.getElementById('consContato').value,
        email: document.getElementById('consEmail').value,
        necessidade: document.getElementById('consNecessidade').value
      };
      setButtonLoading(formConsultoria, true);
      try {
        const res = await fetch('http://localhost:3333/consultorias', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload) });
        if(res.ok) { formConsultoria.dataset.ok = '1'; alert('Solicitação de consultoria enviada com sucesso!'); formConsultoria.reset(); if(typeof fecharModalConsultoria === 'function') fecharModalConsultoria(); }
        else alert('Erro ao enviar solicitação.');
      } catch(e) { alert('Erro de conexão ao servidor.'); }
      finally { setButtonLoading(formConsultoria, false); }
    });
  }

  // Parceiros Form
  const formParceiro = document.getElementById('formParceiro');
  if(formParceiro) {
    formParceiro.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        nomeEmpresa: document.getElementById('parcEmpresa').value,
        email: document.getElementById('parcEmail').value,
        setor: document.getElementById('parcSetor').value,
        proposta: document.getElementById('parcProposta').value
      };
      setButtonLoading(formParceiro, true);
      try {
        const res = await fetch('http://localhost:3333/parceiros', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload) });
        if(res.ok) { formParceiro.dataset.ok = '1'; alert('Solicitação de parceria enviada com sucesso!'); formParceiro.reset(); if(typeof fecharModalParceiro === 'function') fecharModalParceiro(); }
        else alert('Erro ao enviar solicitação.');
      } catch(e) { alert('Erro de conexão ao servidor.'); }
      finally { setButtonLoading(formParceiro, false); }
    });
  }

  // Newsletter (global nas tags 'a' com texto especifico)
  document.addEventListener('click', async (e) => {
    if (e.target.closest('a') && e.target.closest('a').textContent.includes('Subscrever newsletter')) {
      e.preventDefault();
      const email = prompt('Digite seu e-mail para assinar nossa newsletter:');
      if (email) {
        const res = await fetch('http://localhost:3333/newsletter', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ email }) });
        if(res.ok) alert('E-mail cadastrado na newsletter com sucesso!');
        else alert('Erro ao cadastrar e-mail.');
      }
    }
  });

});
