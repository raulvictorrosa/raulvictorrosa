# Raul Victor Rosa - Portfolio

A responsive portfolio website built with React, Vite and TanStack Router.

## 🚀 Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Routing**: TanStack Router
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix)
- **Icons**: Lucide
- **Analytics**: Vercel Web Analytics
- **Architecture**: Feature-Sliced Design, checked by Steiger
- **Code Quality**: Biome (linting & formatting)
- **Package Manager**: Bun
- **Tests**: `bun test` with Testing Library and happy-dom
- **CI**: GitHub Actions

## ✨ Features

- 🌓 Light, dark and system theme
- 📱 Responsive layout
- 🔎 Technology filter shareable through the URL
- ♿ Keyboard friendly, with WCAG AA colour contrast

## 🛠️ Getting Started

### Prerequisites

- [mise](https://mise.jdx.dev/), which installs the Node.js and [Bun](https://bun.sh/) versions pinned in `.mise.toml`:

```bash
mise install
```

### Installation

1. Clone the repository:

```bash
git clone https://github.com/raulvictorrosa/raulvictorrosa.git
cd raulvictorrosa
```

1. Install dependencies:

```bash
bun install
```

1. Start the development server:

```bash
bun dev
```

1. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📝 Available Scripts

- `bun dev` - Start development server
- `bun typecheck` - Type-check the app and the Vite configuration
- `bun run build` - Type-check and build for production
- `bun preview` - Preview production build
- `bun run test` - Run the unit and component tests
- `bun lint` - Run Biome linter
- `bun lint:fix` - Fix linting issues
- `bun lint:docs` - Lint the Markdown files
- `bun lint:fsd` - Check the Feature-Sliced Design rules with Steiger
- `bun format` - Format code with Biome

## 📁 Project Structure

The code follows [Feature-Sliced Design](https://feature-sliced.design/): a module only imports from the layers
below it. The reasons are in [ADR005](decisions/adr005-organise-the-source-with-feature-sliced-design.md).

```text
src/
├── app/           # Entry point, routes and global styles
├── pages/         # One slice per page
├── widgets/       # Navigation (with the theme toggle) and footer
├── features/      # Technology filter
├── entities/      # Jobs and skill areas
└── shared/ui/     # shadcn/ui components and brand icons
```

## 🎨 Customization

- Content: `src/entities/job`, `src/entities/skill-area`, `src/pages/education/model` and
  `src/features/tech-filter/model` (headline and intro live in `src/pages/home/ui/home-page.tsx`)
- Theme colours: the custom properties at the top of `src/app/styles/index.css`
- Résumé: `public/raul-rosa-resume.pdf`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Vercel detects Vite; `vercel.json` rewrites every route to `index.html`. The type check, linters and tests run
   in GitHub Actions and must pass before a pull request is merged

### Netlify

1. Build the project: `bun run build`
2. Deploy the `dist` folder to Netlify

### Manual

```bash
bun run build
```

Upload the `dist` folder to your hosting provider.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Contact

Raul Victor Rosa

- Email: <raulvictorrosa@gmail.com>
- LinkedIn: [raulvictorrosa](https://www.linkedin.com/in/raulvictorrosa)
- GitHub: [@raulvictorrosa](https://github.com/raulvictorrosa)
- Twitter: [@rauulrosa](https://twitter.com/rauulrosa)
