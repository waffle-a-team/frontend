import { useEffect } from 'react'
import { Link, Outlet, useRouterState } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Boxes, Moon, Sun } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/app-store'


export function RootLayout() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const theme = useAppStore((state) => state.theme)
  const toggleTheme = useAppStore((state) => state.toggleTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-20 opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
      <div className="pointer-events-none absolute top-[-28rem] left-1/2 -z-10 size-[52rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Boxes className="size-4" />
            </span>
            Frontend Kit
          </Link>

          <div className="flex items-center gap-1">
            <nav aria-label="Main navigation" className="flex items-center gap-1">
              <Link
                to="/"
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeOptions={{ exact: true }}
                activeProps={{ className: 'bg-accent text-accent-foreground' }}
              >
                Home
              </Link>
              <Link
                to="/architecture"
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: 'bg-accent text-accent-foreground' }}
              >
                Architecture
              </Link>
            </nav>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              onClick={toggleTheme}
            >
              {theme === 'light' ? <Moon /> : <Sun />}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t bg-background/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>React 19 + TypeScript 6 + Vite 8</p>
          <p>Built for static deployment behind Caddy.</p>
        </div>
      </footer>
    </div>
  )
}

export function NotFoundPage() {
  return (
    <section className="mx-auto grid min-h-[70svh] max-w-2xl place-items-center px-4 text-center">
      <div>
        <p className="font-mono text-sm font-semibold text-primary">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-4 text-muted-foreground">
          The route does not exist in this scaffold.
        </p>
        <Button asChild className="mt-8">
          <Link to="/">Return home</Link>
        </Button>
      </div>
    </section>
  )
}
