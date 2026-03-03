export interface ProcessamentoResponse {
  nomeFinal: string
  nomeOriginal: string
  status: string
  tipoDocumento: string
  textoExtraido?: string
}

export interface DocumentAnalysis {
  tipo: string
  descricao: string
  icone: string
  tipoClassificado?: string
}

export interface TipoDocumentoInfo {
  nome: string
  cor: string
  descricao: string
}

export type TiposDocumentoMap = Record<string, TipoDocumentoInfo>

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface ChatState {
  messages: ChatMessage[]
  isLoading: boolean
  error: string | null
}