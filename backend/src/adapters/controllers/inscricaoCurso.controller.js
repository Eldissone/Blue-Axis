// Limite simples por IP (memória): 5 inscrições / 10 min.
const janela = new Map();
function limitado(ip) {
  const agora = Date.now();
  const lista = (janela.get(ip) || []).filter((t) => agora - t < 10 * 60 * 1000);
  lista.push(agora);
  janela.set(ip, lista);
  return lista.length > 5;
}

export class InscricaoCursoController {
  constructor(criarUseCase, listarUseCase, atualizarStatusUseCase) {
    this.criarUseCase = criarUseCase;
    this.listarUseCase = listarUseCase;
    this.atualizarStatusUseCase = atualizarStatusUseCase;
  }

  async criar(req, res, next) {
    try {
      if (limitado(req.ip)) return res.status(429).json({ message: 'Demasiados pedidos. Tente mais tarde.' });
      const registro = await this.criarUseCase.executar(req.body);
      return res.status(201).json(registro);
    } catch (erro) {
      if (erro.status === 400) return res.status(400).json({ message: erro.message });
      next(erro);
    }
  }

  async listar(req, res, next) {
    try {
      const registros = await this.listarUseCase.executar();
      return res.status(200).json(registros);
    } catch (erro) {
      next(erro);
    }
  }

  async atualizarStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      if (!this.atualizarStatusUseCase) throw new Error("Use case não injetado");
      const registro = await this.atualizarStatusUseCase.executar(Number(id), status);
      return res.status(200).json(registro);
    } catch (erro) {
      next(erro);
    }
  }
}
