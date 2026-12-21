<div align="center">
<a name="readme-top"></a>

![ILRKSY Café](./cover.png)

<img src="./logo.svg" width="60" height="60" alt="">

# ILRKSY Café

A bakery and specialty coffee page where vertical scrolling moves the product showcase sideways. The navigation and rotating type stay separate from the gallery timeline.

[Quick start](#quick-start)  ·  [Walkthrough](#walkthrough)  ·  [Source guide](#source-guide)  ·  [Production build](#production-build)

[Visit website](https://ilrksy-caffe-landingpage.vercel.app) · [Portfolio](https://ilrksy.com/)

<kbd>Vite</kbd> <kbd>React</kbd> <kbd>TypeScript</kbd> <kbd>GSAP</kbd> <kbd>Motion</kbd>

</div>

---

## Quick start

Use Node.js 22 and npm from the repository root.

```sh
npm install
npm run dev
```

Open the URL printed in the terminal.

## Walkthrough

Scroll through the showcase in both directions and check where normal page scrolling resumes.

## Source guide

| File | Responsibility |
| :--- | :--- |
| [`src/App.tsx`](src/App.tsx) | Showcase layout and GSAP scroll triggers |
| [`src/components/PillNav.tsx`](src/components/PillNav.tsx) | Navigation |
| [`src/components/RolodexText.tsx`](src/components/RolodexText.tsx) | Rotating labels |
| [`src/components/LiquidEther.tsx`](src/components/LiquidEther.tsx) | Fluid background |

## Production build

Run `npm run build` to generate the production files in `dist/`.

<p align="right"><a href="#readme-top">↑ Back to top</a></p>
