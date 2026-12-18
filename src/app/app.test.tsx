import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { jobs } from '@/entities/job';
import { routeTree } from './routeTree.gen';

/** Renders the whole app at `url` and waits for the page heading. */
async function renderAt(url: string) {
  const router = createRouter({ routeTree, history: createMemoryHistory({ initialEntries: [url] }) });
  const view = render(<RouterProvider router={router} />);
  await screen.findByRole('heading', { level: 1 });
  return { router, ...view };
}

const withNext = jobs.filter((job) => job.tech.includes('Next.js'));

describe('technology filter', () => {
  test('puts the choice in the URL and removes it when pressed again', async () => {
    const user = userEvent.setup();
    const { router } = await renderAt('/skills');
    const button = screen.getByRole('button', { name: 'React' });

    await user.click(button);
    await waitFor(() => expect(router.state.location.search).toEqual({ t: 'React' }));
    expect(button.getAttribute('aria-pressed')).toBe('true');

    await user.click(button);
    await waitFor(() => expect(router.state.location.search).toEqual({}));
    expect(button.getAttribute('aria-pressed')).toBe('false');
  });
});

describe('experience page', () => {
  test('opens only the roles that used the chosen technology', async () => {
    const { container } = await renderAt('/experience?t=Next.js');
    const open = [...container.querySelectorAll('article')].filter((article) => article.querySelector('details[open]'));

    expect(open.map((article) => article.id)).toEqual(withNext.map((job) => job.id));
    expect(screen.getByRole('status').textContent).toContain(`${withNext.length} of ${jobs.length} roles`);
  });

  test('opens the role named in the URL hash', async () => {
    const { container } = await renderAt('/experience#cap');
    const open = [...container.querySelectorAll('details[open]')];

    expect(open.map((details) => details.closest('article')?.id)).toEqual(['cap']);
  });
});

describe('skills page', () => {
  test('links to the roles that used the chosen technology', async () => {
    await renderAt('/skills?t=Next.js');
    const list = screen.getByRole('heading', { name: 'Where I used Next.js' }).parentElement as HTMLElement;
    const hrefs = within(list)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));

    expect(hrefs).toEqual(withNext.map((job) => `/experience?t=Next.js#${job.id}`));
  });
});

describe('README', () => {
  const readme = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
  const links = [...readme.matchAll(/https:\/\/raulrosa\.vercel\.app(\/\w+#[\w-]+)/g)].map((match) => match[1]);

  test('has anchor links to check', () => {
    expect(links.length).toBeGreaterThan(0);
  });

  test.each(links)('%s points to an element of the site', async (link) => {
    const { container } = await renderAt(link);

    expect(container.querySelector(`#${link.split('#')[1]}`)).not.toBeNull();
  });
});

test('an unknown address shows the not found page', async () => {
  await renderAt('/nowhere');

  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Page not found');
});
