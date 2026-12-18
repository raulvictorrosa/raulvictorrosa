import { describe, expect, test } from 'bun:test';

import { jobs } from './jobs';

// Guards against mistakes made while editing the content.
describe('jobs', () => {
  test('have unique ids, which are used as URL anchors', () => {
    expect(new Set(jobs.map((job) => job.id)).size).toBe(jobs.length);
  });

  test('are listed newest first', () => {
    const starts = jobs.map((job) => job.start);
    expect(starts).toEqual([...starts].sort().reverse());
  });

  test('do not end before they start', () => {
    for (const job of jobs) expect(job.months).toBeGreaterThan(0);
  });
});
