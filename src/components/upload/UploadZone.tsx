'use client'

import { Upload, FileText } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FILE_CONFIG } from '@/lib/constants'

interface UploadZoneProps {
  isDragging: boolean
  isProcessing: boolean
  onDragOver: (e: React.DragEvent) => void
  onDragLeave: () => void
  onDrop: (e: React.DragEvent) => void
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function UploadZone({
  isDragging,
  isProcessing,
  onDragOver,
  onDragLeave,
  onDrop,
  onFileSelect,
}: UploadZoneProps) {
  return (
    <Card className="border-2 border-dashed border-slate-300 bg-white/80 backdrop-blur-sm shadow-xl">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`p-16 text-center transition-all duration-300 ${
          isDragging ? 'bg-blue-50 border-blue-400 scale-105' : ''
        }`}
      >
        {isProcessing ? (
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-200 rounded-full"></div>
              <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
            </div>
            <p className="text-slate-600 font-medium">Analisando documento...</p>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-col items-center gap-2">
              <img src="/logoCIDOS.svg" alt="Logo CIDOS" className="mx-auto w-20 h-20 object-contain drop-shadow-lg" />
            </div>
            
            <h1 className="text-3xl font-bold text-slate-800 mb-3">
              CIDOS - Classificador Inteligente de Documentos com IA
            </h1>
            <p className="text-slate-600 mb-8 text-lg">
              Arraste seu documento aqui ou clique para selecionar
            </p>

            <input
              type="file"
              onChange={onFileSelect}
              className="hidden"
              id="file-upload"
              accept={FILE_CONFIG.ACCEPTED_FORMATS}
            />
            <label htmlFor="file-upload">
              <Button 
                className="bg-gradient-to-r from-black via-gray-700 to-gray-400 hover:from-gray-900 hover:via-gray-300 hover:to-white text-white px-8 py-6 text-lg shadow-lg border border-black transition-colors duration-200"
                asChild
              >
                <span className="cursor-pointer flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Selecionar Arquivo
                </span>
              </Button>
            </label>

            <p className="text-sm text-slate-500 mt-6">
              Formatos suportados: PDF, DOC, DOCX, TXT
            </p>
          </>
        )}
      </div>
    </Card>
  )
}
