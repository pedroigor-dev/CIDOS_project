'use client'

import { useState, useCallback } from 'react'
import { ProcessamentoResponse, DocumentAnalysis } from '@/types/document.types'
import { processarArquivo, gerarAnaliseIA } from '@/actions/document.actions'

export function useDocumentUpload() {
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [resultado, setResultado] = useState<ProcessamentoResponse | null>(null)
  const [analiseIA, setAnaliseIA] = useState<DocumentAnalysis | null>(null)
  const [error, setError] = useState<string | null>(null)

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
      setError(errorMessage)
      setResultado({
        nomeFinal: '',
        nomeOriginal: file.name,
        status: 'Erro ao processar',
        tipoDocumento: 'DESCONHECIDO'
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const reset = useCallback(() => {
    setResultado(null)
    setAnaliseIA(null)
    setError(null)
    setIsDragging(false)
  }, [])

  return {
    isDragging,
    isProcessing,
    resultado,
    analiseIA,
    error,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileSelect,
    reset,
  }
}
