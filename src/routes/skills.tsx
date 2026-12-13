import { createFileRoute } from '@tanstack/react-router';

import { validateTech } from '@/components/tech';
import SkillsPage from '@/pages/Skills';

export const Route = createFileRoute('/skills')({
  validateSearch: validateTech,
  component: () => <SkillsPage pick={Route.useSearch().t} />,
});
