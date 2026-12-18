import { Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

import { ToggleGroup, ToggleGroupItem } from '@/shared/ui';

const KEY = 'portfolio-theme';

const options = [
  { value: 'light', label: 'Light theme', Icon: Sun },
  { value: 'dark', label: 'Dark theme', Icon: Moon },
  { value: 'system', label: 'Same as system', Icon: Monitor },
] as const;

type Mode = (typeof options)[number]['value'];

/**
 * Reads the theme chosen on an earlier visit.
 *
 * @returns `light` or `dark` when one was saved; `system` otherwise, also when storage is blocked.
 */
function savedMode(): Mode {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage blocked: follow the system
  }
  return 'system';
}

/**
 * Light, dark or system theme buttons.
 * The choice is saved, sets `data-theme` on the root element and picks the matching favicon.
 */
export function ThemeToggle() {
  const [mode, setMode] = useState(savedMode);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const system = media.matches ? 'dark' : 'light';
      const theme = mode === 'system' ? system : mode;
      document.documentElement.dataset.theme = theme;
      // The favicon follows the site theme, which the browser cannot see by itself
      document
        .querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
        ?.setAttribute('href', `/favicon-${theme}.svg`);
    };

    apply();
    try {
      localStorage.setItem(KEY, mode);
    } catch {
      // Storage blocked: the theme still applies to this visit
    }

    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [mode]);

  return (
    <ToggleGroup
      type="single"
      spacing={0.5}
      value={mode}
      // An empty value means the active option was pressed again: keep it
      onValueChange={(value) => value && setMode(value as Mode)}
      aria-label="Colour theme"
      className="order-1 rounded-[10px] border border-input p-0.5 wide:order-none"
    >
      {options.map(({ value, label, Icon }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          aria-label={label}
          title={label}
          className="size-11 min-w-11 rounded-[7px] px-0 text-muted-foreground hover:text-foreground data-[state=on]:bg-primary data-[state=on]:text-primary-foreground [&_svg:not([class*='size-'])]:size-5"
        >
          <Icon aria-hidden="true" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
