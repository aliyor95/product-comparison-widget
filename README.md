# Product Comparison Widget

A single-page app for comparing smartphone specifications side by side, built with
**React + TypeScript + Vite + Tailwind CSS** and animated with **Framer Motion**.

## Features

- **Mock catalog** of 8 smartphones, each with 7 specs (price, storage, RAM, screen size, processor, battery, camera).
- **Selection limit** of 3 products. Cards are disabled (and an alert is shown) once the limit is reached.
- **Comparison table** where rows are specifications and columns are the selected products.
- **Difference highlighting** — any spec row whose values differ across the selected products is shaded red and tagged `Differs`.
- **Remove** button on each product column, plus a **Clear all** action.
- **localStorage persistence** — your selection survives a page reload.
- **Responsive, modern UI** with a dark-red/white palette and Framer Motion add/remove animations.

## Project structure

```
src/
├── App.tsx                  # Page layout + selection state (localStorage-backed)
├── components/
│   ├── ProductList.tsx      # Grid of product cards
│   ├── ProductCard.tsx      # Single selectable product
│   └── ComparisonTable.tsx  # Specs-as-rows table + diff highlighting
├── data/products.ts         # Mock products + spec-row definitions
├── hooks/useLocalStorage.ts # Generic persisted-state hook
└── types/product.ts         # Product / ProductSpecs / SpecRow interfaces
```

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run lint     # run ESLint
npm run preview  # preview the production build
```
