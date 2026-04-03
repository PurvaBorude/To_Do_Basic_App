<<<<<<< HEAD
# 📝 Task Manager App (React + TypeScript)

## 🚀 Overview

This is a production-quality Task Manager application built using React (with TypeScript).
It supports task creation, editing, deletion, filtering, searching, sorting, and persistence using localStorage.

The goal of this project was to demonstrate clean architecture, proper state management, and a user-friendly UI.

---

## ✨ Features

### 🔹 Task Management

* Create a new task
* Edit existing tasks
* Delete tasks
* Mark tasks as **completed / pending**

---

### 🔹 Filtering, Sorting & Search

* Filter by:

  * All
  * Completed
  * Pending
* Case-insensitive search by title
* Sort by:

  * Newest first
  * Oldest first

---

### 🔹 Persistence

* Tasks are stored using **localStorage**
* Selected filter, search, and sort states are preserved across refresh

---

### 🔹 UI States

* Loading state while fetching initial data
* Error handling for API failures
* Empty state when no tasks are available

---

## 🧱 Tech Stack

* React (Functional Components)
* TypeScript
* Hooks (`useState`, `useEffect`)
* Vite (for fast development)

---

## 🏗️ Project Structure

```bash
src/
 ├── components/
 │    ├── TaskList.tsx
 │    ├── TaskItem.tsx
 │    ├── TaskForm.tsx
 │    ├── Filters.tsx
 │    ├── SearchBar.tsx
 │    └── SortControl.tsx
 │
 ├── services/
 │    ├── api.ts        # API fetching logic
 │    └── storage.ts    # localStorage helpers
 │
 ├── utils/
 │    └── helpers.ts    # filtering, sorting, searching logic
 │
 ├── types/
 │    └── task.ts       # Type definitions
 │
 ├── App.tsx            # Main state + logic
 └── main.tsx
```

---

## 🧠 Architecture & Design Decisions

### 🔹 Single Source of Truth

All core state (tasks, filters, search, sort) is maintained in `App.tsx` to ensure consistency and predictable data flow.

---

### 🔹 Separation of Concerns

* **Components** → UI rendering
* **Services** → API & storage logic
* **Utils** → pure functions (filter/search/sort)
* **Types** → strict data contracts

---

### 🔹 Derived State

Filtered and sorted tasks are computed dynamically instead of being stored separately, avoiding duplication and sync issues.

---

### 🔹 Reusable Components

* `TaskForm` is reused for both create and edit operations
* `TaskItem` handles individual task interactions

---

## ⚖️ Trade-offs

* Used **localStorage** instead of backend for simplicity and offline persistence
* Avoided Context API / Redux to keep architecture simple for this scale
* Basic CSS used instead of UI libraries to reduce overhead

---

## ⚙️ Setup Instructions

1. Clone the repository:

```bash
git clone <your-repo-link>
cd <project-folder>
```

2. Install dependencies:

```bash
npm install
```

3. Run the app:

```bash
npm run dev
```

4. Open in browser:

```
http://localhost:5173
```

---

## 🌐 API Used

Initial data is fetched from:

```
https://jsonplaceholder.typicode.com/todos
```

Only the first 10 tasks are used and transformed into the app's data model.

---

## 📊 Evaluation Coverage

* ✅ Core functionality (CRUD, filtering, sorting)
* ✅ Clean code structure
* ✅ UI states handled
* ✅ Persistence implemented
* ✅ Reusable components

---

## 📌 Optional Enhancements (Implemented / Possible)

* Debounced search
* Confirmation before delete
* Dark mode (optional future enhancement)
* Drag n Drop feature to organise tasks manually
* Grouping particular tasks under one tag and filtering as per that tag

---

## 📎 Author

Purva Borude

---
=======
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
>>>>>>> ac07815 (Entire folder added to the repo)
