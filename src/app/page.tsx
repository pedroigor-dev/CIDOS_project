import { DocumentUploadClient } from '@/components/upload/DocumentUploadClient'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CIDOS',
  description: 'Sistema automático de classificação de documentos com IA',
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <DocumentUploadClient />
    </main>
  )
}
