# SekoiaApp

Hello Sekoia engineering team! Thanks for taking the time to look at this repo. I put it together to demonstrate my skills so we can chat developer to developer.

## Why this app looks big

The app is intentionally oversized for a simple demo. I wanted to show how I usually structure projects, the kind of decisions I make, and the enterprise-style apps I have worked on.

## Architecture

- The scaffold is inspired by Domain-Driven Design, but simplified so it stays practical. You will see folders like `domain`, `ui` to keep responsibilities clear.
- State is managed with an NgRx store. Effects and selectors keep business logic out of the UI components.

## Tooling

- Angular ESLint (`npm run lint`) keeps the codebase consistent.
- Prettier (`npm run format`) applies formatting rules across TypeScript and HTML.
- Tailwind CSS is in the PostCSS pipeline for utility-first styling and fast iteration on layout.

## Installation

1. Install Node.js 18 or later.
2. Install dependencies with:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm start
   ```
4. Visit `http://localhost:4200` in your browser.

## Still on my list

- Improve error messages and add success notifications.
- Add small animations and better loading states for each view.
- Write e2e tests to cover the full flow against a simulated or real backend.
- Accessibility details.

## Useful scripts

```bash
# dev server on http://localhost:4200
npm start

# unit tests with Karma
npm test

# production build
npm run build

# formatting and linting
npm run format
npm run lint
```

Feel free to reach out with questions or ideas. I am happy to dive deeper into any part of the implementation.
