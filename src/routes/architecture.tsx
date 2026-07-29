import { createFileRoute } from '@tanstack/react-router'

import ArchitecturePage from '@/pages/architecture-page'

export const Route = createFileRoute('/architecture')({
  component: ArchitecturePage,
})
