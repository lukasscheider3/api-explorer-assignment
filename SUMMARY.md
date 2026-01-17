# Assignment Summary

This document provides a summary of the development process for the Public API Explorer application.

### How much time did you spend on the assignment?

I spent approximately **7-8 hours** on this assignment. This includes the initial setup, development of all features, styling, implementation of advanced features (animations, custom hooks), writing tests, and documenting the project.

### What would you do differently if you had more time?

With additional time, I would focus on these areas:

1.  **More Comprehensive Testing:** While I've included unit tests for critical parts, I would add end-to-end (E2E) tests using a framework like **Cypress** or **Playwright**. This would simulate real user flows (e.g., searching, filtering, navigating pages) to guarantee the application's stability from a user's perspective.
2.  **Accessibility (a11y) Enhancements:** I would perform a thorough accessibility audit, focusing on ARIA attributes, focus management (especially for the mobile menu), and ensuring all interactive elements are fully keyboard-navigable.
3.  **State Management for Scale:** For an application of this size, React's built-in state management is sufficient. If the app were to grow, I would consider integrating a lightweight state management library like **Zustand** to manage global state (like the API entries) more efficiently and prevent prop-drilling.
4.  **List Virtualization:** On the "All Entries" page, if the dataset were to grow into the tens of thousands, rendering performance could degrade. I would implement list virtualization (e.g., using `react-window` or `tanstack-virtual`) to only render the items currently visible in the viewport.

### What part of the assignment did you find the most challenging?

The most challenging—and rewarding—part was orchestrating the various UI/UX enhancements to work together seamlessly. Specifically, ensuring that the data fetching state, debounced search, interactive chart filtering, and pagination state all updated correctly without causing unnecessary re-renders or conflicting with Framer Motion's `AnimatePresence` animations. It required careful state management and a deep understanding of the React component lifecycle and hook dependencies.

### What part of the assignment did you find the least challenging?

Setting up the basic component structure and implementing the static layouts with React and Tailwind CSS was the most straightforward part. The excellent developer experience of Vite and the utility-first nature of Tailwind allowed for rapid prototyping and building of the core UI foundation.

### Additional Notes & Design Decisions

- **Architecture:** I chose to abstract complex logic into custom hooks (`useApi`, `useDebounce`). This keeps the page components clean, declarative, and focused on rendering, which is a scalable pattern for larger applications.
- **Performance:** Debouncing the search input was a conscious decision to prevent performance bottlenecks and excessive API calls (in a real-world scenario) on every keystroke.
- **User Experience:** Features like skeleton loading, smooth animations, and a "Scroll to Top" button were added to create a polished, modern, and user-friendly feel, moving beyond the bare minimum requirements.
- **Data Fallback Strategy:** The application first attempts to fetch live data. If it fails, it seamlessly falls back to a complete, local dataset. This ensures the application is always functional and presentable, which is crucial for a demo environment.
