import {
  siChakraui,
  siClaudecode,
  siCss,
  siEslint,
  siFigma,
  siGatsby,
  siGit,
  siGithub,
  siGithubcopilot,
  siGitlab,
  siGraphql,
  siGrunt,
  siHtml5,
  siJavascript,
  siJest,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siReact,
  siReactquery,
  siReactrouter,
  siRedux,
  siSass,
  siSocketdotio,
  siStorybook,
  siStrapi,
  siStyledcomponents,
  siTailwindcss,
  siTestinglibrary,
  siTotvs,
  siTypescript,
  siVite,
  siVitest,
  siWordpress,
  siZod,
} from 'simple-icons';

// LinkedIn is no longer in Simple Icons, so its logo path is kept here.
const linkedIn =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

const paths = {
  React: siReact.path,
  TypeScript: siTypescript.path,
  'Next.js': siNextdotjs.path,
  GraphQL: siGraphql.path,
  Vitest: siVitest.path,
  Storybook: siStorybook.path,
  'Node.js': siNodedotjs.path,
  WordPress: siWordpress.path,
  LinkedIn: linkedIn,
  GitHub: siGithub.path,
  'React Query': siReactquery.path,
  'React Router': siReactrouter.path,
  'React Native': siReact.path,
  'Redux Toolkit': siRedux.path,
  'Tailwind CSS': siTailwindcss.path,
  Zod: siZod.path,
  Vite: siVite.path,
  Gatsby: siGatsby.path,
  'styled-components': siStyledcomponents.path,
  'Chakra UI': siChakraui.path,
  Jest: siJest.path,
  'Testing Library': siTestinglibrary.path,
  Figma: siFigma.path,
  Strapi: siStrapi.path,
  PHP: siPhp.path,
  JavaScript: siJavascript.path,
  HTML: siHtml5.path,
  CSS: siCss.path,
  Sass: siSass.path,
  Grunt: siGrunt.path,
  MySQL: siMysql.path,
  'Socket.IO': siSocketdotio.path,
  Git: siGit.path,
  'GitLab CI': siGitlab.path,
  ESLint: siEslint.path,
  'TOTVS Protheus': siTotvs.path,
  'Claude Code': siClaudecode.path,
  'GitHub Copilot': siGithubcopilot.path,
} as const;

export type BrandName = keyof typeof paths;

/**
 * Tells whether there is a brand icon for a name.
 *
 * @param name - Technology or site name, such as `React` or `GitHub`.
 * @returns `true` if `BrandIcon` can draw it, which narrows `name` to `BrandName`.
 */
export function hasBrandIcon(name: string): name is BrandName {
  return name in paths;
}

/** Brand logo in the current text colour. Screen readers skip it, so put a text label next to it. */
export function BrandIcon({ name, className }: { name: BrandName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
