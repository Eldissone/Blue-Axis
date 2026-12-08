const texto = (v, max) => {
  const t = typeof v === 'string' ? v.trim() : '';
  return t ? t.slice(0, max) : null;
};

function erro400(mensagem) {
  const e = new Error(mensagem);
  e.status = 400;
  return e;
}

export class CriarInscricaoCursoUseCase {
  constructor(inscricaoCursoRepository) {
    this.inscricaoCursoRepository = inscricaoCursoRepository;
  }

  async executar(dados = {}) {
    // Honeypot: bots preenchem o campo escondido; fingimos sucesso e não gravamos.
    if (texto(dados.website, 200)) return { ok: true };

    const nome = texto(dados.nome, 120);
    const email = texto(dados.email, 160);
    const curso = texto(dados.curso, 200);
    if (!nome || nome.length < 3) throw erro400('Nome inválido');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw erro400('E-mail inválido');
    if (!curso) throw erro400('Curso obrigatório');
    if (dados.consentimento !== true && dados.consentimento !== 'true') throw erro400('Consentimento obrigatório');

    // Lista branca de campos: nunca aceitar status/id vindos do cliente.
    return this.inscricaoCursoRepository.criar({
      nome,
      email,
      curso,
      telefone: texto(dados.telefone, 30),
      provincia: texto(dados.provincia, 60),
      habilitacoes: texto(dados.habilitacoes, 60),
      situacao: texto(dados.situacao, 60),
      empresa: texto(dados.empresa, 120),
      origem: texto(dados.origem, 60),
      mensagem: texto(dados.mensagem, 1000),
      consentimento: true
    });
  }
}
