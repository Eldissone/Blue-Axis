import { Router } from 'express';
import { PrismaUsuarioRepository } from '../../adapters/repositories/prisma-usuario.repository.js';
import { PrismaAuditoriaRepository } from '../../adapters/repositories/prisma-auditoria.repository.js';

import { CriarUsuarioUseCase } from '../../use-cases/usuarios/criar-usuario.use-case.js';
import { LoginUseCase } from '../../use-cases/autenticacao/login.use-case.js';
import { AlterarPerfilUsuarioUseCase } from '../../use-cases/backoffice/alterar-perfil-usuario.use-case.js';
import { ListarUsuariosUseCase } from '../../use-cases/backoffice/listar-usuarios.use-case.js';

import { CriarUsuarioController } from '../../adapters/controllers/criar-usuario.controller.js';
import { LoginController } from '../../adapters/controllers/login.controller.js';
import { AlterarPerfilUsuarioController } from '../../adapters/controllers/alterar-perfil-usuario.controller.js';
import { ListarUsuariosController } from '../../adapters/controllers/listar-usuarios.controller.js';

import { middlewareAutenticacao, middlewarePermissaoAdmin } from './middlewares/autenticacao.middleware.js';

import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../../../../uploads'))
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
  }
})
const upload = multer({ storage: storage })
const uploadPdf = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, file.mimetype === 'application/pdf'),
});

// --- NOVOS MÓDULOS ---
import { PrismaInscricaoCursoRepository } from '../../adapters/repositories/prisma-inscricaoCurso.repository.js';
import { PrismaSolicitacaoConsultoriaRepository } from '../../adapters/repositories/prisma-solicitacaoConsultoria.repository.js';
import { PrismaPerfilParceiroRepository } from '../../adapters/repositories/prisma-perfilParceiro.repository.js';
import { PrismaOportunidadeRepository } from '../../adapters/repositories/prisma-oportunidade.repository.js';
import { PrismaBannerRepository } from '../../adapters/repositories/prisma-banner.repository.js';
import { PrismaServicoRepository } from '../../adapters/repositories/prisma-servico.repository.js';
import { PrismaNewsletterRepository } from '../../adapters/repositories/prisma-newsletter.repository.js';
import { PrismaCursoRepository } from '../../adapters/repositories/prisma-curso.repository.js';

import { CriarInscricaoCursoUseCase } from '../../use-cases/publico/criar-inscricaoCurso.use-case.js';
import { ListarInscricaoCursoUseCase } from '../../use-cases/backoffice/listar-inscricaoCurso.use-case.js';
import { AtualizarStatusInscricaoUseCase } from '../../use-cases/backoffice/atualizar-status-inscricao.use-case.js';
import { InscricaoCursoController } from '../../adapters/controllers/inscricaoCurso.controller.js';

import { CriarSolicitacaoConsultoriaUseCase } from '../../use-cases/publico/criar-solicitacaoConsultoria.use-case.js';
import { ListarSolicitacaoConsultoriaUseCase } from '../../use-cases/backoffice/listar-solicitacaoConsultoria.use-case.js';
import { SolicitacaoConsultoriaController } from '../../adapters/controllers/solicitacaoConsultoria.controller.js';

import { CriarPerfilParceiroUseCase } from '../../use-cases/publico/criar-perfilParceiro.use-case.js';
import { ListarPerfilParceiroUseCase } from '../../use-cases/backoffice/listar-perfilParceiro.use-case.js';
import { PerfilParceiroController } from '../../adapters/controllers/perfilParceiro.controller.js';

import { CriarOportunidadeUseCase } from '../../use-cases/publico/criar-oportunidade.use-case.js';
import { ListarOportunidadeUseCase } from '../../use-cases/backoffice/listar-oportunidade.use-case.js';
import { OportunidadeController } from '../../adapters/controllers/oportunidade.controller.js';

import { CriarBannerUseCase } from '../../use-cases/publico/criar-banner.use-case.js';
import { ListarBannerUseCase } from '../../use-cases/backoffice/listar-banner.use-case.js';
import { AtualizarBannerUseCase } from '../../use-cases/backoffice/atualizar-banner.use-case.js';
import { BannerController } from '../../adapters/controllers/banner.controller.js';

import { CriarServicoUseCase } from '../../use-cases/publico/criar-servico.use-case.js';
import { ListarServicoUseCase } from '../../use-cases/backoffice/listar-servico.use-case.js';
import { AtualizarServicoUseCase } from '../../use-cases/backoffice/atualizar-servico.use-case.js';
import { ServicoController } from '../../adapters/controllers/servico.controller.js';

import { CriarNewsletterUseCase } from '../../use-cases/publico/criar-newsletter.use-case.js';
import { ListarNewsletterUseCase } from '../../use-cases/backoffice/listar-newsletter.use-case.js';
import { NewsletterController } from '../../adapters/controllers/newsletter.controller.js';

import { CriarCursoUseCase } from '../../use-cases/backoffice/criar-curso.use-case.js';
import { ListarCursosUseCase } from '../../use-cases/backoffice/listar-cursos.use-case.js';
import { AtualizarCursoUseCase } from '../../use-cases/backoffice/atualizar-curso.use-case.js';
import { ListarCursosAtivosUseCase } from '../../use-cases/publico/listar-cursos-ativos.use-case.js';
import { DeletarBannerUseCase } from '../../use-cases/backoffice/deletar-banner.use-case.js';
import { DeletarCursoUseCase } from '../../use-cases/backoffice/deletar-curso.use-case.js';
import { DeletarServicoUseCase } from '../../use-cases/backoffice/deletar-servico.use-case.js';
import { CursoController } from '../../adapters/controllers/curso.controller.js';

import { PrismaParceiroInstitucionalRepository } from '../../adapters/repositories/prisma-parceiroInstitucional.repository.js';
import { CriarParceiroInstitucionalUseCase } from '../../use-cases/backoffice/criar-parceiroInstitucional.use-case.js';
import { ListarParceiroInstitucionalUseCase } from '../../use-cases/backoffice/listar-parceiroInstitucional.use-case.js';
import { AtualizarParceiroInstitucionalUseCase } from '../../use-cases/backoffice/atualizar-parceiroInstitucional.use-case.js';
import { DeletarParceiroInstitucionalUseCase } from '../../use-cases/backoffice/deletar-parceiroInstitucional.use-case.js';
import { ListarParceiroInstitucionalAtivosUseCase } from '../../use-cases/publico/listar-parceiroInstitucional-ativos.use-case.js';
import { ParceiroInstitucionalController } from '../../adapters/controllers/parceiroInstitucional.controller.js';
import { PrismaPublicacaoRepository } from '../../adapters/repositories/prisma-publicacao.repository.js';
import { PublicacaoController } from '../../adapters/controllers/publicacao.controller.js';

export const routes = Router();

// 1. Repositórios
const usuarioRepository = new PrismaUsuarioRepository();
const auditoriaRepository = new PrismaAuditoriaRepository();
const repoInscricao = new PrismaInscricaoCursoRepository();
const repoConsultoria = new PrismaSolicitacaoConsultoriaRepository();
const repoParceiro = new PrismaPerfilParceiroRepository();
const repoOportunidade = new PrismaOportunidadeRepository();
const repoBanner = new PrismaBannerRepository();
const repoServico = new PrismaServicoRepository();
const repoNewsletter = new PrismaNewsletterRepository();
const repoCurso = new PrismaCursoRepository();
const repoParceiroInstitucional = new PrismaParceiroInstitucionalRepository();
const repoPublicacao = new PrismaPublicacaoRepository();

// 2. Controladores
const criarUsuarioController = new CriarUsuarioController(new CriarUsuarioUseCase(usuarioRepository));
const loginController = new LoginController(new LoginUseCase(usuarioRepository));
const alterarPerfilUsuarioController = new AlterarPerfilUsuarioController(new AlterarPerfilUsuarioUseCase(usuarioRepository, auditoriaRepository));
const listarUsuariosController = new ListarUsuariosController(new ListarUsuariosUseCase(usuarioRepository));

const inscricaoController = new InscricaoCursoController(new CriarInscricaoCursoUseCase(repoInscricao), new ListarInscricaoCursoUseCase(repoInscricao), new AtualizarStatusInscricaoUseCase(repoInscricao));
const consultoriaController = new SolicitacaoConsultoriaController(new CriarSolicitacaoConsultoriaUseCase(repoConsultoria), new ListarSolicitacaoConsultoriaUseCase(repoConsultoria));
const parceiroController = new PerfilParceiroController(new CriarPerfilParceiroUseCase(repoParceiro), new ListarPerfilParceiroUseCase(repoParceiro));
const oportunidadeController = new OportunidadeController(new CriarOportunidadeUseCase(repoOportunidade), new ListarOportunidadeUseCase(repoOportunidade));
const bannerController = new BannerController(new CriarBannerUseCase(repoBanner), new ListarBannerUseCase(repoBanner), new AtualizarBannerUseCase(repoBanner), new DeletarBannerUseCase(repoBanner));
const servicoController = new ServicoController(new CriarServicoUseCase(repoServico), new ListarServicoUseCase(repoServico), new AtualizarServicoUseCase(repoServico), new DeletarServicoUseCase(repoServico));
const newsletterController = new NewsletterController(new CriarNewsletterUseCase(repoNewsletter), new ListarNewsletterUseCase(repoNewsletter));
const cursoController = new CursoController(new CriarCursoUseCase(repoCurso), new ListarCursosUseCase(repoCurso), new AtualizarCursoUseCase(repoCurso), new ListarCursosAtivosUseCase(repoCurso), new DeletarCursoUseCase(repoCurso));
const parceiroInstitucionalController = new ParceiroInstitucionalController(
  new CriarParceiroInstitucionalUseCase(repoParceiroInstitucional),
  new ListarParceiroInstitucionalUseCase(repoParceiroInstitucional),
  new AtualizarParceiroInstitucionalUseCase(repoParceiroInstitucional),
  new DeletarParceiroInstitucionalUseCase(repoParceiroInstitucional),
  new ListarParceiroInstitucionalAtivosUseCase(repoParceiroInstitucional)
);
const publicacaoController = new PublicacaoController(repoPublicacao);

routes.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// --- ROTAS PÚBLICAS ---
routes.post('/usuarios', (req, res, next) => criarUsuarioController.lidar(req, res, next));
routes.post('/login', (req, res, next) => loginController.lidar(req, res, next));

// Submissões de formulários
routes.post('/inscricoes', (req, res, next) => inscricaoController.criar(req, res, next));
routes.post('/consultorias', (req, res, next) => consultoriaController.criar(req, res, next));
routes.post('/parceiros', (req, res, next) => parceiroController.criar(req, res, next));
routes.post('/oportunidades', (req, res, next) => oportunidadeController.criar(req, res, next)); // Pode ser vaga
routes.post('/newsletter', (req, res, next) => newsletterController.criar(req, res, next));

// Listagem pública
routes.get('/banners', (req, res, next) => bannerController.listar(req, res, next));
routes.get('/servicos', (req, res, next) => servicoController.listar(req, res, next));
routes.get('/cursos', (req, res, next) => cursoController.listarAtivos(req, res, next));
routes.get('/parceiros-institucionais', (req, res, next) => parceiroInstitucionalController.listarAtivos(req, res, next));
routes.get('/publicacoes', (req, res, next) => publicacaoController.listarPublicas(req, res, next));
routes.get('/publicacoes/:slug', (req, res, next) => publicacaoController.detalhePublico(req, res, next));
routes.get('/publicacoes/:slug/documentos/:documentoId/download', (req, res, next) => publicacaoController.downloadPublico(req, res, next));


// --- ROTAS DE BACKOFFICE (Protegidas) ---
routes.use('/backoffice', middlewareAutenticacao, middlewarePermissaoAdmin);

routes.get('/backoffice/usuarios', (req, res, next) => listarUsuariosController.lidar(req, res, next));
routes.patch('/backoffice/usuarios/:idAlvo/perfil', (req, res, next) => alterarPerfilUsuarioController.lidar(req, res, next));

routes.get('/backoffice/inscricoes', (req, res, next) => inscricaoController.listar(req, res, next));
routes.patch('/backoffice/inscricoes/:id/status', (req, res, next) => inscricaoController.atualizarStatus(req, res, next));
routes.get('/backoffice/consultorias', (req, res, next) => consultoriaController.listar(req, res, next));
routes.get('/backoffice/parceiros', (req, res, next) => parceiroController.listar(req, res, next));
routes.get('/backoffice/oportunidades', (req, res, next) => oportunidadeController.listar(req, res, next));
routes.get('/backoffice/newsletter', (req, res, next) => newsletterController.listar(req, res, next));

// Banners e Serviços (CRUD)
routes.get('/backoffice/banners', (req, res, next) => bannerController.listar(req, res, next));
routes.post('/backoffice/banners', upload.single('imagem'), (req, res, next) => bannerController.criar(req, res, next));
routes.put('/backoffice/banners/:id', upload.single('imagem'), (req, res, next) => bannerController.atualizar(req, res, next));
routes.delete('/backoffice/banners/:id', (req, res, next) => bannerController.deletar(req, res, next));
routes.get('/backoffice/servicos', (req, res, next) => servicoController.listar(req, res, next));
routes.post('/backoffice/servicos', upload.single('imagem'), (req, res, next) => servicoController.criar(req, res, next));
routes.put('/backoffice/servicos/:id', upload.single('imagem'), (req, res, next) => servicoController.atualizar(req, res, next));
routes.delete('/backoffice/servicos/:id', (req, res, next) => servicoController.deletar(req, res, next));

routes.get('/backoffice/cursos', (req, res, next) => cursoController.listar(req, res, next));
routes.post('/backoffice/cursos', upload.single('imagemUrl'), (req, res, next) => cursoController.criar(req, res, next));
routes.put('/backoffice/cursos/:id', upload.single('imagemUrl'), (req, res, next) => cursoController.atualizar(req, res, next));
routes.delete('/backoffice/cursos/:id', (req, res, next) => cursoController.deletar(req, res, next));

// Parceiros Institucionais (Universidades & Academia / Indústria)
routes.get('/backoffice/parceiros-institucionais', (req, res, next) => parceiroInstitucionalController.listar(req, res, next));
routes.post('/backoffice/parceiros-institucionais', upload.single('imagem'), (req, res, next) => parceiroInstitucionalController.criar(req, res, next));
routes.put('/backoffice/parceiros-institucionais/:id', upload.single('imagem'), (req, res, next) => parceiroInstitucionalController.atualizar(req, res, next));
routes.delete('/backoffice/parceiros-institucionais/:id', (req, res, next) => parceiroInstitucionalController.deletar(req, res, next));

// Publicações editoriais e documentos técnicos
routes.get('/backoffice/publicacoes', (req, res, next) => publicacaoController.listarAdmin(req, res, next));
routes.post('/backoffice/publicacoes', upload.single('imagemCapa'), (req, res, next) => publicacaoController.criar(req, res, next));
routes.put('/backoffice/publicacoes/:id', upload.single('imagemCapa'), (req, res, next) => publicacaoController.atualizar(req, res, next));
routes.post('/backoffice/publicacoes/:id/documentos', uploadPdf.single('documento'), (req, res, next) => publicacaoController.adicionarDocumento(req, res, next));
routes.get('/backoffice/publicacoes-analytics', (req, res, next) => publicacaoController.analytics(req, res, next));
routes.delete('/backoffice/publicacoes/:id', (req, res, next) => publicacaoController.deletar(req, res, next));

