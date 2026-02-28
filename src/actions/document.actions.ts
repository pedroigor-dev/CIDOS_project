'use server'

import { ProcessamentoResponse, DocumentAnalysis, ChatMessage } from '@/types/document.types'
import { API_CONFIG, TIPOS_DOCUMENTO } from '@/lib/constants'

export async function processarArquivo(formData: FormData): Promise<ProcessamentoResponse> {
  try {
    const response = await fetch(`${API_CONFIG.BACKEND_URL}/api/arquivos/upload`, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Erro ao processar arquivo no backend')
    }

    const data: ProcessamentoResponse = await response.json()
    return data
  } catch (error) {
    console.error('Erro no processamento:', error)
    throw new Error('Falha ao processar o arquivo')
  }
}

export async function gerarAnaliseIA(
  dados: ProcessamentoResponse
): Promise<DocumentAnalysis> {
  
  try {
    const tipoInfo = TIPOS_DOCUMENTO[dados.tipoDocumento] || TIPOS_DOCUMENTO.DESCONHECIDO
    

    const response = await fetch('https://router.huggingface.co/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'meta-llama/Meta-Llama-3-8B-Instruct',
        messages: [
          {
            role: 'system',
            content: 'Você é um assistente brasileiro especializado em análise de documentos. Responda SEMPRE em português do Brasil e APENAS em formato JSON puro, sem markdown.'
          },
          {
            role: 'user',
            content: `Analise este documento:
- Tipo: ${tipoInfo.nome}
- Nome: ${dados.nomeOriginal}

Crie uma descrição criativa e profissional.

Responda APENAS este JSON (sem \`\`\`, sem explicações):
{"tipo": "${tipoInfo.nome}", "descricao": "sua descrição criativa de 1-2 frases", "icone": "emoji apropriado"}`
          }
        ],
        temperature: 0.7,
        max_tokens: 200,
      }),
    })


    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Erro da API:', errorText)
      throw new Error('Erro na API do Hugging Face')
    }

    const aiData = await response.json()

    const textoResposta = aiData.choices[0].message.content.trim()

    const jsonLimpo = textoResposta
      .replace(/```json|```/g, '')
      .replace(/^[^{]*/, '')
      .replace(/[^}]*$/, '')
      .trim()

    const analise: DocumentAnalysis = JSON.parse(jsonLimpo)
    
    return analise
  } catch (error) {
    console.error('💥 Erro na análise IA:', error)
    
    const tipoInfo = TIPOS_DOCUMENTO[dados.tipoDocumento] || TIPOS_DOCUMENTO.DESCONHECIDO
    return {
      tipo: tipoInfo.nome,
      descricao: tipoInfo.descricao,
      icone: '📄'
    }
  }
}

export async function conversarSobreDocumento(
  mensagemUsuario: string,
  historicoChat: ChatMessage[],
  dadosDocumento: ProcessamentoResponse
): Promise<string> {
  
  try {
    const tipoInfo = TIPOS_DOCUMENTO[dadosDocumento.tipoDocumento] || TIPOS_DOCUMENTO.DESCONHECIDO
    
    const contextoDocumento = `
INFORMAÇÕES DO DOCUMENTO:
- Tipo: ${tipoInfo.nome}
- Nome: ${dadosDocumento.nomeOriginal}
- Status: ${dadosDocumento.status}

CONTEÚDO DO DOCUMENTO:
${dadosDocumento.textoExtraido || 'Conteúdo não disponível'}

---
Você é um assistente especializado em análise de documentos brasileiros. Analise o documento acima e responda às perguntas do usuário de forma clara, objetiva e profissional em português do Brasil.
`

    const mensagens = [
      {
        role: 'system',
        content: contextoDocumento
      },
      ...historicoChat.slice(-5).map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      {
        role: 'user',
        content: mensagemUsuario
      }
    ]

    const response = await fetch('https://router.huggingface.co/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'meta-llama/Meta-Llama-3-8B-Instruct',
        messages: mensagens,
        temperature: 0.6,
        max_tokens: 500, 
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Erro da API:', errorText)
      throw new Error('Erro ao conversar com a IA')
    }

    const aiData = await response.json()
    const respostaIA = aiData.choices[0].message.content.trim()
    
    return respostaIA
  } catch (error) {
    console.error('💥 Erro na conversa:', error)
    throw new Error('Não foi possível processar sua mensagem. Tente novamente.')
  }
}
