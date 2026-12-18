import { describe, expect, spyOn, test } from 'bun:test';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ThemeToggle } from './theme-toggle';

const theme = () => document.documentElement.dataset.theme;
const press = (name: string) => userEvent.click(screen.getByRole('radio', { name }));

describe('ThemeToggle', () => {
  test('applies the choice and saves it', async () => {
    render(<ThemeToggle />);

    await press('Dark theme');

    expect(theme()).toBe('dark');
    expect(localStorage.getItem('portfolio-theme')).toBe('dark');
  });

  test('starts with the saved choice', () => {
    localStorage.setItem('portfolio-theme', 'dark');

    render(<ThemeToggle />);

    expect(theme()).toBe('dark');
  });

  test('keeps the choice when the active button is pressed again', async () => {
    render(<ThemeToggle />);

    await press('Dark theme');
    await press('Dark theme');

    expect(theme()).toBe('dark');
  });

  test('still works when storage is blocked', async () => {
    const blocked = () => {
      throw new Error('blocked');
    };
    const read = spyOn(localStorage, 'getItem').mockImplementation(blocked);
    const write = spyOn(localStorage, 'setItem').mockImplementation(blocked);

    try {
      render(<ThemeToggle />);
      await press('Dark theme');

      expect(theme()).toBe('dark');
    } finally {
      read.mockRestore();
      write.mockRestore();
    }
  });
});
