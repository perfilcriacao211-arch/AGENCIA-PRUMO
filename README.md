# Agência Prumo

Site comercial em React, TypeScript, Tailwind CSS e Vite para a Agência Prumo, com demonstrações interativas por segmento, seleção de pacotes e serviços avulsos, cálculo de investimento, página de entrada `/instagram` para link da bio e encaminhamento para o WhatsApp.

## Publicação na Vercel

O arquivo `vercel.json` garante o redirecionamento direto e o recarregamento da rota `/instagram` em produção. Configure o projeto na Vercel com os parâmetros abaixo:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install` (ou padrão detectado pelo gerenciador)

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build de produção e testes

```bash
npm run lint
npm run build
npx tsx --test src/utils/pricing.test.ts src/utils/demos.test.ts
```

## Arquivo de configuração principal

Os dados de contato, número de WhatsApp (`5567993001864`), preços em centavos, descrições, dúvidas frequentes e exemplos das demonstrações estão centralizados em `src/config/agencyConfig.ts`.
