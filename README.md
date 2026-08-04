# Neutreeno — Product Footprint Review

## Running it

Requires Node 22 (pinned via `.nvmrc`).

1. `npm install`
2. Terminal 1: `npm run server` — starts Apollo Server on `http://localhost:4000`
3. Terminal 2: `npm run dev` — starts the Vite dev server on `http://localhost:5173`

Both need to run at the same time, in separate terminals.

## Completed scope

- [fill in: which parts of the required journey are done — browse, filter by status, inspect detail, approve/reject, etc.]
- [fill in: which minimum-completion-bar items are done — list view fields, loading/empty/error states, etc.]

## Trade-offs


I have decided to make some of these changes with the time constraint
- using plain Use Effect, instead of using Router(React Router) for the navigation of Product 
-  why status filter server-side vs client-side, anything you deliberately kept simple]

## Future improvements

[fill in — things you'd do with more time: search, risk flags, accessibility pass, etc. — the brief's "nice-to-haves" list is a good source]

## AI usage
what you used AI for:
- fixtures written personally
- debugging help for the Apollo Client v4 issues, etc


## Known gaps

[fill in — anything incomplete or deliberately skipped, including brief's own "explicitly skip" list if relevant]


# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
