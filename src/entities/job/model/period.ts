const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Months are written as `YYYY-MM`. A period without `end` is still running. */
export type Period = { start: string; end?: string };

const parse = (value: string) => {
  const [year, month] = value.split('-').map(Number);
  return { year, month };
};

const label = (month: number) => MONTHS[month - 1];

/**
 * @param period - Start and, when finished, end month.
 * @returns Text such as `Jun – Dec 2021`, with the start year left out when both ends share it.
 */
export function formatPeriod({ start, end }: Period) {
  const from = parse(start);
  if (!end) return `${label(from.month)} ${from.year} – Present`;
  const to = parse(end);
  const fromYear = from.year === to.year ? '' : ` ${from.year}`;
  return `${label(from.month)}${fromYear} – ${label(to.month)} ${to.year}`;
}

/**
 * @param period - Start and, when finished, end month.
 * @param today - Where a running period stops.
 * @returns Length in months, counting both the first and the last.
 */
export function countMonths({ start, end }: Period, today = new Date()) {
  const from = parse(start);
  const to = end ? parse(end) : { year: today.getFullYear(), month: today.getMonth() + 1 };
  return (to.year - from.year) * 12 + to.month - from.month + 1;
}
