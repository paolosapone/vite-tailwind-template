# Vite + Tailwind CSS Template

A modern frontend starter template with **Vite**, **React 19**, **TypeScript**, and **Tailwind CSS v4** — preconfigured with Prettier for consistent code formatting.

## Features

| Package                              | Description                                    |
| ------------------------------------ | ---------------------------------------------- |
| **Tailwind CSS v4**                  | Utility-first CSS framework (CSS-first config) |
| **ESLint**                           | Pluggable JavaScript linter                    |
| **typescript-eslint**                | TypeScript support for ESLint                  |
| **Prettier**                         | Opinionated code formatter                     |
| **prettier-plugin-tailwindcss**      | Sorts Tailwind classes automatically           |
| **prettier-plugin-organize-imports** | Removes and organizes unused imports           |

## Getting Started

### Clone and install

```bash
git clone https://github.com/paolosapone/vite-tailwind-template.git my-project
cd my-project
pnpm install
```

### Development

Start the dev server with:

```bash
pnpm dev
```

### Build

Build for production:

```bash
pnpm build
```

## Scripts

| Script         | Description                                    |
| -------------- | ---------------------------------------------- |
| `pnpm dev`     | Start the Vite dev server                      |
| `pnpm build`   | Type-check with `tsc` and build for production |
| `pnpm preview` | Preview the production build locally           |
| `pnpm format`  | Format all files with Prettier                 |
| `pnpm lint`    | Lint the project with ESLint                   |
