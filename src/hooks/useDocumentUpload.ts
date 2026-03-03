'use client'

import { useState, useCallback } from 'react'
import { ProcessamentoResponse, DocumentAnalysis } from '@/types/document.types'
import { processarArquivo, gerarAnaliseIA } from '@/actions/document.actions'
import { ErrorType } from '@/components/upload/ErrorModal'

const ACCEPTED_MIME = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
]
const ACCEPTED_EXT = ['.pdf', '.doc', '.docx', '.txt']

function categorizeError(message: string): ErrorType {
  const msg = message.toLowerCase()
  if (msg.includes('muito grande') || msg.includes('body exceeded') || msg.includes('413')) return 'size'
  if (msg.includes('formato') || msg.includes('tipo de arquivo') || msg.includes('não suportado') || msg.includes('415')) return 'format'
  if (msg.includes('inacessível') || msg.includes('indisponível') || msg.includes('502') || msg.includes('503')) return 'backend'
  if (msg.includes('servidor') || msg.includes('backend') || msg.includes('falha ao processar')) return 'backend'
  if (msg.includes('hugging') || msg.includes('api do') || msg.includes('ia')) return 'ai'
  if (typeof navigator !== 'undefined' && !navigator.onLine) return 'offline'
  if (msg.includes('json') || msg.includes('parse') || msg.includes('leitura') || msg.includes('corrompido')) return 'parse'
  return 'generic'
}

export function useDocumentUpload() {
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [resultado, setResultado] = useState<ProcessamentoResponse | null>(null)
  const [analiseIA, setAnaliseIA] = useState<DocumentAnalysis | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [errorType, setErrorType] = useState<ErrorType>('generic')

  const triggerError = (message: string, type?: ErrorType) => {
    setError(message)
    setErrorType(type ?? categorizeError(message))
  }

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      await uploadFile(files[0])
    }
  }, [])

  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      await uploadFile(files[0])
    }
  }, [])

  const uploadFile = async (file: File) => {
    const MAX_SIZE = 10 * 1024 * 1024
    if (file.size > MAX_SIZE) {
      const tamanhoMB = (file.size / (1024 * 1024)).toFixed(1)
      triggerError(`Arquivo muito grande (${tamanhoMB} MB). O limite é 10 MB.`, 'size')
      return
    }

    const ext = '.' + file.name.split('.').pop()?.toLowerCase()
    if (!ACCEPTED_MIME.includes(file.type) && !ACCEPTED_EXT.includes(ext)) {
      triggerError(`Formato “${ext}” não suportado. Use PDF, DOC, DOCX ou TXT.`, 'format')
      return
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      triggerError('Sem conexão com a internet.', 'offline')
      return
    }

    setIsProcessing(true)
    setResultado(null)
    setAnaliseIA(null)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const data = await processarArquivo(formData)
      setResultado(data)

      const analise = await gerarAnaliseIA(data)
      setAnaliseIA(analise)

      if (analise.tipoClassificado) {
        setResultado({ ...data, tipoDocumento: analise.tipoClassificado })
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao processar arquivo'
      triggerError(errorMessage)
    } finally {
      setIsProcessing(false)
    }
  }

  const reset = useCallback(() => {
    setResultado(null)
    setAnaliseIA(null)
    setError(null)
    setErrorType('generic')
    setIsDragging(false)
  }, [])

  const dismissError = useCallback(() => {
    setError(null)
    setErrorType('generic')
  }, [])

  return {
    isDragging,
    isProcessing,
    resultado,
    analiseIA,
    error,
    errorType,
    dismissError,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileSelect,
    reset,
  }
}
