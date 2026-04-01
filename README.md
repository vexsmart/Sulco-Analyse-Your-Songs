# SULCO

Analisador de letras musicais frase por frase, com tradução e contexto gerados por IA.

---

## O que é

SULCO busca a letra de uma música e usa o Google Gemini para analisar cada verso individualmente — traduzindo, explicando o significado e oferecendo uma visão geral ao final. A interface segue a estética **Vinyl Brutalism**: encarte de LP envelhecido, tipografia serif dominante, tons âmbar e espresso.

## Funcionalidades

- Busca automática de letras por título e artista (via [lrclib.net](https://lrclib.net))
- Fallback para cola manual da letra
- Análise frase por frase: tradução + significado contextual
- Visão geral da música ao final da análise
- Toggle PT-BR / EN
- Histórico de análises salvo em localStorage
- Favoritos salvos em localStorage
- Compartilhar análise via URL (base64 encoded)

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React 18 + Vite + TypeScript |
| Styling | Tailwind CSS + CSS custom (grain, vinyl) |
| Backend | Express + Node.js + TypeScript |
| IA | Google Gemini 1.5 Flash |
| Letras | lrclib.net (via proxy backend) |
| Storage | localStorage |

## Instalação

```bash
npm install
```

Crie um arquivo `.env` na raiz com:

```env
GEMINI_API_KEY=sua_chave_aqui
```

## Desenvolvimento

```bash
npm run dev
```

Inicia o servidor Express (porta 3001) e o Vite (porta 5173) em paralelo.

## Build

```bash
npm run build
```

## Estrutura

```
sulco/
├── server/
│   ├── index.ts              # Express server
│   ├── routes/
│   │   ├── lyrics.ts         # GET /api/lyrics/search
│   │   └── analyze.ts        # POST /api/analyze
│   └── services/
│       ├── gemini.ts
│       └── lrclib.ts
└── src/
    ├── App.tsx
    ├── components/           # UI components
    ├── hooks/                # useAnalysis, useHistory, useFavorites
    ├── services/api.ts       # Client fetch wrapper
    ├── types/index.ts
    └── i18n/                 # Strings PT-BR e EN
```

## API

### `GET /api/lyrics/search`

Parâmetros: `title`, `artist`

Retorna a letra da música e metadados (álbum, artista).

### `POST /api/analyze`

Body: `{ lyrics, title, artist, lang }`

Retorna análise frase por frase gerada pelo Gemini.
