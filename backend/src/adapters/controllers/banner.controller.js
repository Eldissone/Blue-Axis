export class BannerController {
  constructor(criarUseCase, listarUseCase, atualizarUseCase, deletarUseCase) {
    this.criarUseCase = criarUseCase;
    this.listarUseCase = listarUseCase;
    this.atualizarUseCase = atualizarUseCase;
    this.deletarUseCase = deletarUseCase;
  }

  async criar(req, res, next) {
    try {
      const dados = { ...req.body };
      // Se um arquivo foi enviado via multer, constrói a URL
      if (req.file) {
        dados.imagemUrl = '/uploads/' + req.file.filename;
      }
      
      // Converte booleanos e números se vierem como string do form-data
      if (dados.ativo !== undefined) dados.ativo = dados.ativo === 'true' || dados.ativo === true;
      if (dados.ordem !== undefined) dados.ordem = Number(dados.ordem);

      const registro = await this.criarUseCase.executar(dados);
      return res.status(201).json(registro);
    } catch (erro) {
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

  async atualizar(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const dados = { ...req.body };
      if (req.file) {
        dados.imagemUrl = '/uploads/' + req.file.filename;
      }
      
      if (dados.ativo !== undefined) dados.ativo = dados.ativo === 'true' || dados.ativo === true;
      if (dados.ordem !== undefined) dados.ordem = Number(dados.ordem);

      const registro = await this.atualizarUseCase.executar(id, dados);
      return res.status(200).json(registro);
    } catch (erro) {
      next(erro);
    }
  }

  async deletar(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      if (!Number.isInteger(id)) return res.status(400).json({ message: 'ID inválido' });
      await this.deletarUseCase.executar(id);
      return res.status(204).send();
    } catch (erro) {
      if (erro && erro.code === 'P2025') return res.status(404).json({ message: 'Registo não encontrado' });
      next(erro);
    }
  }
}
