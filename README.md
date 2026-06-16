# GenFlow Studio

A production-focused, multilingual generative media studio for image, video, and social-content workflows.

> This repository is an enhanced, independent starter inspired by the architecture and product direction of Open Generative AI. It is not a claim of authorship over the original project.

## Goals

- Multi-provider generation architecture
- Secure API-key handling
- English, Persian, and Turkish localization
- RTL support
- Social-media export presets
- Docker-first deployment
- Clear, production-oriented project structure

## Current status

This repository is an initial scaffold. It includes:

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Provider abstraction
- Sample mock provider
- Basic generation dashboard
- Social-media presets
- Docker configuration
- Environment example

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Docker

```bash
docker compose up --build
```

## Project structure

```text
src/
├── app/
│   ├── api/generate/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── GenerationStudio.tsx
├── lib/
│   ├── presets.ts
│   └── providers/
│       ├── mock-provider.ts
│       ├── registry.ts
│       └── types.ts
└── types/
    └── generation.ts
```

## Planned providers

- MuAPI
- OpenAI
- Replicate
- fal.ai
- Stability AI
- ComfyUI
- Local inference

## Security note

Do not expose private provider keys in client-side code. All provider calls should pass through server-side routes.

## Attribution

This starter is inspired by:

- Open Generative AI
- Original repository: `Anil-matcha/Open-Generative-AI`

The original project is distributed under the MIT License.

## License

MIT. See [LICENSE](LICENSE).
