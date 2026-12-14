import { createFileRoute } from '@tanstack/react-router';

import { EducationPage } from '@/pages/education';

export const Route = createFileRoute('/education')({
  component: EducationPage,
});
