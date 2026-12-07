import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Footer } from '@/components/footer'
import { Navigation } from '@/components/navigation'
import { NotFound } from '@/pages/NotFound'

function RootLayout() {
  return (
    <>
      <a
        className="absolute -top-24 left-4 z-10 rounded-lg bg-background px-4 py-2.5 focus:top-2"
        href="#main"
      >
        Skip to content
      </a>
      <Navigation />
      <main className="wrap flex-1" id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})
