'use client'

import { useEffect } from 'react'
import { XCircle, WifiOff, FileX, HardDrive, ServerCrash, BotOff, AlertTriangle, RefreshCw, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export type ErrorType = 'size' | 'format' | 'backend' | 'ai' | 'offline' | 'parse' | 'generic'

interface ErrorModalProps {
  message: string
  errorType: ErrorType
  onClose: () => void
}

const ERROR_CONFIG: Record<ErrorType, {
  icon: React.ReactNode
  title: string
  color: string
  bgColor: string
  borderColor: string
  hint: string
}> = {
  size: {
    icon: <HardDrive className="w-10 h-10" />,
    title: 'Arquivo muito grande',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    hint: 'Tente compactar o PDF (use ilovepdf.com gratuitamente) ou divida o documento em partes menores.',
  },
  format: {
    icon: <FileX className="w-10 h-10" />,
    title: 'Formato não suportado',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    hint: 'Apenas arquivos PDF, DOC, DOCX e TXT são aceitos.',
  },
  backend: {
    icon: <ServerCrash className="w-10 h-10" />,
    title: 'Servidor indisponível',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    hint: 'O servidor de processamento está fora do ar. Aguarde alguns instantes e tente novamente.',
  },
  ai: {
    icon: <BotOff className="w-10 h-10" />,
    title: 'IA temporariamente indisponível',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    hint: 'O serviço de inteligência artificial está com instabilidade. O documento foi recebido, tente analisar novamente em alguns momentos.',
  },
  offline: {
    icon: <WifiOff className="w-10 h-10" />,
    title: 'Sem conexão com a internet',
    color: 'text-slate-600',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-200',
    hint: 'Verifique sua conexão Wi-Fi ou dados móveis e tente novamente.',
  },
  parse: {
    icon: <FileX className="w-10 h-10" />,
    title: 'Não foi possível ler o arquivo',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    hint: 'O arquivo pode estar corrompido ou protegido por senha. Tente exportar novamente ou remover a senha do PDF.',
  },
  generic: {
    icon: <AlertTriangle className="w-10 h-10" />,
    title: 'Ocorreu um erro inesperado',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    hint: 'Algo deu errado durante o processamento. Tente novamente ou use um arquivo diferente.',
  },
}

export function ErrorModal({ message, errorType, onClose }: ErrorModalProps) {
  const config = ERROR_CONFIG[errorType]

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="error-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className={`
          relative w-full sm:max-w-md
          ${config.bgColor} ${config.borderColor}
          border-0 sm:border
          rounded-t-3xl sm:rounded-2xl
          shadow-2xl
          animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-300
          p-6 pb-8 sm:p-8
        `}
      >
        <div className="flex justify-center mb-4 sm:hidden">
          <div className="w-10 h-1 rounded-full bg-slate-300" />
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 hidden sm:flex items-center justify-center w-8 h-8 rounded-full hover:bg-black/10 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-4 h-4 text-slate-500" />
        </button>

        <div className={`flex justify-center mb-4 ${config.color}`}>
          {config.icon}
        </div>

        <h2
          id="error-modal-title"
          className={`text-xl font-bold text-center mb-2 ${config.color}`}
        >
          {config.title}
        </h2>

        <p className="text-sm text-slate-600 text-center mb-3 leading-relaxed">
          {message}
        </p>

        <div className={`rounded-xl border ${config.borderColor} bg-white/60 p-3 mb-6`}>
          <p className="text-xs text-slate-500 text-center leading-relaxed">
            💡 {config.hint}
          </p>
        </div>

        <Button
          onClick={onClose}
          className="w-full h-12 text-base font-semibold bg-slate-800 hover:bg-slate-700 text-white rounded-xl"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Tentar novamente
        </Button>
      </div>
    </div>
  )
}
