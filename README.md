# Portfolio Project

This is the base structure for a technology services portfolio built with React, Vite, and Tailwind CSS.

## Project Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── .eslintrc.cjs
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── assets/
    ├── components/
    │   ├── Navbar.tsx
    │   └── Hero.tsx
    ├── layouts/
    │   └── Layout.tsx
    ├── pages/
    ├── data/
    ├── hooks/
    └── utils/
```

## Setup Instructions

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Open your browser to `http://localhost:5173` (or the port shown in the terminal).

## Key Files

- `src/App.tsx`: Main app component that renders the Layout.
- `src/layouts/Layout.tsx`: Base layout including Navbar and main content area.
- `src/components/Navbar.tsx`: Responsive navbar with smooth scrolling.
- `src/components/Hero.tsx`: Hero section with name, slogan, and call to action.

## Notes

- The project uses TypeScript for better code quality and scalability.
- Tailwind CSS is configured for styling with a modern, minimal design.
- The navbar is responsive with a mobile hamburger menu.
- Smooth scrolling is implemented for navigation.