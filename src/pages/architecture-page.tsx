import { motion } from 'framer-motion'
import { Blocks, Container, FolderTree, Network } from 'lucide-react'


const layers = [
  {
    icon: FolderTree,
    path: 'src/routes',
    title: 'Route modules',
    description: 'Thin route declarations discovered by the TanStack Router Vite plugin.',
  },
  {
    icon: Blocks,
    path: 'src/components/ui',
    title: 'UI primitives',
    description: 'Locally owned shadcn/ui components composed with Tailwind utilities.',
  },
  {
    icon: Network,
    path: 'src/lib',
    title: 'Infrastructure',
    description: 'Shared Ky HTTP client and framework-independent helpers.',
  },
  {
    icon: Container,
    path: 'Caddyfile + Dockerfile',
    title: 'Deployment',
    description: 'Immutable asset caching, compression, and SPA history fallback.',
  },
]

const apiExample = `import { api } from '@/lib/http'

type User = { id: string; name: string }

const users = await api.get<User[]>('users').json()`

export default function ArchitecturePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl"
      >
        <p className="font-mono text-sm font-semibold text-primary">ARCHITECTURE</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Small modules, clear ownership.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          The scaffold keeps server communication, client state, routes, and reusable UI separate without introducing speculative layers.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {layers.map((layer, index) => {
          const Icon = layer.icon

          return (
            <motion.article
              key={layer.path}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + index * 0.06 }}
              className="rounded-xl border bg-card p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h2 className="font-semibold">{layer.title}</h2>
                  <code className="font-mono text-xs text-muted-foreground">{layer.path}</code>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {layer.description}
              </p>
            </motion.article>
          )
        })}
      </div>

      <div className="mt-12 grid overflow-hidden rounded-xl border bg-card shadow-sm lg:grid-cols-[0.9fr_1.1fr]">
        <div className="p-7 sm:p-9">
          <p className="font-mono text-xs font-semibold tracking-wider text-primary">KY CLIENT</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">Typed requests from one client.</h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Set <code className="rounded bg-muted px-1.5 py-1 font-mono text-xs">VITE_API_URL</code> for a remote API. The default prefix is <code className="rounded bg-muted px-1.5 py-1 font-mono text-xs">api</code>.
          </p>
        </div>
        <pre className="overflow-x-auto border-t bg-[oklch(0.13_0.028_261.692)] p-7 text-sm leading-7 text-[oklch(0.9_0.015_264)] lg:border-t-0 lg:border-l">
          <code>{apiExample}</code>
        </pre>
      </div>
    </section>
  )
}
