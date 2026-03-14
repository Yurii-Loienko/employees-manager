# Employees Manager

A React application for managing an employee list with full CRUD operations, filtering, sorting, theming, and data export/import capabilities.

## Tech Stack

- **React 19** (class components)
- **Bootstrap 5** (base grid & UI components)
- **Sass** (styling with variables)
- **CSS Variables** (theming system)
- **react-transition-group** (list animations)
- **PropTypes** (props type-checking)
- **localStorage** (client-side data persistence)

## Features

| Feature | Description |
|---|---|
| **CRUD** | Add, inline-edit name & salary, delete with Undo |
| **Search** | Real-time case-insensitive search by name |
| **Filtering** | All / promoted / salary > $1000 |
| **Sorting** | Default / by name A-Z / by salary descending |
| **Form validation** | Inline errors: name >= 3 chars, salary > 0 |
| **Undo delete** | Toast notification with 4-second undo window |
| **Dark/Light theme** | Toggle with localStorage persistence |
| **Responsive design** | Mobile-friendly layout (768px breakpoint) |
| **Export** | Download data as JSON or CSV |
| **Import** | Upload JSON file with automatic validation |
| **Dashboard stats** | Employee count, awarded count, total salary |

## Component Architecture

```
App (stateful — state, business logic, theme)
├── AppInfo — dashboard stats (3 metrics)
├── SearchPanel — search input
├── AppFilter — filter buttons + sort controls
├── EmployersList — animated list + empty state
│   └── EmployeesListItem — item with inline editing
├── EmployersAddForm — form with validation
└── Export/Import actions
```

## Key Patterns & Practices

- **Lifting state up** — single source of truth in `App`
- **Controlled components** — all forms and inputs are controlled
- **Immutable state updates** — spread operator, no mutations
- **Data pipeline composition** — `search → filter → sort` chain
- **CSS Variables** — full theming system without style duplication
- **Component lifecycle** — `componentDidUpdate` for localStorage sync
- **PropTypes** — runtime type checking and documentation for all components
- **Animations** — `TransitionGroup` + `CSSTransition` for smooth list transitions

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.


![img.png](img.png)
