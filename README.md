# MyPortfolio with Vuejs TypeScript TailwindCSS vite

<p align="center">
  <img src="https://img.shields.io/badge/Vue.js-3.5-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white" alt="Vue.js 3.5" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="Prettier" />
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint" />
</p>

<p align="center">
  A personal portfolio for showcasing my background, services, skills, and projects.
</p>

<p align="center">
  <a href="https://my-portfolio-fscs2.vercel.app/"><strong>Visit the live portfolio →</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/ahmeddevtech/MyPortfolio">Source code</a>
</p>

---

## 1. What is this project?

MyPortfolio is a personal website introducing me and presenting my work in computer science and front-end development. It has three main pages:

| Page         | What you can find                                                                       |
| ------------ | --------------------------------------------------------------------------------------- |
| **Home**     | A short introduction, contact details, and links to my social profiles.                 |
| **Services** | My web design, Arduino, and Python services, their availability, and a skills showcase. |
| **Projects** | Project cards with descriptions, technologies, images, and links to their repositories. |

Unknown routes are handled by a custom not-found page.

## 2. How did I build it?

### Languages and tools

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vue.js-42B883?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Pinia-FFD859?style=flat-square&logo=pinia&logoColor=111827" alt="Pinia" />
  <img src="https://img.shields.io/badge/Prettier-F7B93E?style=flat-square&logo=prettier&logoColor=black" alt="Prettier" />
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white" alt="ESLint" />
</p>

- **Vue 3 and TypeScript** provide typed, reusable components using the Composition API and `<script setup lang="ts">`.
- **Vue Router** handles navigation between the home, services, projects, and not-found pages.
- **Pinia** keeps profile, services, skills, and project content organized in stores.
- **Tailwind CSS** supplies the utility-first styling; scoped CSS handles page-specific animation and effects.
- The home page entrance animation runs on return navigation, while reduced-motion preferences are respected.
- **Vite** runs the development server and builds the production site. The Vue and Tailwind Vite plugins are configured in `vite.config.ts`.
- Small Vue composables keep reusable behavior separate, including the route-aware navigation indicator and the animated binary-rain canvas.

### Workflow

1. Page components read their content from Pinia stores.
2. Reusable cards display service, skill, and project data through typed props.
3. Vue Router renders the page for the current route while the shared header provides navigation.
4. Vite checks and bundles the app for production; Vercel hosts the deployed site.

### Project structure

```text
src/
├── assets/       # Shared types and global Tailwind styles
├── components/
│   ├── cards/    # Project, service, and skill cards
│   ├── layout/   # Header, footer, and not-found page
│   └── pages/    # Home, services, and projects pages
├── composables/  # Reusable route, navigation, and canvas behavior
├── router/       # Vue Router configuration
├── stores/       # Pinia profile, services, skills, and projects data
├── App.vue
└── main.ts       # App setup and mounting
public/           # Images and icons served as static assets
```

### Run locally

Use Node.js `^22.18.0` or `>=24.12.0`.

```bash
git clone https://github.com/ahmeddevtech/MyPortfolio.git
cd MyPortfolio
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## 3. Preview, Vercel deployment, and live URL

<p align="center">
  <a href="https://my-portfolio-fscs2.vercel.app/">
    <img src="https://img.shields.io/badge/Vercel-Live-black?logo=vercel" alt="Deployed with Vercel" />
  </a>
</p>

<p align="center">
  <a href="https://my-portfolio-fscs2.vercel.app/">
    <img src="./public/imgs/projects-imgs/my-portfolio.png" alt="MyPortfolio project artwork showing its Vue, TypeScript, Tailwind CSS, and Vite stack" width="800" />
  </a>
</p>

- **Live website:** [https://my-portfolio-fscs2.vercel.app/](https://my-portfolio-fscs2.vercel.app/)
- **Vercel project:** [https://vercel.com/fscs2/my-portfolio](https://vercel.com/fscs2/my-portfolio)

Vercel builds and hosts this Vite application. The frontend does **not** make runtime calls to the Vercel REST API, so no Vercel API token or secret is needed in the client. Vercel’s [REST API](https://vercel.com/docs/rest-api) is relevant if deployment management is automated externally; it is not an application dependency.
