import { Prisma } from '@prisma/client';
import { normalizarDetalhes } from './detalhes.util.js';

export class ServicoController {
  constructor(criarUseCase, listarUseCase, atualizarUseCase, deletarUseCase) {
    this.criarUseCase = criarUseCase;
    this.listarUseCase = listarUseCase;
    this.atualizarUseCase = atualizarUseCase;
    this.deletarUseCase = deletarUseCase;
  }

  async criar(req, res, next) {
    try {
      const dados = { ...req.body };
      if (req.file) {
        dados.iconeUrl = '/uploads/' + req.file.filename;
      }

      if (dados.ativo !== undefined) dados.ativo = dados.ativo === 'true' || dados.ativo === true;
      if ('detalhes' in dados) {
        const det = normalizarDetalhes(dados.detalhes);
        dados.detalhes = det === null ? Prisma.DbNull : det;
      }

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
        dados.iconeUrl = '/uploads/' + req.file.filename;
      }
      if (dados.ativo !== undefined) dados.ativo = dados.ativo === 'true' || dados.ativo === true;
      if ('detalhes' in dados) {
        const det = normalizarDetalhes(dados.detalhes);
        dados.detalhes = det === null ? Prisma.DbNull : det;
      }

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
