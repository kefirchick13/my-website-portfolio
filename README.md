## My Portfolio – Architecture Overview

This is a personal portfolio built with **Next.js (App Router)** and **SCSS**.

### Routes / Pages

- **`/`** – redirects to `/about`.
- **`/about`** – единственная реальная страница с контентом. Внутри неё есть табы:
  - `tab=about` – About me.
  - `tab=skills` – Skills.
  - `tab=projects` – Projects.
  - `tab=contact` – Contact.

Все разделы – это логические вкладки внутри `/about`, а не отдельные страницы.

### UI Architecture (modules)

- **Global layout**
  - `src/app/layout.tsx` – root HTML/body layout, global fonts, base styles (`globals.css`).

- **Portfolio shell**
  - `src/components/PortfolioLayout/PortfolioLayout.tsx`
    - Общий layout портфолио:
      - Фон и контейнер (`.macbook-pro`).
      - Грид (`.portfolio-layout`).
      - Основная колонка (`.portfolio-main`).
    - Стили компонента: `src/components/PortfolioLayout/PortfolioLayout.scss`.

- **Navigation**
  - `src/components/SideMenu/SideMenu.tsx`
    - Client component (`"use client"`).
    - Использует `next/link`, `usePathname`, `useSearchParams` для активного таба.
    - Все пункты ведут на `/about` с разными `?tab=...`.
    - Стили компонента: `src/components/SideMenu/SideMenu.scss`.

- **Header**
  - `src/components/Header/Header.tsx`
    - Показывает приветствие, имя и описание роли.
    - Используется внутри `PortfolioLayout`.
    - Стили компонента: `src/components/Header/Header.scss`.

- **Projects**
  - `src/modules/projects/ProjectCard.tsx`
    - Reusable card for a single project.
    - Props: `id`, `title`, `description`, optional `link`.
  - `src/modules/projects/ProjectsList.tsx`
    - Local array of projects (can later be replaced with data fetching).
    - Maps projects to `ProjectCard`.

- **Contact**
  - `src/modules/contact/ContactSection.tsx`
    - Title, description and buttons for Email / GitHub / LinkedIn.

- **Text sections**
  - Route: `src/app/about/page.tsx`
    - Рендерит разные секции (About, Skills, Projects, Contact) в зависимости от `searchParams.tab`.
    - Подключает свои стили страницы: `about/about.scss`.

### Styling & SCSS

- **Global CSS**
  - `src/app/globals.css`
    - Базовые сбросы и типографика (от Next.js).

- **Page-level SCSS**
  - `src/app/about/about.scss`
    - Стили, специфичные для страницы `/about`:
      - Контентные блоки: `.portfolio-section*`, `.projects*`, `.project-card*`, `.contact*`.
    - Импортируется только в `src/app/about/page.tsx`.

### How to run

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

