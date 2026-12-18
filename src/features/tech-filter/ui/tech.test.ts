import { describe, expect, test } from 'bun:test';

import { jobs } from '@/entities/job';
import { picks } from '../model/picks';
import { validateTech } from './tech';

describe('validateTech', () => {
  test('keeps a technology offered by the filter', () => {
    expect(validateTech({ t: 'React' })).toEqual({ t: 'React' });
  });

  test.each([{}, { t: 'Cobol' }, { t: 'react' }, { t: ['React'] }])('drops %j', (search) => {
    expect(validateTech(search)).toEqual({ t: undefined });
  });
});

test('every filter option is used in some role', () => {
  for (const pick of picks) expect(jobs.some((job) => job.tech.includes(pick))).toBe(true);
});
