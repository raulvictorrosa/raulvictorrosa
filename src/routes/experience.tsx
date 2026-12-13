import { createFileRoute } from '@tanstack/react-router';

import { validateTech } from '@/components/tech';
import ExperiencePage from '@/pages/Experience';

export const Route = createFileRoute('/experience')({
  validateSearch: validateTech,
  component: () => <ExperiencePage pick={Route.useSearch().t} />,
});
