import { createFileRoute } from '@tanstack/react-router';

import { validateTech } from '@/features/tech-filter';
import { SkillsPage } from '@/pages/skills';

export const Route = createFileRoute('/skills')({
  validateSearch: validateTech,
  component: () => <SkillsPage pick={Route.useSearch().t} />,
});
