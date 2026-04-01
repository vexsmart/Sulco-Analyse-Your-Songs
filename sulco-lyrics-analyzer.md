# SULCO — Analisador de Letras Musicais
## Plan: sulco-lyrics-analyzer

**Type:** WEB
**Agent:** frontend-specialist + backend-specialist
**Date:** 2026-03-28
**Status:** IMPLEMENTATION

---

## Overview

SULCO é um SPA (React + Vite) com backend Express que busca letras de músicas e usa a API Gemini para analisar frase por frase, traduzindo e explicando o significado de cada verso. Interface com estética Vinyl Brutalism — encarte de LP envelhecido, tipografia serif dominante, âmbar e espresso.

---

## Success Criteria

- [ ] Usuário busca música por nome + artista e letra é buscada automaticamente
- [ ] Fallback para cola manual da letra
- [ ] Gemini analisa frase por frase com tradução + significado
- [ ] Visão geral da música ao final
- [ ] Toggle PT-BR / EN
- [ ] Histórico salvo em localStorage
- [ ] Favoritos salvos em localStorage
- [ ] Compartilhar análise (copy link encoded)
- [ ] Info da música (artista, álbum via lrclib)
- [ ] Design Vinyl Brutalism único e memorável

---

## Tech Stack

| Camada | Tecnologia | Motivo |
|--------|-----------|--------|
| Frontend | React 18 + Vite + TypeScript | SPA, HMR rápido, type safety |
| Styling | Tailwind CSS + CSS custom | Utility + texturas grain/vinyl |
| Backend | Express + Node.js + TypeScript | Proxy seguro para API keys |
| AI | Google Gemini 1.5 Flash | Análise + tradução |
| Letras (1) | lrclib.net | Gratuito, sem auth, CORS ok via backend |
| Letras (2) | Vagalume API | Foco em músicas BR |
| Letras (3) | Manual paste | Fallback sempre disponível |
| i18n | Objeto de strings PT/EN | Sem lib externa |
| Storage | localStorage | Histórico + favoritos |

---

## File Structure

```
D:\dev\Warp\sulco\
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── .env.example
├── .env                    # GEMINI_API_KEY, VAGALUME_API_KEY
├── server/
│   ├── index.ts            # Express server (porta 3001)
│   ├── routes/
│   │   ├── lyrics.ts       # GET /api/lyrics/search
│   │   └── analyze.ts      # POST /api/analyze
│   └── services/
│       ├── gemini.ts       # Gemini API service
│       ├── lrclib.ts       # lrclib.net service
│       └── vagalume.ts     # Vagalume service
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css           # Grain, fontes, tokens de cor
    ├── types/index.ts
    ├── i18n/
    │   ├── pt.ts
    │   └── en.ts
    ├── services/api.ts     # Client-side fetch wrapper
    ├── hooks/
    │   ├── useAnalysis.ts
    │   ├── useHistory.ts
    │   └── useFavorites.ts
    └── components/
        ├── Header.tsx
        ├── SearchBar.tsx
        ├── LyricsInput.tsx
        ├── VinylSpinner.tsx
        ├── AnalysisView.tsx
        ├── PhraseCard.tsx
        ├── OverviewCard.tsx
        ├── SongHistory.tsx
        ├── FavoritesList.tsx
        └── LanguageToggle.tsx
```

---

## Task Breakdown

### T1 — Project Bootstrap
**Agent:** backend-specialist
**INPUT:** Nada
**OUTPUT:** package.json, vite.config.ts, tsconfig, tailwind, postcss configurados
**VERIFY:** `npm install` roda sem erro, `npm run dev` inicia

### T2 — Express Backend
**Agent:** backend-specialist
**INPUT:** T1 completo
**OUTPUT:** server/index.ts + routes lyrics + analyze + services gemini/lrclib/vagalume
**VERIFY:** `GET /api/lyrics/search?title=Sweet%20Disposition&artist=The%20Temper%20Trap` retorna letra

### T3 — Types + i18n + API client
**Agent:** frontend-specialist
**INPUT:** T1 completo
**OUTPUT:** types/index.ts, i18n/pt.ts, i18n/en.ts, services/api.ts
**VERIFY:** TypeScript compila sem erro

### T4 — Hooks (useAnalysis, useHistory, useFavorites)
**Agent:** frontend-specialist
**INPUT:** T3 completo
**OUTPUT:** 3 custom hooks com lógica de negócio
**VERIFY:** hooks exportam corretamente, localStorage funciona

### T5 — Design System (index.css + tailwind.config)
**Agent:** frontend-specialist
**INPUT:** T1 completo
**OUTPUT:** Tokens de cor, fontes (Playfair Display + DM Mono), grain texture, animações
**VERIFY:** Classes customizadas disponíveis no Tailwind

### T6 — Componentes UI
**Agent:** frontend-specialist
**INPUT:** T3 + T4 + T5
**OUTPUT:** Todos os componentes em src/components/
**VERIFY:** App renderiza sem crash, design Vinyl Brutalism visível

### T7 — App.tsx + integração final
**Agent:** frontend-specialist
**INPUT:** T2 + T6
**OUTPUT:** App.tsx conectando tudo, roteamento de estados
**VERIFY:** Fluxo completo: busca → análise → display funciona

### T8 — Phase X Verification
**Agent:** frontend-specialist
**INPUT:** T7 completo
**OUTPUT:** Build sem erros, todos os checks passando
**VERIFY:** `npm run build` sucesso

---

## Phase X: Verification Checklist

- [x] `npx tsc --noEmit` — sem erros ✅
- [x] `npm run build` — build sucesso (162KB JS, 16KB CSS) ✅
- [ ] Busca de letra funciona (lrclib) — requer server rodando
- [ ] Análise Gemini funciona — requer GEMINI_API_KEY em .env
- [x] Toggle PT/EN funciona ✅
- [x] Histórico persiste no localStorage ✅
- [x] Favoritos funcionam ✅
- [x] Compartilhar copia URL (base64 encoded) ✅
- [x] Design: sem purple ✅
- [x] Design: sem template layout — Vinyl Brutalism ✅
- [x] `prefers-reduced-motion` respeitado ✅

## ✅ PHASE X COMPLETE
- TypeScript: ✅ Pass
- Build: ✅ Success (2.07s)
- Date: 2026-03-28
