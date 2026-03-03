'use server'

import { ProcessamentoResponse, DocumentAnalysis, ChatMessage } from '@/types/document.types'
import { API_CONFIG, TIPOS_DOCUMENTO } from '@/lib/constants'

export async function processarArquivo(formData: FormData): Promise<ProcessamentoResponse> {
  try {
    let response: Response
    try {
      response = await fetch(`${API_CONFIG.BACKEND_URL}/api/arquivos/upload`, {
        method: 'POST',
        body: formData,
      })
    } catch {
      console.error('❌ Backend inacessível em:', API_CONFIG.BACKEND_URL)
      throw new Error('Servidor de processamento inacessível. Verifique se o backend está rodando.')
    }

    if (!response.ok) {
      let detalhe = ''
      try {
        const corpo = await response.text()
        detalhe = corpo ? ` — ${corpo}` : ''
        console.error(`❌ Backend retornou ${response.status} ${response.statusText}${detalhe}`)
      } catch { /* ignora */ }

      if (response.status === 413) throw new Error('Arquivo muito grande. O servidor recusou o envio.')
      if (response.status === 415) throw new Error('Formato de arquivo não suportado pelo servidor.')
      if (response.status === 503 || response.status === 502) throw new Error('Servidor temporariamente indisponível. Tente novamente em instantes.')
      throw new Error(`Erro ao processar arquivo no servidor (${response.status})${detalhe}`)
    }

    const data: ProcessamentoResponse = await response.json()
    return data
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Erro desconhecido ao processar o arquivo'
    console.error('❌ processarArquivo:', msg)
    throw new Error(msg)
  }
}

export async function gerarAnaliseIA(
  dados: ProcessamentoResponse
): Promise<DocumentAnalysis> {

  const tipoInfo = TIPOS_DOCUMENTO[dados.tipoDocumento] || TIPOS_DOCUMENTO.DESCONHECIDO
  const textoConteudo = (dados.textoExtraido || '').trim()

  console.log('tipoDocumento do backend:', dados.tipoDocumento)
  console.log('textoExtraido (primeiros 200 chars):', textoConteudo.slice(0, 200) || '⚠️ VAZIO')

  if (textoConteudo.length < 80) {
    console.warn('textoExtraido muito curto ou vazio. Mantendo tipo do backend:', dados.tipoDocumento)
    return {
      tipo: tipoInfo.nome,
      descricao: tipoInfo.descricao,
      icone: '📄',
      tipoClassificado: dados.tipoDocumento,
    }
  }

  try {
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
            content: 'Você é um classificador de documentos brasileiros. Responda SOMENTE com JSON puro, sem markdown, sem explicações.'
          },
          {
            role: 'user',
            content: `Classifique o tipo deste documento com base no conteúdo abaixo.

Nome do arquivo: ${dados.nomeOriginal}

Conteúdo:
${textoConteudo.slice(0, 1500)}

Use EXATAMENTE um dos valores do enum abaixo para "tipoClassificado":
CURRICULO, BAREMA, PARECER_TECNICO, INGRESSO, CONTRATO, RELATORIO, ATA, PROPOSTA, NOTA_FISCAL, OFICIO, MEMORANDO, LAUDO, CERTIDAO, PROCURAÇÃO, RELATORIO_FINANCEIRO, DESPACHO, PLANTA, DESCONHECIDO

Dicas:
- Edital de processo seletivo para INGRESSO de estudantes em instituição de ensino → INGRESSO
- Edital de concurso público para contratação de servidores/funcionários → OFICIO
- Chamada pública, comunicado oficial entre órgãos → OFICIO
- Tabela de critérios e pontuações para avaliar candidatos → BAREMA
- Declaração de compra/venda com CNPJ e impostos → NOTA_FISCAL

Responda APENAS este JSON:
{"tipo": "nome em português", "descricao": "1-2 frases sobre o documento", "icone": "emoji", "tipoClassificado": "VALOR_ENUM"}`
          }
        ],
        temperature: 0.2,
        max_tokens: 200,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Erro da API HuggingFace:', errorText)
      throw new Error('Erro na API do Hugging Face')
    }

    const aiData = await response.json()
    const textoResposta = aiData.choices[0].message.content.trim()
    console.log('🤖 Resposta bruta da IA:', textoResposta)

    const jsonLimpo = textoResposta
      .replace(/```json|```/g, '')
      .replace(/^[^{]*/, '')
      .replace(/[^}]*$/, '')
      .trim()

    const analise: DocumentAnalysis = JSON.parse(jsonLimpo)
    console.log('✅ Classificação da IA:', analise.tipoClassificado)

    return analise
  } catch (error) {
    console.error('💥 Erro na análise IA:', error)

    return {
      tipo: tipoInfo.nome,
      descricao: tipoInfo.descricao,
      icone: '📄',
      tipoClassificado: dados.tipoDocumento,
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
