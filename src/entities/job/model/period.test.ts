import { describe, expect, test } from 'bun:test';

import { countMonths, formatPeriod } from './period';

describe('formatPeriod', () => {
  test('writes the start year once when both ends share it', () => {
    expect(formatPeriod({ start: '2021-06', end: '2021-12' })).toBe('Jun – Dec 2021');
  });

  test('writes both years when they differ', () => {
    expect(formatPeriod({ start: '2023-04', end: '2025-02' })).toBe('Apr 2023 – Feb 2025');
  });

  test('says Present without an end', () => {
    expect(formatPeriod({ start: '2025-03' })).toBe('Mar 2025 – Present');
  });

  test('abbreviates September to three letters', () => {
    expect(formatPeriod({ start: '2021-09', end: '2022-09' })).toBe('Sep 2021 – Sep 2022');
  });
});

describe('countMonths', () => {
  test('counts the first and the last month', () => {
    expect(countMonths({ start: '2021-06', end: '2021-06' })).toBe(1);
    expect(countMonths({ start: '2021-06', end: '2021-12' })).toBe(7);
  });

  test('counts across years', () => {
    expect(countMonths({ start: '2023-04', end: '2025-02' })).toBe(23);
  });

  test('counts a running period up to today', () => {
    expect(countMonths({ start: '2025-03' }, new Date(2026, 11, 18))).toBe(22);
  });
});
