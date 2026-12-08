/* Conteúdo editorial dos cursos (módulos, resultados, saídas…).
   Chave = título do curso normalizado (sem acentos, minúsculas).
   RASCUNHO: rever/validar com a equipa pedagógica antes de publicar.
   Cursos sem entrada aqui usam o modelo genérico (CURSO_DEFAULT). */
window.CURSO_DEFAULT = {
  resumo: null,
  publico: ['Profissionais do sector marítimo, portuário e da economia azul', 'Recém-licenciados que procuram a primeira experiência', 'Quadros de instituições públicas e empresas privadas'],
  resultados: [
    'Dominar os conceitos e o enquadramento do sector',
    'Aplicar ferramentas e boas práticas em casos reais',
    'Interpretar normas, regulamentos e indicadores',
    'Apresentar um projeto final com impacto prático'
  ],
  modulos: [
    { t: 'Fundamentos e enquadramento', d: 'Conceitos-chave, atores, legislação e contexto angolano e internacional.', topicos: ['Visão geral do sector', 'Quadro legal e institucional', 'Terminologia técnica'] },
    { t: 'Processos e operações', d: 'Como funciona o dia a dia: fluxos, documentos e responsabilidades.', topicos: ['Mapeamento de processos', 'Documentação e conformidade', 'Gestão de riscos'] },
    { t: 'Ferramentas e prática', d: 'Estudos de caso e simulações com ferramentas usadas no mercado.', topicos: ['Estudos de caso', 'Simulações guiadas', 'Indicadores de desempenho'] },
    { t: 'Projeto final e certificação', d: 'Aplicação integrada dos conhecimentos e avaliação final.', topicos: ['Projeto aplicado', 'Apresentação', 'Avaliação e certificado'] }
  ],
  saidas: ['Técnico / Analista', 'Coordenador de operações', 'Consultor independente', 'Gestor de projetos'],
  faq: [
    ['Qual é a modalidade da formação?', 'A Blue Horizon confirma a modalidade, calendário e carga horária ao contactar cada candidato após a inscrição.'],
    ['Recebo certificado?', 'Sim. Os participantes que cumprirem os requisitos de avaliação recebem certificado de conclusão.'],
    ['Como funciona a inscrição?', 'Preencha a ficha de inscrição. A nossa equipa entra em contacto para confirmar turma, valores e documentos.']
  ]
};

window.CURSO_CONTEUDO = {
  'gestao portuaria e operacoes portuarias': {
    icon: 'directions_boat',
    resumo: 'Compreenda como um porto funciona por dentro: da gestão da infraestrutura e da concessão de terminais à operação de cais, parque de contentores e cadeia logística.',
    resultados: [
      'Planear e coordenar operações de cais e terminal',
      'Compreender modelos de gestão e concessão portuária',
      'Otimizar tempos de estadia e produtividade',
      'Aplicar normas de segurança (ISPS) e ambiente (MARPOL)'
    ],
    modulos: [
      { t: 'Introdução ao sistema portuário', d: 'Tipologias de porto, evolução e papel na economia azul.', topicos: ['Portos e comércio marítimo', 'Modelos: landlord, tool e service port', 'Portos angolanos: Luanda, Lobito, Namibe'] },
      { t: 'Operações de cais e terminal', d: 'Atracação, carga, descarga e movimentação de mercadorias.', topicos: ['Planeamento de escala e berço', 'Equipamentos e manuseamento', 'Carga geral, granéis e contentores'] },
      { t: 'Logística e conexão ao interland', d: 'Corredores, transporte multimodal e eficiência da cadeia.', topicos: ['Corredores logísticos', 'Gestão de armazéns e parques', 'Janela única e despacho'] },
      { t: 'Segurança, ambiente e conformidade', d: 'Código ISPS, prevenção de poluição e gestão de risco.', topicos: ['ISPS e proteção portuária', 'MARPOL e resíduos', 'Plano de emergência'] },
      { t: 'Indicadores e gestão de desempenho', d: 'KPIs, tarifas e melhoria contínua.', topicos: ['KPIs portuários', 'Estrutura tarifária', 'Projeto final'] }
    ],
    saidas: ['Gestor de terminal', 'Planeador de cais', 'Técnico de operações portuárias', 'Analista logístico']
  },
  'agenciamento maritimo': {
    icon: 'sailing',
    resumo: 'Aprenda a representar armadores e navios em porto: da escala e documentação ao relacionamento com autoridades, terminais e prestadores de serviço.',
    resultados: [
      'Coordenar uma escala de navio de ponta a ponta',
      'Preparar e validar documentação de chegada e saída',
      'Gerir custos de porto e a conta final (disbursement)',
      'Comunicar com comandantes, armadores e autoridades'
    ],
    modulos: [
      { t: 'O papel do agente marítimo', d: 'Tipos de agenciamento e responsabilidades.', topicos: ['Agente de armador e de carga', 'Cadeia de intervenientes', 'Contrato de agenciamento'] },
      { t: 'Escala de navios', d: 'Fluxo operacional da chegada à largada.', topicos: ['Pré-chegada e ETA/ETD', 'Praticagem e reboque', 'Atracação e largada'] },
      { t: 'Documentação e autoridades', d: 'Despacho, alfândega, imigração e saúde portuária.', topicos: ['Manifesto e Crew List', 'Free Pratique', 'Autoridade marítima e aduaneira'] },
      { t: 'Custos e faturação', d: 'Proforma, disbursement account e controlo financeiro.', topicos: ['Tarifas e taxas', 'Proforma DA', 'Fecho de escala'] },
      { t: 'Casos práticos', d: 'Simulação de escala completa em equipa.', topicos: ['Simulação', 'Gestão de imprevistos', 'Avaliação final'] }
    ],
    saidas: ['Agente marítimo', 'Coordenador de operações', 'Gestor de conta de armador', 'Despachante']
  },
  'gestao das pescas e recursos aquaticos': {
    icon: 'set_meal',
    resumo: 'Formação em gestão sustentável das pescas: avaliação de stocks, ordenamento, fiscalização e cadeia de valor do pescado.',
    resultados: [
      'Compreender a dinâmica dos recursos pesqueiros',
      'Aplicar princípios de ordenamento e gestão adaptativa',
      'Interpretar regulamentação e licenciamento',
      'Identificar oportunidades na cadeia de valor'
    ],
    modulos: [
      { t: 'Ecologia e recursos pesqueiros', d: 'Biologia, habitats e dinâmica populacional.', topicos: ['Ecossistema da Corrente de Benguela', 'Espécies-alvo', 'Esforço e captura'] },
      { t: 'Ordenamento e regulamentação', d: 'Instrumentos de gestão e licenciamento.', topicos: ['Quotas e épocas de defeso', 'Licenciamento', 'Pesca ilegal (INN)'] },
      { t: 'Pesca artesanal e industrial', d: 'Artes de pesca, frota e cooperativismo.', topicos: ['Artes e embarcações', 'Comunidades piscatórias', 'Segurança no mar'] },
      { t: 'Cadeia de valor e mercado', d: 'Pós-captura, qualidade e comercialização.', topicos: ['Conservação e frio', 'Certificação', 'Mercados e exportação'] },
      { t: 'Projeto de gestão', d: 'Plano de gestão para uma pescaria local.', topicos: ['Diagnóstico', 'Plano de ação', 'Apresentação'] }
    ],
    saidas: ['Técnico de pescas', 'Fiscal de pescas', 'Gestor de cooperativa', 'Consultor em recursos aquáticos']
  },
  'gestao de recursos marinhos': {
    icon: 'water',
    resumo: 'Conservação e uso sustentável dos recursos marinhos: biodiversidade, áreas marinhas protegidas, monitorização e planeamento do espaço marítimo.',
    resultados: [
      'Avaliar o estado de ecossistemas costeiros e marinhos',
      'Desenhar ações de conservação e monitorização',
      'Compreender o planeamento do espaço marítimo',
      'Integrar comunidades na gestão dos recursos'
    ],
    modulos: [
      { t: 'Oceanografia e biodiversidade', d: 'Processos oceânicos e diversidade marinha.', topicos: ['Correntes e produtividade', 'Habitats críticos', 'Espécies ameaçadas'] },
      { t: 'Conservação e áreas protegidas', d: 'Instrumentos de proteção e gestão.', topicos: ['Áreas marinhas protegidas', 'Convenções internacionais', 'Gestão participativa'] },
      { t: 'Monitorização e dados', d: 'Métodos de recolha e análise.', topicos: ['Indicadores ecológicos', 'Detecção remota', 'Bases de dados'] },
      { t: 'Planeamento do espaço marítimo', d: 'Conciliar usos e proteção.', topicos: ['Zoneamento', 'Conflitos de uso', 'Estudos de caso'] }
    ],
    saidas: ['Técnico de conservação', 'Analista ambiental marinho', 'Gestor de área protegida', 'Investigador']
  },
  'gestao ambiental e sustentabilidade': {
    icon: 'eco',
    resumo: 'Integre sustentabilidade e ESG na estratégia das organizações: gestão ambiental, avaliação de impacto, economia circular e relatórios.',
    resultados: [
      'Implementar um sistema de gestão ambiental (ISO 14001)',
      'Conduzir avaliações de impacto ambiental',
      'Medir e reportar desempenho ESG',
      'Propor medidas de economia circular'
    ],
    modulos: [
      { t: 'Fundamentos de sustentabilidade', d: 'ODS, mudanças climáticas e economia azul.', topicos: ['Agenda 2030', 'Pegada de carbono', 'Economia azul sustentável'] },
      { t: 'Sistemas de gestão ambiental', d: 'Normas, auditoria e melhoria contínua.', topicos: ['ISO 14001', 'Auditoria interna', 'Gestão de resíduos'] },
      { t: 'Avaliação de impacto ambiental', d: 'Metodologia e licenciamento.', topicos: ['Estudo de impacto', 'Medidas de mitigação', 'Participação pública'] },
      { t: 'ESG e relatórios', d: 'Indicadores e comunicação.', topicos: ['Critérios ESG', 'Relatório de sustentabilidade', 'Financiamento verde'] }
    ],
    saidas: ['Gestor ambiental', 'Analista ESG', 'Técnico HSE', 'Consultor de sustentabilidade']
  },
  'lideranca e gestao estrategica da economia azul': {
    icon: 'insights',
    resumo: 'Desenvolva competências de liderança e visão estratégica para conduzir organizações e projetos no sector da economia azul.',
    resultados: [
      'Definir estratégia e metas para organizações do sector azul',
      'Liderar equipas multidisciplinares',
      'Gerir parcerias e captar financiamento',
      'Tomar decisões com base em dados e risco'
    ],
    modulos: [
      { t: 'Liderança e equipas', d: 'Estilos de liderança, comunicação e motivação.', topicos: ['Autoconhecimento', 'Gestão de conflitos', 'Cultura organizacional'] },
      { t: 'Estratégia para a economia azul', d: 'Análise do setor e posicionamento.', topicos: ['Análise de contexto', 'Cadeias de valor azuis', 'Plano estratégico'] },
      { t: 'Parcerias e financiamento', d: 'Cooperação, fundos e investimento.', topicos: ['Mapeamento de parceiros', 'Fundos e doadores', 'Pitch de projeto'] },
      { t: 'Gestão de desempenho e risco', d: 'Indicadores, governança e qualidade.', topicos: ['Balanced Scorecard', 'Gestão de risco', 'Governança institucional'] }
    ],
    saidas: ['Diretor / Gestor sénior', 'Gestor de projeto', 'Consultor estratégico', 'Responsável de parcerias']
  }
};
