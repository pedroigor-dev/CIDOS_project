'use client'

import { useState, useCallback } from 'react'
import { ChatMessage, ProcessamentoResponse } from '@/types/document.types'
import { conversarSobreDocumento } from '@/actions/document.actions'

export function useDocumentChat(dadosDocumento: ProcessamentoResponse | null) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const enviarMensagem = useCallback(async (mensagem: string) => {
    if (!dadosDocumento || !mensagem.trim()) return

    setIsLoading(true)
    setError(null)

    const mensagemUsuario: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: mensagem.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, mensagemUsuario])

    try {
      const respostaIA = await conversarSobreDocumento(
        mensagem,
        messages,
        dadosDocumento
      )

      const mensagemIA: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: respostaIA,
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, mensagemIA])
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao processar mensagem'
      setError(errorMessage)
      
      setMessages(prev => prev.filter(m => m.id !== mensagemUsuario.id))
    } finally {
      setIsLoading(false)
    }
  }, [dadosDocumento, messages])

  const limparChat = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return {
    messages,
    isLoading,
    error,
    enviarMensagem,
    limparChat,
  }
}