# Vite App - Project Portfolio Filter

A React + TypeScript application demonstrating advanced filtering, sorting, and state management patterns. Built with Vite for fast development, styled with Tailwind CSS v4, and optimized for production builds.

## Setup Instructions

### Prerequisites

- **Node.js**: v18.17.0 or higher (recommended: v20.x LTS)
- **npm**: v9.x or higher

### Installation

```bash
# Navigate to the vite-app directory
cd vite-app

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests in watch mode |
| `npm run test:run` | Run unit tests once |
| `npm run test:coverage` | Run tests with coverage report |

---

## What I Built

### Project Portfolio Filter Feature

An interactive project filtering and search application that demonstrates:

- **Real-time search** across multiple fields (title, description, client, tags)
- **Multi-select category filters** (Web App, Mobile App, E-Commerce, Fintech, Healthcare)
- **Status filters** (Completed, In Progress, Planned)
- **Sorting** by year, title, or client (ascending/descending toggle)
- **Active filter count** with one-click reset

### How to Navigate

1. **Search**: Type in the search box to filter projects by title, description, client name, or tags
2. **Filter by Category**: Click category chips to toggle filtering (multiple selections allowed)
3. **Filter by Status**: Click status chips to filter by project status
4. **Sort**: Use the dropdown to change sort field; clicking the same field toggles order
5. **Reset**: Click "Reset" button to clear all filters

### Component Architecture

```
src/
├── components/              # Reusable UI components (for testing)
│   ├── SearchInput.tsx      # Search input with clear button
│   ├── FilterChip.tsx       # Toggle button for filters
│   ├── FilterPanel.tsx      # Filter controls container
│   ├── ProjectCard.tsx      # Individual project display
│   ├── ProjectList.tsx      # Grid of project cards
│   └── SortSelect.tsx       # Sort dropdown control
├── hooks/
│   └── useProjectFilter.ts  # Custom hook for all filter logic
├── data/
│   └── projects.ts          # Mock project data (English)
├── types/
│   └── project.ts           # TypeScript interfaces
├── test/
│   └── setup.ts             # Vitest setup
├── App.tsx                  # Main application (all UI inline)
└── index.css                # Tailwind CSS import
```

**Note**: The main `App.tsx` contains all UI components inline with Tailwind classes for simplicity. The separate component files in `components/` are kept for unit testing purposes.

---

## Key Technical Decisions & Trade-offs

### State Management

| Decision | Rationale | Trade-off |
|----------|-----------|-----------|
| **Custom hook (`useProjectFilter`)** | Encapsulates all filter logic, reusable, testable | Could use Zustand for larger apps |
| **Derived state with `useMemo`** | Filtered results computed only when dependencies change | Memory vs. computation trade-off |
| **`useCallback` for handlers** | Prevents unnecessary re-renders of child components | Slight overhead for simple cases |

### Why Not Redux/Zustand?

For this scope, a custom hook provides:
- Zero additional dependencies
- Full TypeScript inference
- Easy testing with `renderHook`
- Clear data flow without boilerplate

For a larger app with shared state across routes, I'd consider Zustand or Jotai.

### Component Design Principles

1. **Single Responsibility**: Each component does one thing well
2. **Props over internal state**: Parent controls state, children are presentational
3. **Composition**: `FilterPanel` composes `FilterChip` components
4. **Type Safety**: All props have TypeScript interfaces

---

## Responsiveness

### Breakpoint Strategy

| Breakpoint | Layout |
|------------|--------|
| Mobile (< 1024px) | Single column, stacked filters |
| Desktop (≥ 1024px) | 4-column grid: 1 sidebar + 3 content |

### Responsive Patterns

- **CSS Grid**: Responsive grid for project cards
- **Card grid**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for project cards
- **Flexible spacing**: Consistent padding and gaps with Tailwind utilities
- **Mobile-first**: All filters in a single card above the project grid

---

## Accessibility

### Implemented Features

- **Semantic HTML**: `<header>`, `<main>`, `<aside>`, `<section>`, `<article>`
- **Form labels**: All inputs have associated labels
- **ARIA attributes**:
  - `aria-label` on search input and clear button
  - `aria-pressed` on filter chips (toggle buttons)
  - `aria-current` on active pagination dots
- **Keyboard navigation**: All interactive elements focusable and operable
- **Focus indicators**: Visible focus rings on all interactive elements
- **Screen reader text**: Meaningful labels for icon-only buttons

### Color Contrast

- Primary blue (#2563EB) on white: 4.5:1 ratio (WCAG AA)
- Gray text (#4B5563) on white: 4.6:1 ratio (WCAG AA)

---

## Performance

### Optimizations

| Technique | Implementation |
|-----------|----------------|
| **Memoized filtering** | `useMemo` prevents recalculation on unrelated renders |
| **Stable callbacks** | `useCallback` prevents child re-renders |
| **Minimal re-renders** | State updates are granular (search, categories, statuses separate) |
| **No unnecessary effects** | Pure derived state, no `useEffect` for filtering |

### Bundle Size Considerations

- No UI library (smaller bundle)
- Vitest only in devDependencies
- Tree-shakeable imports

---

## Testing

### Test Coverage

| File | Tests | Coverage |
|------|-------|----------|
| `useProjectFilter.test.ts` | 20+ tests | Hook logic, filtering, sorting |
| `SearchInput.test.tsx` | 8 tests | Input behavior, clear button |
| `FilterChip.test.tsx` | 5 tests | Toggle state, accessibility |
| `ProjectCard.test.tsx` | 9 tests | Rendering, status labels |

### Running Tests

```bash
# Watch mode (development)
npm run test

# Single run (CI)
npm run test:run

# With coverage
npm run test:coverage
```

### Test Patterns Used

- **`renderHook`**: Testing custom hooks in isolation
- **`act`**: Wrapping state updates
- **`screen` queries**: Accessible queries (getByRole, getByLabelText)
- **`vi.fn()`**: Mock functions for callbacks

---

## What I'd Do Next

### With More Time

1. **URL State Sync**
   - Sync filters to URL query params (`?search=milan&category=mobile-app`)
   - Shareable filtered views
   - Browser back/forward support

2. **Pagination/Infinite Scroll**
   - Handle larger datasets
   - Virtual scrolling for performance

3. **Advanced Filters**
   - Year range slider
   - Tag autocomplete
   - Saved filter presets

4. **Data Fetching**
   - React Query for server state
   - Loading and error states
   - Optimistic updates

5. **Animations**
   - Filter transitions with Framer Motion
   - Card enter/exit animations
   - Skeleton loading states

6. **E2E Tests**
   - Playwright for full user flows
   - Visual regression testing

7. **Storybook**
   - Component documentation
   - Visual testing
   - Design system showcase

---

## Project Structure

```
vite-app/
├── src/
│   ├── components/          # UI components
│   │   ├── FilterChip.tsx
│   │   ├── FilterChip.test.tsx
│   │   ├── FilterPanel.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectCard.test.tsx
│   │   ├── ProjectList.tsx
│   │   ├── SearchInput.tsx
│   │   ├── SearchInput.test.tsx
│   │   └── SortSelect.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useProjectFilter.ts
│   │   └── useProjectFilter.test.ts
│   ├── data/                # Mock data
│   │   └── projects.ts
│   ├── types/               # TypeScript types
│   │   └── project.ts
│   ├── test/                # Test setup
│   │   └── setup.ts
│   ├── App.tsx              # Main app component
│   ├── index.css            # Tailwind CSS import
│   └── main.tsx             # Entry point
├── package.json
├── vite.config.ts           # Vite + Vitest config
├── tsconfig.json
└── README.md
```

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI library |
| TypeScript | 5.9.x | Type safety |
| Vite | 7.x (rolldown) | Build tool |
| Tailwind CSS | 4.x | Utility-first CSS |
| Vitest | 1.6.x | Unit testing |
| Testing Library | 16.x | Component testing |

---

## License

Private project for demonstration purposes.
