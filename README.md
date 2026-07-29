# Frontend Kit

React 19 기반의 프런트엔드 스캐폴드입니다.

## Stack

- React 19 + React Compiler
- TypeScript 6
- Vite 8
- TanStack Router (file-based routing)
- Zustand 5 (persist middleware)
- Tailwind CSS 4
- shadcn/ui + Framer Motion
- Ky
- Caddy + Podman

> Vite 8의 기본 프로덕션 번들러인 Rolldown을 사용합니다.

## Run

```bash
npm ci
npm run dev
```

개발 서버와 프리뷰 서버는 `http://localhost:3080`에서 실행되며, 포트가 사용 중이면 즉시 실패합니다.

## Commands

```bash
npm run dev        # Vite dev server
npm run lint       # Oxlint
npm run typecheck  # TypeScript project check
npm run build      # Type-check + production build
npm run preview    # Preview dist locally
```

## Environment

API 주소는 `.env.local`에서 지정합니다. 설정하지 않으면 상대 경로 `api`를 사용합니다.

```dotenv
VITE_API_URL=https://api.example.com
```

공용 HTTP 클라이언트는 `src/lib/http.ts`의 `api`를 사용합니다.

## Structure

```text
src/
├── components/      # Shared layouts and shadcn/ui primitives
├── lib/             # Ky client and shared utilities
├── pages/           # Route page components
├── routes/          # Thin TanStack Router file routes
├── stores/          # Zustand stores
├── router.tsx       # Router configuration
└── routeTree.gen.ts # Generated route tree (do not edit)
```

shadcn/ui 컴포넌트 추가:

```bash
npx shadcn@latest add card
```

## Production deployment

```bash
podman build -t frontend-kit .
podman run --rm -p 3080:3080 frontend-kit
```

Caddy는 컨테이너 내부 `3080` 포트에서 정적 압축, 해시 에셋 장기 캐시, SPA history fallback을 처리합니다. `Dockerfile`은 OCI 표준이므로 Podman에서 그대로 사용합니다.