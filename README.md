# Vignesh N — Developer Portfolio

A personal developer portfolio showcasing Vignesh N's profile, technical skills, featured projects, internship experience, academic background, certifications, and contact information.

## Tech Stack

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**

## Features

- Responsive editorial design across desktop, tablet, and mobile viewports
- Interactive navigation with smooth section scrolling and mobile drawer alignment
- Categorized technical skills with interactive filtering
- ProjectMate interactive project showcase with module-linked feature filtering
- Project detail modals for architectural and implementation context
- Responsive layouts with semantic HTML structure
- Accessibility-conscious keyboard navigation and visible focus indicators
- Reduced-motion support (`prefers-reduced-motion`)
- Direct contact links

## Project Structure

```text
.
├── index.html
├── package.json
├── bun.lock
├── tsconfig.json
├── vite.config.ts
└── src
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── components
    │   ├── AboutSection.tsx
    │   ├── AmbientBackground.tsx
    │   ├── ContactSection.tsx
    │   ├── EducationAndCertsSection.tsx
    │   ├── ExperienceSection.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── InteractiveButton.tsx
    │   ├── Navbar.tsx
    │   ├── ProjectDetailsModal.tsx
    │   ├── ProjectsSection.tsx
    │   ├── RevealSection.tsx
    │   ├── SkillsSection.tsx
    │   ├── TechIcon.tsx
    │   └── TiltCard.tsx
    └── utils
        ├── interactionMath.ts
        ├── interactionMath.test.ts
        ├── portfolioData.ts
        ├── portfolioHelpers.ts
        ├── portfolioHelpers.test.ts
        └── usePointerEffects.ts
```

## Getting Started

This project uses [Bun](https://bun.sh/) (`bun.lock`) as its primary package manager and task runner.

### 1. Install Dependencies

```bash
bun install
```

### 2. Run the Development Server

```bash
bun run dev
```

The development server runs at `http://localhost:3000`.

### 3. TypeScript Checking

```bash
bun run lint
```

### 4. Run Unit Tests

```bash
bun run test
```

### 5. Build for Production

```bash
bun run build
```

You can preview the production build locally with:

```bash
bun run preview
```

## Build

Running `bun run build` compiles and bundles the application into the `dist/` directory as static assets ready for hosting.

## Deployment

As a static frontend application built with Vite, this portfolio can be deployed directly to platforms such as **Vercel** or **Netlify** with:

- **Build command**: `bun run build`
- **Output directory**: `dist`

Live URL: _To be added after deployment_

## Contact

- **Location**: Coimbatore, India
- **Email**: [vignesh.n.0309@gmail.com](mailto:vignesh.n.0309@gmail.com)
- **Phone**: [+91 7339459773](tel:+917339459773)
- **LinkedIn**: [linkedin.com/in/vignesh-n14](https://www.linkedin.com/in/vignesh-n14)
