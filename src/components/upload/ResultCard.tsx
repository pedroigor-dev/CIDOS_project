'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, Sparkles, MessageSquare } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ProcessamentoResponse, DocumentAnalysis } from '@/types/document.types'
import { TIPOS_DOCUMENTO } from '@/lib/constants'
import { DocumentChat } from './DocumentChat'
import { useDocumentChat } from '@/hooks/useDocumentChat'

interface ResultCardProps {
  resultado: ProcessamentoResponse
  analiseIA: DocumentAnalysis | null
  onReset: () => void
}

export function ResultCard({ resultado, analiseIA, onReset }: ResultCardProps) {
  const [showChat, setShowChat] = useState(false)
  const tipoInfo = TIPOS_DOCUMENTO[resultado.tipoDocumento] || TIPOS_DOCUMENTO.DESCONHECIDO
  const hasError = resultado.status.includes('Erro')

  const { messages, isLoading, error, enviarMensagem } = useDocumentChat(resultado)

  return (
    <>
      {/* Card Principal - sempre visível */}
      <div className="flex justify-center items-start py-8 w-full">
        <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0 overflow-hidden max-w-4xl w-full">
          <div className="p-8">
            {/* Header com status */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                {hasError ? (
                  <XCircle className="w-8 h-8 text-red-500" />
                ) : (
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                )}
                <div>
                  <p className="text-sm text-slate-600">Status</p>
                  <p className="font-semibold text-slate-800">{resultado.status}</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                onClick={onReset}
                className="border-slate-300 hover:bg-slate-100"
              >
                Novo Upload
              </Button>
            </div>

            {/* Tipo do documento com badge */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{analiseIA?.icone || '📄'}</span>
                <div className="flex-1">
                  <p className="text-sm text-slate-600 mb-1">Tipo Identificado</p>
                  <Badge 
                    className={`${tipoInfo.cor} text-white px-4 py-1 text-base font-semibold`}
                  >
                    {tipoInfo.nome}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Análise IA */}
            {analiseIA && (
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 mb-6 border border-indigo-100">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-indigo-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-indigo-900 mb-2">
                      Análise Inteligente
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      {analiseIA.descricao}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Botão para abrir/fechar chat */}
            {resultado.textoExtraido && (
              <Button
                onClick={() => setShowChat(!showChat)}
                className={`w-full mb-6 transition-all ${
                  showChat
                    ? 'bg-slate-600 hover:bg-slate-700'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                } text-white`}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                {showChat ? 'Fechar conversa' : 'Conversar sobre o documento'}
              </Button>
            )}

            {/* Informações do arquivo */}
            <div className="space-y-3 bg-slate-50 rounded-lg p-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-200">
                <span className="text-sm text-slate-600">Arquivo Original</span>
                <span 
                  className="text-sm font-medium text-slate-800 truncate max-w-xs" 
                  title={resultado.nomeOriginal}
                >
                  {resultado.nomeOriginal}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-slate-600">Arquivo Processado</span>
                <span 
                  className="text-sm font-medium text-slate-800 truncate max-w-xs" 
                  title={resultado.nomeFinal}
                >
                  {resultado.nomeFinal}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Chat Panel - Painel lateral deslizante (igual aos artifacts do Claude) */}
      {showChat && (
        <>
          {/* Overlay escuro de fundo */}
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300"
            onClick={() => setShowChat(false)}
          />
          
          {/* Painel do Chat - metade direita da tela */}
          <div className="fixed top-0 right-0 bottom-0 w-1/2 bg-white shadow-2xl z-50 animate-in slide-in-from-right duration-300">
            <DocumentChat
              messages={messages}
              isLoading={isLoading}
              error={error}
              onSendMessage={enviarMensagem}
              onClose={() => setShowChat(false)}
            />
          </div>
        </>
      )}
    </>
  )
}