# Portfólio — Carlos Eduardo Tonhá

Site pessoal de portfólio: CRM, automação com n8n, IA aplicada a operações e desenvolvimento de sistemas web.

## Stack

React 19 + TypeScript + Vite + Tailwind CSS. Página única, sem dependências de UI externas.

## Comandos

```bash
npm install        # instalar dependências
npm run dev        # servidor de desenvolvimento (porta 3000)
npm run build      # build de produção → dist/
npm run preview    # servir o build de produção
```

## Publicação

Publicado via GitHub Pages com GitHub Actions (`.github/workflows/deploy.yml`): cada push na branch `main` gera o build e publica automaticamente em https://carlosgestor.github.io/meu-portfolio/

## Regenerar imagem de compartilhamento e favicons

```bash
python scripts/gerar-compartilhamento.py
```

Gera `public/og-image.jpg` (1200×630), `public/apple-touch-icon.png` e `public/favicon-32.png` a partir de `src/assets/foto.jpg`.
