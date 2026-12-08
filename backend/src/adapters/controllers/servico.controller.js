import { Prisma } from '@prisma/client';

// Valida e normaliza o JSON de detalhes enviado pelo backoffice.
const lista = (v) => (Array.isArray(v) ? v.map((x) => String(x).trim()).filter(Boolean).slice(0, 30) : undefined);
function normalizarDetalhes(bruto) {
  if (bruto === undefined) return undefined;
  let d = bruto;
  if (typeof d === 'string') {
    if (!d.trim() || d === 'null') return null;
    try { d = JSON.parse(d); } catch { const e = new Error('Detalhes inválidos'); e.status = 400; throw e; }
  }
  if (!d || typeof d !== 'object') return null;
  const out = {};
  if (typeof d.resumo === 'string' && d.resumo.trim()) out.resumo = d.resumo.trim().slice(0, 1200);
  for (const k of ['publico', 'resultados', 'saidas']) { const l = lista(d[k]); if (l && l.length) out[k] = l; }
  if (Array.isArray(d.modulos)) {
    const m = d.modulos.filter((x) => x && x.t).slice(0, 30).map((x) => ({ t: String(x.t).trim(), d: String(x.d || '').trim(), topicos: lista(x.topicos) || [] }));
    if (m.length) out.modulos = m;
  }
  if (Array.isArray(d.faq)) {
    const f = d.faq.filter((x) => Array.isArray(x) && x[0] && x[1]).slice(0, 30).map((x) => [String(x[0]).trim(), String(x[1]).trim()]);
    if (f.length) out.faq = f;
  }
  return Object.keys(out).length ? out : null;
}

export class ServicoController {
  constructor(criarUseCase, listarUseCase, atualizarUseCase) {
    this.criarUseCase = criarUseCase;
    this.listarUseCase = listarUseCase;
    this.atualizarUseCase = atualizarUseCase;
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
}
