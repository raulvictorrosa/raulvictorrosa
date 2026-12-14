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
- **Code Quality**: Biome (linting & formatting)
- **Package Manager**: Bun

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
- `bun lint` - Run Biome linter
- `bun lint:fix` - Fix linting issues
- `bun lint:docs` - Lint the Markdown files
- `bun format` - Format code with Biome

## 📁 Project Structure

```text
src/
├── components/        # Navigation, footer, theme toggle, technology filter
│   └── ui/            # shadcn/ui components
├── data/portfolio.ts  # Site content
├── pages/             # Page components
├── routes/            # TanStack Router routes
├── index.css          # Global styles and theme tokens
└── main.tsx           # App entry point
```

## 🎨 Customization

- Content: `src/data/portfolio.ts` (headline and intro live in `src/pages/Home.tsx`)
- Theme colours: the custom properties at the top of `src/index.css`
- Résumé: `public/raul-rosa-resume.pdf`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Vercel detects Vite; `vercel.json` rewrites every route to `index.html` and runs both linters before the build,
   so a lint error fails the deployment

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
