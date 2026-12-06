import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Footer } from '@/components/footer'
import { Navigation } from '@/components/navigation'

export const Route = createRootRoute({
  component: () => (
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
  ),
  notFoundComponent: () => (
    <section className="pt-14">
      <h1>Page not found</h1>
      <p className="mt-5 text-[1.3rem]">
        <Link to="/">Go to the home page</Link>
      </p>
    </section>
  ),
})
