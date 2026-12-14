import { useNavigate } from '@tanstack/react-router';

import type { BrandName } from '@/shared/ui';
import { Badge, BrandIcon, Button, hasBrandIcon } from '@/shared/ui';
import type { Pick } from '../model/picks';
import { picks } from '../model/picks';

/**
 * Validates the `t` search parameter of the Skills and Experience routes.
 * `t` is the technology chosen in the filter, as in `/skills?t=React`.
 * A value that is not in `picks` is dropped, so no technology is selected.
 *
 * @param search - Search parameters parsed from the URL.
 * @returns The chosen technology, or `undefined` when `t` is missing or unknown.
 */
export function validateTech(search: Record<string, unknown>): { t?: Pick } {
  return { t: picks.find((p) => p === search.t) };
}

/** Chip styles, shared with the job links on the Skills page. */
export const chipClass = 'rounded-md px-2.5 py-0.5 text-[0.85rem] leading-[1.6] font-normal';

/**
 * Filter buttons that keep the choice in the `t` search parameter, so it can be shared as a link.
 * Choosing replaces the history entry and keeps the scroll position.
 * `pick` is the current choice; pressing it again clears it.
 */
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

/** Technology chips. The one equal to `pick` is highlighted. */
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
