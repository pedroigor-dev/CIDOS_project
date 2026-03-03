'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Loader2, MessageSquare, X } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChatMessage } from '@/types/document.types'

interface DocumentChatProps {
  messages: ChatMessage[]
  isLoading: boolean
  error: string | null
  onSendMessage: (message: string) => void
  onClose?: () => void
}

export function DocumentChat({
  messages,
  isLoading,
  error,
  onSendMessage,
  onClose,
}: DocumentChatProps) {
  const [inputValue, setInputValue] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const [shouldRender, setShouldRender] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue)
      setInputValue('')
    }
  }

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => {
      setShouldRender(false)
      onClose && onClose()
    }, 300)
  }

  const suggestoes = [
    '📋 Qual é o resumo deste documento?',
    '🔍 Quais são os pontos principais?',
    '💡 O que mais se destaca aqui?',
    '📊 Há informações importantes que preciso saber?',
  ]

  if (!shouldRender) return null

  return (
    <Card
      className={`fixed inset-0 z-50 flex flex-col w-screen h-screen max-w-none max-h-none bg-white/95 backdrop-blur-sm shadow-none border-0 rounded-none sm:static sm:h-full sm:w-full sm:max-w-3xl sm:mx-auto sm:rounded-2xl px-0 sm:px-0 transition-all duration-300 ease-in-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
    >
      <div className="flex items-center justify-between p-3 sm:p-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-slate-800">CIDOS IA</h3>
            <p className="text-sm text-slate-600">Pergunte sobre o documento</p>
          </div>
        </div>
        {onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            className="h-10 w-10 p-0 hover:bg-slate-200 rounded-lg"
          >
            <X className="w-5 h-5" />
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-2 sm:p-6 space-y-4">
        {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-4 sm:p-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mb-4">
              <Bot className="w-10 h-10 text-blue-600" />
            </div>
            <h4 className="font-semibold text-xl text-slate-800 mb-2">
              Olá! Como posso ajudar?
            </h4>
            <p className="text-slate-600 mb-8 max-w-md">
              Faça perguntas sobre o documento que você enviou
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 w-full sm:max-w-2xl mx-auto">
              {suggestoes.map((sugestao, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputValue(sugestao.replace(/^[^\s]+\s/, ''))}
                  className="text-base text-left p-3 sm:p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all hover:shadow-md hover:border-slate-300"
                >
                  {sugestao}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-4 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}
                
                <div
                  className={`w-full sm:max-w-full rounded-2xl px-2 sm:px-6 py-3 sm:py-4 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  <p className="text-base whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </p>
                  <span className="text-xs opacity-70 mt-2 block">
                    {message.timestamp.toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                {message.role === 'user' && (
                  <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-4 justify-start">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-slate-100 rounded-2xl px-5 py-4">
                  <Loader2 className="w-5 h-5 animate-spin text-slate-600" />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {error && (
        <div className="px-6 py-3 bg-red-50 border-t border-red-200">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-3 sm:p-6 border-t border-slate-200 bg-slate-50">
        <div className="flex gap-2 sm:gap-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Digite sua pergunta..."
            disabled={isLoading}
            className="flex-1 px-3 sm:px-6 py-3 sm:py-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-100 disabled:cursor-not-allowed text-base"
          />
          <Button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-xl disabled:opacity-50 h-auto text-base"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </div>
      </form>
    </Card>
  )
}