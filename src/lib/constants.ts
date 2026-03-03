import { TiposDocumentoMap } from '@/types/document.types'

export const TIPOS_DOCUMENTO: TiposDocumentoMap = {
  CURRICULO: { 
    nome: 'Currículo', 
    cor: 'bg-blue-500',
    descricao: 'Documento profissional contendo experiências, formação e competências do candidato.'
  },
  BAREMA: { 
    nome: 'Barema de Avaliação', 
    cor: 'bg-purple-500',
    descricao: 'Instrumento de avaliação com critérios e pontuações definidas para mensurar desempenho.'
  },
  PARECER_TECNICO: { 
    nome: 'Parecer Técnico', 
    cor: 'bg-emerald-500',
    descricao: 'Análise técnica especializada sobre determinado assunto, projeto ou solicitação.'
  },
  INGRESSO: { 
    nome: 'Ingresso', 
    cor: 'bg-pink-500',
    descricao: 'Edital ou documento de admissão para ingresso em instituição de ensino, curso ou processo seletivo.'
  },
  CONTRATO: { 
    nome: 'Contrato', 
    cor: 'bg-amber-500',
    descricao: 'Documento legal que estabelece direitos e obrigações entre partes envolvidas.'
  },
  RELATORIO: { 
    nome: 'Relatório', 
    cor: 'bg-indigo-500',
    descricao: 'Documento informativo que apresenta dados, análises e resultados de atividades.'
  },
  ATA: { 
    nome: 'Ata', 
    cor: 'bg-teal-500',
    descricao: 'Registro formal das discussões e decisões tomadas em reunião ou assembleia.'
  },
  PROPOSTA: { 
    nome: 'Proposta', 
    cor: 'bg-cyan-500',
    descricao: 'Documento comercial ou técnico com oferta de serviços, produtos ou soluções.'
  },
  NOTA_FISCAL: { 
    nome: 'Nota Fiscal', 
    cor: 'bg-green-500',
    descricao: 'Comprovante fiscal de venda ou prestação de serviço com dados tributários.'
  },
  OFICIO: { 
    nome: 'Ofício', 
    cor: 'bg-slate-500',
    descricao: 'Comunicação formal entre órgãos públicos ou autoridades administrativas.'
  },
  MEMORANDO: { 
    nome: 'Memorando', 
    cor: 'bg-zinc-500',
    descricao: 'Comunicação interna breve e objetiva entre setores de uma organização.'
  },
  LAUDO: { 
    nome: 'Laudo', 
    cor: 'bg-rose-500',
    descricao: 'Documento técnico ou médico com análise detalhada e conclusões especializadas.'
  },
  CERTIDAO: { 
    nome: 'Certidão', 
    cor: 'bg-orange-500',
    descricao: 'Documento oficial que atesta fatos registrados em órgãos públicos ou cartórios.'
  },
  PROCURAÇÃO: { 
    nome: 'Procuração', 
    cor: 'bg-violet-500',
    descricao: 'Instrumento legal que confere poderes a terceiro para representação jurídica.'
  },
  RELATORIO_FINANCEIRO: { 
    nome: 'Relatório Financeiro', 
    cor: 'bg-lime-500',
    descricao: 'Demonstrativo contábil com balanços, receitas, despesas e indicadores financeiros.'
  },
  DESPACHO: { 
    nome: 'Despacho', 
    cor: 'bg-sky-500',
    descricao: 'Decisão administrativa ou judicial sobre processo, solicitação ou expediente.'
  },
  PLANTA: { 
    nome: 'Planta', 
    cor: 'bg-fuchsia-500',
    descricao: 'Desenho técnico arquitetônico ou de engenharia com especificações de projeto.'
  },
  DESCONHECIDO: { 
    nome: 'Desconhecido', 
    cor: 'bg-gray-500',
    descricao: 'Tipo de documento não identificado pelo sistema de classificação.'
  }
} as const

export const API_CONFIG = {
  BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080',
  ANTHROPIC_API_URL: 'https://api.anthropic.com/v1/messages',
  ANTHROPIC_MODEL: 'claude-sonnet-4-20250514',
} as const

export const FILE_CONFIG = {
  ACCEPTED_FORMATS: '.pdf,.doc,.docx,.txt',
  MAX_FILE_SIZE: 10 * 1024 * 1024, 
} as const
