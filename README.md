# CIDOS - Classificador Inteligente de Documentos

> Sistema web moderno para classificação automática e análise inteligente de documentos, utilizando IA de ponta via Hugging Face.

## Visão Geral

O CIDOS é uma aplicação web desenvolvida com **Next.js** e **React**, focada em facilitar o upload, classificação e análise de documentos diversos. Utiliza inteligência artificial para identificar o tipo de documento, gerar descrições criativas e permitir conversas contextuais sobre o conteúdo enviado.

## Principais Funcionalidades

- **Upload de documentos** (PDF, DOC, DOCX, TXT)
- **Classificação automática** do tipo de documento
- **Análise inteligente** com IA (descrição criativa, ícone, resumo)
- **Chat contextual** sobre o documento processado
- **Interface moderna e responsiva** (UI customizada, animações, badges coloridas)

## Tecnologias & Bibliotecas Utilizadas

- **Next.js**: Framework React para SSR, rotas e otimização
- **React**: UI declarativa e componentes reutilizáveis
- **Tailwind CSS**: Estilização utilitária e responsiva
- **Lucide React**: Ícones SVG modernos
- **Radix UI**: Componentes acessíveis e flexíveis
- **class-variance-authority, clsx, tailwind-merge**: Utilitários para composição de classes CSS
- **Hugging Face**: Plataforma de IA para análise e chat inteligente
- **Meta-Llama 3 (Hugging Face)**: Modelo de linguagem avançado para análise e conversação
- **ESLint**: Padronização e qualidade de código
- **TypeScript**: Tipagem estática para maior robustez

## Hugging Face: O Coração da Inteligência

A aplicação utiliza a API do **Hugging Face** para:
- Gerar análises inteligentes dos documentos enviados (descrição, ícone, resumo)
- Permitir conversas contextuais sobre o conteúdo do documento
- Utilizar o modelo **Meta-Llama 3** para respostas precisas, criativas e em português

**Por que Hugging Face é importante?**
> Hugging Face oferece acesso a modelos de IA de última geração, garantindo análises profundas, respostas naturais e flexibilidade para evoluir o sistema conforme novas demandas. É a ponte entre o frontend moderno e a inteligência artificial de alto nível.

## Instalação & Uso

1. **Clone o repositório:**
	```bash
	git clone <url-do-repo>
	cd automacaopt1web
	```
2. **Instale as dependências:**
	```bash
	npm install
	# ou
	yarn install
	```
3. **Configure as variáveis de ambiente:**
	- Crie um arquivo `.env.local` com sua chave da API Hugging Face:
	  ```env
	  HUGGINGFACE_API_KEY=seu_token_aqui
	  NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
	  ```
4. **Inicie o servidor de desenvolvimento:**
	```bash
	npm run dev
	```
5. **Acesse:** [http://localhost:3000](http://localhost:3000)

## Estrutura do Projeto

```
├── src/
│   ├── actions/           # Funções de processamento e integração com IA
│   ├── app/               # Páginas e layout principal
│   ├── components/        # Componentes UI e upload
│   ├── hooks/             # Hooks customizados para upload e chat
│   ├── lib/               # Constantes e utilitários
│   ├── types/             # Tipos TypeScript
│   └── ...
├── public/                # Assets públicos (logo, imagens)
├── package.json           # Dependências e scripts
├── README.md              # Este arquivo
└── ...
```

## Principais Componentes

- **UploadZone**: Área para arrastar ou selecionar arquivos
- **ResultCard**: Exibe resultado da classificação e análise IA
- **DocumentChat**: Chat inteligente sobre o documento
- **UI Components**: Botões, badges, cards estilizados

## Segurança

- A chave da API Hugging Face deve ser mantida em segredo (arquivo `.env.local`)
- O backend pode ser configurado via `NEXT_PUBLIC_BACKEND_URL`

## Referências & Links Úteis

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Hugging Face](https://huggingface.co/)
- [Meta-Llama 3](https://huggingface.co/meta-llama)
- [Lucide Icons](https://lucide.dev/)

## Contribua!

Sugestões, melhorias e PRs são bem-vindos! Abra uma issue ou envie seu pull request.

## Licença

Este projeto é distribuído sob a licença MIT.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
