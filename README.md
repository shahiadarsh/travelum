# Travelum Project Documentation

This document provides a comprehensive overview of the Travelum project, including its tech stack, folder structure, and core functionalities.

## 1. Project Overview

Travelum is a modern, feature-rich web application designed as a travel magazine and blog platform. It allows users to read articles, browse through digital magazine issues, and interact with various content. The application features a clean, aesthetic design and is built with a focus on user experience and performance. It includes user authentication, content browsing, and API integrations for handling PDF-based magazines.

## 2. Tech Stack

The project leverages a modern tech stack for building a performant and scalable web application.

-   **Framework**: [Next.js](https://nextjs.org/) (v15) with the App Router is used as the primary React framework for server-side rendering (SSR), static site generation (SSG), and client-side navigation.
-   **Language**: [TypeScript](https://www.typescriptlang.org/) is used for static typing, improving code quality and maintainability.
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) is used for utility-first styling, enabling rapid UI development. It is configured with the official typography and forms plugins.
-   **UI Components**: [shadcn/ui](https://ui.shadcn.com/) provides a set of accessible and reusable components that are integrated directly into the project. This is complemented by [Radix UI](https://www.radix-ui.com/) primitives.
-   **State Management**: [Zustand](https://github.com/pmndrs/zustand) is used for lightweight, global state management, particularly for handling the authentication state.
-   **API Communication**: [Axios](https://axios-http.com/) is used for making HTTP requests to the backend API. It is configured with interceptors for caching and automatic handling of authentication tokens and session expiry.
-   **Linting & Formatting**: [Biome](https://biomejs.dev/) is used for linting and formatting the codebase, ensuring consistent code style and quality.
-   **Package Manager**: [pnpm](https://pnpm.io/) is used for efficient package management.

## 3. Folder Structure

The project follows a structured and organized folder layout within the `/src` directory.

-   **/public**: Contains static assets like images, icons, and the web manifest file, which are served directly by the browser.

-   **/src**: The main source code directory for the application.
    -   **/app**: The core of the Next.js application, using the App Router paradigm.
        -   **Route Groups**: The folder structure defines the application's routes. High-level routes include:
            -   `/`: The home page.
            -   `/about`: The about page.
            -   `/auth`: Contains pages for `login`, `signup`, and `reset-password`.
            -   `/blogs`: The main blog listing page and a dynamic route `[slug]` for individual blog posts.
            -   `/contact`: The contact page.
            -   `/magazine`: The main magazine listing page and a dynamic route `[slug]` for individual magazine issues.
            -   `/profile`: The user profile page.
        -   **/api**: Contains backend API route handlers.
            -   `/pdf-page-count/route.ts`: An API endpoint that returns the page count of a PDF file. (Currently returns a mock value).
            -   `/pdf-to-image/route.ts`: An API endpoint that converts a specific page of a PDF to an image. (Currently returns a placeholder image).
    -   **/assets**: Contains project-specific assets that are imported as modules.
    -   **/components**: Contains all reusable React components, organized by feature.
        -   `/blog`, `/contact`, `/home`, `/magazine`: Components specific to a particular feature or page.
        -   `/shared`: Components used across multiple pages, such as `Header`, `Footer`, and `InstagramGallery`.
        -   `/ui`: Generic, low-level UI components, many of which are from shadcn/ui (e.g., `Button`, `Dialog`, `Input`).
    -   **/config**: Contains configuration files for services and environment variables.
        -   `axios.ts`: Configures a global Axios instance with a base URL and interceptors to handle admin authentication tokens and 401 responses by redirecting to the login page.
        -   `userAxios.ts`: Configures a separate Axios instance for user-specific API calls. It includes advanced interceptors to handle access token injection, and more importantly, to automatically refresh expired tokens using a refresh token without interrupting the user flow. It also queues and retries failed requests after a successful token refresh.
        -   `env.config.ts`: Exports an `ENV` object containing environment variables, providing a single source of truth for configuration.
    -   **/hooks**: Contains custom React hooks for shared logic.
        -   `useAuth.ts`: A hook that manages the user's authentication state. It checks `localStorage` for a user session on mount, listens for storage events to sync auth state across tabs, and provides a `logout` function.
        -   `useTokenValidation.ts`: A hook that validates the user's access token on component mount by making a request to a validation endpoint. It leverages the `userAxios` interceptor to handle token refreshing if necessary.
    -   **/lib**: Contains utility functions.
        -   `utils.ts`: Exports helper functions. The most notable is `cn`, which merges Tailwind CSS classes from `clsx` and `tailwind-merge`, allowing for conditional and cleaner class name definitions. It also contains a `formatName` utility for string manipulation.
    -   **/stores**: Contains global state management stores.
        -   `useAuthStore.ts`: A Zustand store that provides a global state for authentication. It holds the `user` object and loading status. It includes actions to `setUser`, `logout`, and `checkAuth`. It also initializes its state from `localStorage` and listens to storage events to keep the auth state synchronized across the application.

