/** Technologies offered by the filter, and the only valid values of `t`. */
export const picks = ['React', 'TypeScript', 'Next.js', 'GraphQL', 'Vitest', 'Storybook', 'Node.js'] as const;

export type Pick = (typeof picks)[number];
