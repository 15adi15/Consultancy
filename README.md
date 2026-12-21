# Global Industrial Consulting

[Visit the website](https://15adi15.github.io/Consultancy/)

A React and Vite website for Sanjay Sharad Bhore’s pulp and paper consultancy. Visitors can explore mill services, estimate potential water, fibre or steam savings, and prepare an email enquiry.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` to check the project. Run `npm run preview` to serve the production build locally.

## Content

- [Consultant and services](src/content.js) holds the public name, business email and consultation topics.
- [Career journal](src/milestones.js) contains fictional examples. Each example keeps its sample label until replaced by an approved milestone.
- [Impact calculator](src/components/Calculator.jsx) uses illustrative values and estimates gross savings before project costs.
- [Artwork](docs/imagery.md) describes the illustrations and source imagery.

The enquiry form opens an email draft in the visitor’s mail app. Visitors can also copy the draft.

## Hosting

Pushing to `main` runs the [Pages workflow](.github/workflows/pages.yml). It installs locked dependencies, lints the project, builds it for `/Consultancy/` and deploys the contents of `dist`. The site uses hash links for individual sections, including [the journal](https://15adi15.github.io/Consultancy/#journey).

To preview the same URL structure locally, run `npm run build -- --base=/Consultancy/` followed by `npm run preview -- --base=/Consultancy/`.
