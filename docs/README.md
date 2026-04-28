# Crane Core Group - Frontend Application

## 1. Project Overview
Crane Core Group is an AI-powered construction intelligence platform designed to streamline and manage construction data, 3D modeling, and financial insights. It helps construction professionals manage workspaces, run compliance checks, inspect models, and estimate costs efficiently.

## 2. System Architecture
This is a modern React application built on top of Vite for extremely fast compilation. The architecture is modular and feature-driven, isolating complex business domains into their own directories.

**Data Flow Framework**: 
- **View Layer**: React (with Shadcn/Radix components)
- **State Layer**: Zustand (Centralized global state) + Local React State
- **Async Data Fetching**: React Query for API interactions and caching
- **Styling**: Tailwind CSS + Shadcn design tokens

## 3. Folder Structure (Detailed)

```text
/src
  /app          # Main application setup, configuration, and routing (App.tsx, main.tsx)
  /components   # Broadly shared React components
    /ui         # Presentational/Primitive components from Shadcn UI
    /layout     # Structural components (Sidebar, Topbar)
    /shared     # Reusable business components agnostic to features
  /features     # Feature-based modular logic containing pages and specialized components
    /workspace  # Workspace inspection, 3D blueprints, layout viewing
    /dashboard  # Overview metrics, projects list, recent activities
    /auth       # Login and signup features
    /scanner    # Scanning interactions, AI document parsing
    /report     # Analytics and detailed reporting features
    /admin      # Team management and administration settings
  /store        # Global state management utilizing Zustand
  /services     # API calls, adaptors, and external service connectors
  /types        # Shared TypeScript interfaces and utility types
  /constants    # Hardcoded values, mock data, enum structures
  /hooks        # Global custom React hooks (e.g. useMobile, useToast)
  /styles       # Tailwind CSS files and foundational CSS entry points
  /utils        # Generic helper functions and formatting
```

## 4. Setup & Running Instructions

**Prerequisites:** 
- Node.js >= 18
- npm or yarn or pnpm or bun

**Installation:**
```bash
npm install
```

**Development Server:**
```bash
npm run dev
```

**Production Build:**
```bash
npm run build
```

**Running Tests/Linting:**
```bash
npm run lint
npm run test
```

## 5. Design System
- **Colors**: Defined in `src/styles/index.css` via CSS custom properties dynamically linked with Tailwind configuration.
- **Typography**: Inherits standard inter/sans-serif defined globally.
- **Components**: Derived from Shadcn UI. Strictly adhere to these components to ensure aesthetic harmony. Avoid inline styles entirely. Use `tailwind-merge` (`cn` utility) for conditional class names.

## 6. State Management
We use **Zustand** for centralized state. Local state is kept strictly for UI interactions (like dropdown toggles). Any state that persists across views (like user profile, current project context, dark mode setting) must be managed inside `/src/store`. Data fetching state is managed by `@tanstack/react-query`.

## 7. API Layer (Backend Ready)
The codebase uses simulated endpoints (Promises resolving mock data). Every interaction is routed through the `/src/services` folder. This means when attaching a real backend (REST/GraphQL), only the service layer needs changing, while UI components remain untouched.

## 8. Core Features Explained
- **Workspace**: Integrates 2D/3D viewers. Demonstrates compliance, cost, and materials.
- **Dashboard**: High-level telemetry of projects, tasks, and budgets.
- **AI Scanner**: Simulates AI model parsing by 'scanning' structural blueprints.
- **Reports**: Granular breakdown of compliance passing checks and material shortages.

## 9. Engineering Principles
- **TypeScript Strictness**: `any` types are prohibited. Interfaces must be declared in `/src/types` unless strictly local.
- **Clean Functions**: Keep view functions declarative. Move heavy data transformation logic to utility or service functions.
- **Modularity**: Components over 200 lines should be split into smaller, focused sub-components.

## 10. How to Extend the System

**Add a new feature:**
1. Create a folder in `/src/features/your-feature`.
2. Add its components, index exports, and unique helper functions.
3. Import the top-level view component in `/src/app/App.tsx` router.

**Add a new API:** 
1. Build the endpoint mock or fetch wrapper inside `/src/services/api.ts`.
2. Document the return interface in `/src/types/api.d.ts`.
3. Call it within a feature component via `useQuery` or `useMutation` from React Query.

## 11. Known Issues / Limitations
- 3D Viewer currently uses placeholder SVG elements instead of Three.js. This will need to be replaced with `@react-three/fiber` for actual 3D rendering.
- Authentication relies on local placeholders.

## 12. Future Scope
- **Real-Time Collaboration**: Implement WebSockets for co-authoring workspace plans.
- **Offline Mode**: Expand standard PWA functionality for disconnected construction site usage.
- **Complex Auth Flow**: JWT refresh token mechanisms.
