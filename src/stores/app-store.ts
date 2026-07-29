import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark'

type AppState = {
  launchCount: number
  theme: Theme
  incrementLaunchCount: () => void
  toggleTheme: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      launchCount: 0,
      theme: 'light',
      incrementLaunchCount: () =>
        set((state) => ({ launchCount: state.launchCount + 1 })),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'frontend-app',
      partialize: ({ launchCount, theme }) => ({ launchCount, theme }),
    },
  ),
)
