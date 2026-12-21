# ILRKSY Café

A bakery and specialty coffee page where vertical scrolling moves the product showcase sideways. The navigation and rotating type stay separate from the gallery timeline.

**Vite · React · TypeScript · GSAP · Motion**

## Run locally

Use Node.js 22 and npm from the repository root.

```sh
npm install
npm run dev
```

Open the local URL printed in the terminal. Scroll through the showcase in both directions and check where normal page scrolling resumes.

## Where to make changes

| File | Responsibility |
| :--- | :--- |
| [`src/App.tsx`](src/App.tsx) | Showcase layout and GSAP scroll triggers |
| [`src/components/PillNav.tsx`](src/components/PillNav.tsx) | Navigation |
| [`src/components/RolodexText.tsx`](src/components/RolodexText.tsx) | Rotating labels |
| [`src/components/LiquidEther.tsx`](src/components/LiquidEther.tsx) | Fluid background |

Run `npm run build` to generate the production files in `dist/`.
