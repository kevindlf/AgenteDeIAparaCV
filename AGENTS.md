<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Career Coach Agent — Proyecto del concurso Vercel

Agente de IA bilingüe (ES/EN) que ayuda a postulantes a:
1. Adaptar su CV a una descripción de puesto.
2. Generar una cover letter alineada al puesto.
3. Practicar una entrevista simulada con feedback estructurado.

Construido para el concurso de Vercel: el agente debe desplegar en Vercel y resolver un problema real de usuario.

## Stack

- **Framework:** Next.js 16 (App Router). Verificar APIs contra `node_modules/next/dist/docs/` — hay breaking changes.
- **UI:** Tailwind v4 + shadcn/ui.
- **AI:** Vercel AI SDK v5 (`ai`, `@ai-sdk/react`, `@ai-sdk/gateway`).
- **Modelo:** Vercel AI Gateway → Claude Sonnet 4.6 como principal.
- **Validación:** zod para outputs estructurados.
- **Despliegue:** Vercel.

## Comandos

```bash
npm run dev           # desarrollo local en :3000
npm run build         # build de producción
npm run lint          # lint
vercel deploy         # preview deploy
vercel deploy --prod  # producción
```

## Variables de entorno

Crear `.env.local`:

```
AI_GATEWAY_API_KEY=<tu key del Vercel AI Gateway>
```

En producción: `vercel env add AI_GATEWAY_API_KEY`.

## Estructura

```
src/
  app/
    layout.tsx
    page.tsx                   # tabs: CV Tailor / Cover Letter / Interview
    api/
      tailor/route.ts          # POST streaming de CV adaptado
      cover-letter/route.ts    # POST streaming de cover letter
      interview/route.ts       # POST chat multi-turn entrevista
  components/
    cv-tailor.tsx
    cover-letter.tsx
    interview-chat.tsx
    language-toggle.tsx
    file-drop.tsx
  lib/
    ai/
      gateway.ts               # cliente del AI Gateway con default model
      prompts.ts               # system prompts por idioma e intent
      schemas.ts               # zod schemas para outputs estructurados
    pdf/
      extract.ts               # pdfjs server-side para PDFs
    i18n/
      dict.ts                  # diccionario ES/EN para UI
      use-locale.ts            # hook con localStorage
```

## Convenciones

- **Streaming siempre que se genere texto largo:** usar `streamText` + helper de respuesta del SDK.
- **Server Actions** para mutaciones simples sin streaming (ej. extracción de PDF).
- **Outputs estructurados** validados con zod (feedback de entrevista, evaluación, etc.).
- **i18n:** nunca hardcodear strings de UI; pasar siempre por `lib/i18n/dict.ts`. Los system prompts se ramifican por `locale` en `lib/ai/prompts.ts`.
- **Sin DB en el MVP:** estado en sessionStorage (CV/JD subidos) y memoria del componente (historial de chat).
- **PDF parsing requiere `runtime = 'nodejs'`** en su route handler — `pdfjs` no corre en edge.

## Reglas de código

- No agregar otras dependencias de IA fuera del Vercel AI Gateway sin justificación.
- No introducir DB ni auth en el MVP. Si se necesitan, usar Vercel KV o Neon.
- No hardcodear el modelo en cada route; importar desde `lib/ai/gateway.ts`.
- No mezclar idiomas en un mismo output: el `locale` se elige una vez por request.

## Despliegue

```bash
vercel link
vercel env add AI_GATEWAY_API_KEY
vercel deploy --prod
```
