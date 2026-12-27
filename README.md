# CunctumUI

## About
Cunctum comes from Latin and means "together". As Cunctae is a space where all things converge, this UI library represents the concept of bringing components together in harmony.

## Overview
CunctumUI is a modern component library built with TypeScript and Vite, following atomic design principles. It provides a collection of reusable UI components with dedicated controls and type safety.

## Key Features
- Built with [TypeScript](https://www.typescriptlang.org/) for type safety
- Developed using [Vite](https://vitejs.dev/) for optimal development experience
- Implements [Atomic Design](https://atomicdesign.bradfrost.com/) methodology
- Supports [Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Container_Queries) for responsive components
- Visual regression testing with [Chromatic](https://www.chromatic.com/)
- Interactive component documentation

## Technologies
- **Framework**: Vanilla JavaScript
- **Build Tool**: Vite
- **Testing**: Chromatic
- **Design System**: Atomic Design Methodology
- **CSS Features**: Container Queries

## Getting Started
```sh
npm install @cunctae/cunctum-ui   # from npm
```
```ts
import "@cunctae/cunctum-ui/style.css";
import { createButton } from "@cunctae/cunctum-ui";
```

## Documentation
Docs: https://ui.cunctae.com (Astro + Starlight). Storybook: https://ui-storybook.cunctae.com. Both are Cloudflare Workers (static assets).

```sh
npm run dev          # docs site (cd docs && npm install first)
npm run storybook    # component playground
npm run deploy       # build and deploy both Workers (wrangler)
```

## Contributing
[Coming soon]

## License
[Coming soon]


