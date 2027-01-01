This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Code quality

Use Node 26 and run `npm ci` after cloning. This installs the Husky hook,
which lints and formats staged files before each commit. Full-project checks
run in the GitHub Actions **Code quality** job and can be run locally too:

```sh
npm run lint
npm run format:check
npm run typecheck
```

Run `npm run format` to apply Prettier (double quotes, semicolons, and
two-space indentation). ESLint groups imports as Node built-ins, third-party
packages, `@/` aliases, then relative paths. It alphabetizes paths within each
group and leaves side-effect imports, such as standalone CSS imports, in place.
Mark imports used only as types with `import type` or an inline `type` specifier.

## Shared UI catalog

Run `npm run storybook` and open [Storybook on port 6006](http://localhost:6006).
Stories live beside their shared components and preview Arabic (`ar-EG`) in
RTL. Set a story's `parameters.direction` to `"ltr"` for an isolated direction
check, including portaled content.

```sh
npx playwright install chromium
npx playwright test tests/components
npm run build-storybook
npm run lint
```

Playwright starts Storybook automatically if it is not already running. See the
[global component tracker](docs/GLOBAL-COMPONENTS.md) for coverage and status.
After building, run `STORYBOOK_STATIC=1 npx playwright test tests/components`
to check the production-optimized preview as well.
