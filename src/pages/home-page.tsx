import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Boxes,
  Database,
  Gauge,
  Route as RouteIcon,
  Sparkles,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/app-store'


const stack = [
  'React 19',
  'TypeScript 6',
  'Vite 8',
  'Tailwind CSS 4',
  'TanStack Router',
  'Zustand 5',
  'Framer Motion',
  'shadcn/ui',
  'Ky',
  'Caddy',
]

const features = [
  {
    icon: RouteIcon,
    title: 'Type-safe routing',
    description: 'File-based TanStack Router routes with intent preloading and generated route types.',
  },
  {
    icon: Database,
    title: 'Minimal global state',
    description: 'A persisted Zustand store with selector-based subscriptions and no provider boilerplate.',
  },
  {
    icon: Sparkles,
    title: 'Motion-ready UI',
    description: 'Framer Motion transitions layered on accessible shadcn/ui component primitives.',
  },
  {
    icon: Gauge,
    title: 'Production baseline',
    description: 'A shared Ky client, strict TypeScript, optimized Vite builds, and a Caddy SPA fallback.',
  },
]

export default function HomePage() {
  const launchCount = useAppStore((state) => state.launchCount)
  const incrementLaunchCount = useAppStore((state) => state.incrementLaunchCount)

  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-24 pb-20 text-center sm:px-6 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card/80 px-3 py-1.5 text-sm font-medium shadow-sm backdrop-blur"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Production-ready React scaffold
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.4 }}
          className="max-w-4xl text-balance text-5xl font-bold tracking-[-0.045em] sm:text-7xl"
        >
          A modern frontend foundation without the busywork.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.4 }}
          className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground"
        >
          Routing, state, styling, animation, HTTP, and deployment are wired together with strict types and a small, explicit structure.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.4 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <Button asChild size="lg">
            <Link to="/architecture">
              Explore architecture
              <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" size="lg" onClick={incrementLaunchCount}>
            <Boxes />
            Zustand action
            <span
              aria-live="polite"
              className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs"
            >
              {launchCount}
            </span>
          </Button>
        </motion.div>

        <div className="mt-14 flex max-w-4xl flex-wrap justify-center gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-md border bg-background/70 px-2.5 py-1 font-mono text-xs text-muted-foreground backdrop-blur"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="border-y bg-card/45">
        <div className="mx-auto grid max-w-6xl gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.06 }}
                className="bg-background p-7"
              >
                <div className="mb-5 grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <h2 className="font-semibold tracking-tight">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </section>
    </>
  )
}
