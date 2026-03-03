'use client'

import { useDocumentUpload } from '@/hooks/useDocumentUpload'
import { UploadZone } from './UploadZone'
import { ResultCard } from './ResultCard'
import { ErrorModal } from './ErrorModal'

export function DocumentUploadClient() {
  const {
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
  } = useDocumentUpload()

  return (
    <div className="w-full max-w-2xl">
      {!resultado ? (
        <UploadZone
          isDragging={isDragging}
          isProcessing={isProcessing}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onFileSelect={handleFileSelect}
        />
      ) : (
        <ResultCard
          resultado={resultado}
          analiseIA={analiseIA}
          onReset={reset}
        />
      )}

      {error && (
        <ErrorModal
          message={error}
          errorType={errorType}
          onClose={dismissError}
        />
      )}
    </div>
  )
}
