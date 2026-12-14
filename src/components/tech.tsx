import { useNavigate } from '@tanstack/react-router';

import type { BrandName } from '@/components/brand-icons';
import { BrandIcon, hasBrandIcon } from '@/components/brand-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Pick } from '@/data/portfolio';
import { picks } from '@/data/portfolio';

/**
 * Validates the `t` search parameter of the Skills and Experience routes.
 * `t` is the technology chosen in the filter, as in `/skills?t=React`.
 * A value that is not in `picks` is dropped, so no technology is selected.
 */
export function validateTech(search: Record<string, unknown>): { t?: Pick } {
  return { t: picks.find((p) => p === search.t) };
}

export const chipClass = 'rounded-md px-2.5 py-0.5 text-[0.85rem] leading-[1.6] font-normal';

export function TechFilter({ pick }: { pick?: Pick }) {
  const navigate = useNavigate();

  return (
    <fieldset className="mt-6 flex flex-wrap gap-2">
      <legend className="sr-only">Highlight a technology</legend>
      {picks.map((p) => (
        <Button
          key={p}
          type="button"
          variant="outline"
          aria-pressed={p === pick}
          className="aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
          onClick={() =>
            navigate({
              to: '.',
              search: { t: p === pick ? undefined : p },
              replace: true,
              resetScroll: false,
            })
          }
        >
          {hasBrandIcon(p) && <BrandIcon name={p as BrandName} />}
          {p}
        </Button>
      ))}
    </fieldset>
  );
}

export function Chips({ items, pick }: { items: string[]; pick?: Pick }) {
  return (
    <ul className="mt-3.5 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="flex">
          <Badge variant={item === pick ? 'default' : 'secondary'} className={chipClass}>
            {hasBrandIcon(item) && <BrandIcon name={item} />}
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
