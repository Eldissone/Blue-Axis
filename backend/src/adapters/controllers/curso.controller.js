import { Prisma } from '@prisma/client';
import { normalizarDetalhes } from './detalhes.util.js';

const aplicarDetalhes = (dados, bruto) => {
  const det = normalizarDetalhes(bruto);
  if (det === undefined) return;
  dados.detalhes = det === null ? Prisma.DbNull : det;
};

export class CursoController {
  constructor(criarUseCase, listarUseCase, atualizarUseCase, listarAtivosUseCase, deletarUseCase) {
    this.criarUseCase = criarUseCase;
    this.listarUseCase = listarUseCase;
    this.atualizarUseCase = atualizarUseCase;
    this.listarAtivosUseCase = listarAtivosUseCase;
    this.deletarUseCase = deletarUseCase;
  }

  async criar(req, res, next) {
    try {
      const { titulo, categoria, descricao, cargaHoraria, modalidade, certificadora, ativo, detalhes } = req.body;
      let imagemUrl = '';
      if (req.file) {
        imagemUrl = '/uploads/' + req.file.filename;
      }
      
      const dados = {
        titulo,
        categoria,
        descricao,
        cargaHoraria,
        modalidade,
        certificadora,
        imagemUrl,
        ativo: ativo === 'true' || ativo === true
      };

      aplicarDetalhes(dados, detalhes);
      const resultado = await this.criarUseCase.executar(dados);
      return res.status(201).json(resultado);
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

  async listarAtivos(req, res, next) {
    try {
      const registros = await this.listarAtivosUseCase.executar();
      return res.status(200).json(registros);
    } catch (erro) {
      next(erro);
    }
  }

  async atualizar(req, res, next) {
    try {
      const { id } = req.params;
      const { titulo, categoria, descricao, cargaHoraria, modalidade, certificadora, ativo, detalhes } = req.body;
      
      const dados = {
        titulo,
        categoria,
        descricao,
        cargaHoraria,
        modalidade,
        certificadora,
        ativo: ativo === 'true' || ativo === true
      };

      if (req.file) {
        dados.imagemUrl = '/uploads/' + req.file.filename;
      }

      aplicarDetalhes(dados, detalhes);
      const resultado = await this.atualizarUseCase.executar(Number(id), dados);
      return res.status(200).json(resultado);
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
