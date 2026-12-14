import { createFileRoute } from '@tanstack/react-router';

import { validateTech } from '@/features/tech-filter';
import { ExperiencePage } from '@/pages/experience';

export const Route = createFileRoute('/experience')({
  validateSearch: validateTech,
  component: () => <ExperiencePage pick={Route.useSearch().t} />,
});
