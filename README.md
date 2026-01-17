# Public API Explorer

This is a sophisticated web application built as a frontend developer assignment. It allows users to explore, filter, search, and visualize a vast collection of public APIs, fetched from the [Public APIs](https://api.publicapis.org/) REST service.

The application is designed with a strong focus on UI/UX, performance, and code quality, inspired by the modern and clean aesthetic of the [NGEN homepage](https://www.ngen-group.eu/).

## ✨ Features

- **Two Main Views:** A "Random Entry" page for discovery and an "All Entries" page for comprehensive exploration.
- **Responsive Design:** A fully responsive interface that works seamlessly on desktop, tablet, and mobile devices, including a collapsible mobile navigation menu.
- **Advanced Filtering & Searching:**
  - Filter entries by category.
  - Real-time search by API title or description.
  - **Debounced search input** for enhanced performance.
- **Interactive Data Visualization:**
  - Bar and Pie charts powered by **Highcharts** to visualize API distribution across categories.
  - Charts are fully interactive, allowing users to filter the main list by clicking on chart segments.
- **Robust User Experience:**
  - Smooth page transitions and staggered list animations using **Framer Motion**.
  - **Skeleton loading states** to improve perceived performance.
  - Clear error messages with a "Retry" option for failed data fetches.
  - **Pagination** for handling the large dataset efficiently.
  - A "Scroll to Top" button for easy navigation on long pages.
- **Clean & Scalable Architecture:**
  - Written entirely in **TypeScript** for type safety.
  - Built with modern **React Hooks**, including custom hooks (`useApi`, `useDebounce`) to abstract and reuse complex logic.
  - A clear, component-based file structure for maintainability.
- **Testing:**
  - Unit tests for critical components, hooks, and services using **Vitest** and **React Testing Library**.

## 🛠️ Tech Stack

- **Framework:** React 18+
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Charts:** Highcharts
- **Testing:** Vitest, React Testing Library, JSDOM

## 🚀 Running the Application Locally

**Prerequisites:**
- Node.js (v18 or higher recommended)
- npm

**Instructions:**

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd api-explorer-app
    ```
    (Or simply use the downloaded project folder).

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173` (or the address shown in your terminal).

## 📦 Available Scripts

- `npm run dev`: Starts the development server with Hot Module Replacement (HMR).
- `npm run build`: Compiles and bundles the application for production.
- `npm run lint`: Lints the codebase for potential errors.
- `npm run test`: Runs the unit tests with Vitest.
- `npm run preview`: Serves the production build locally for previewing.
