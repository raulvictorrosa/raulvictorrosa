import { Link } from '@tanstack/react-router';

import { ThemeToggle } from '@/components/theme-toggle';

const items = [
  { to: '/', label: 'Home' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
] as const;

export function Navigation() {
  return (
    <header className="border-b">
      <div className="mx-auto flex min-h-[68px] w-full max-w-[1080px] flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2 wide:px-6 wide:py-0">
        <Link to="/" className="mr-auto font-bold font-display text-[1.15rem] text-foreground no-underline">
          Raul Rosa
        </Link>
        <nav
          aria-label="Main"
          className="order-2 flex w-full flex-wrap justify-between wide:order-none wide:w-auto wide:justify-start wide:gap-1"
        >
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true, includeSearch: false }}
              className="inline-flex min-h-11 items-center rounded-lg px-2.5 text-[0.9rem] font-medium text-muted-foreground no-underline aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground max-[360px]:px-1.5 max-[360px]:text-[0.85rem] wide:px-3.5 wide:text-[0.95rem]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
