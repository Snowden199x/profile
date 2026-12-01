# Patrick Goco — Portfolio

A personal portfolio built with React and Vite. It presents my background, selected projects, development stack, and contact links in a responsive single-page layout.

## Features

- Animated hero with an interactive portrait that transitions from a grayscale photo to a surprise image.
- About section with education, focus, and background information.
- Projects gallery with scroll-driven horizontal cards on desktop and a horizontal swipe carousel on mobile.
- Filterable stack categories. Selecting a tool opens a short explanation of what that technology does.
- Contact links and an email copy action.
- Light and dark themes, with the selected theme saved in browser storage.
- Smooth scrolling, section navigation, and reduced-motion support.
- Responsive navigation and layouts for mobile and desktop.

## Built with

- React 19
- Vite
- Tailwind CSS 4
- Motion for React
- Lenis smooth scrolling
- Geist and Geist Mono variable fonts
- Devicon icons for the technology cards (loaded from jsDelivr)

## Run locally

Install dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

Create a production build:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

Run ESLint:

```sh
npm run lint
```

## Project structure

```text
src/
├── assets/
│   └── images/
│       ├── projects/      # Project screenshots
│       ├── profile.jpeg
│       └── wacky.jpg
├── components/            # Shared navigation, loader, and UI components
├── data/                  # Profile, project, and technology content
├── lib/                   # Shared Lenis instance
├── sections/              # Hero, About, Projects, Stack, and Contact
├── styles/                # Global styles and theme tokens
├── App.jsx
└── main.jsx
```

## Updating content

- Edit `src/data/profile.js` to update profile details and contact links.
- Edit `src/data/projects.js` to update project cards. Add screenshots under `src/assets/images/projects/` using the project slug as the filename.
- Edit `src/data/stack.js` to update stack categories and tool notes. Tool explanations and icon mappings are in `src/sections/Stack.jsx`.
- Global colors, theme styles, and motion effects are in `src/styles/index.css`.
