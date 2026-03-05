# Income & Expense Tracker Dashboard

A production-ready, modern fintech dashboard built with React, Tailwind CSS, and Recharts.

## 🚀 Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   # If the build fails with a Tailwind/PostCSS plugin error, install the extra package:
   # npm install -D @tailwindcss/postcss
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
3. **Build for production:**
   ```bash
   npm run build
   ```

## 🏗️ Technical Architecture & Explanations

### 1. State Management Logic
State is managed using React Context API (`TransactionContext.jsx` and `ThemeContext.jsx`). This avoids prop drilling and keeps the state globally accessible to all components.
- **Transactions:** The `TransactionProvider` encapsulates the state of all incomes and expenses. It exports functions for adding, editing, and deleting. Derived data (like `totalIncome`, `totalExpense`, and `currentBalance`) are calculated using `useMemo` to optimize performance and prevent unnecessary recalculations.
- **Theme:** Managed independently via `ThemeContext` which toggles a `dark` class on the root HTML element.

### 2. LocalStorage Integration
Data persistence is achieved via a custom `useLocalStorage` hook (`src/hooks/useLocalStorage.js`).
- The hook acts exactly like `useState`, but intercepts the setter function to simultaneously save the stringified JSON payload to `window.localStorage`.
- During initialization, the hook parses the localStorage item and hydrates the state, ensuring that refreshing the page or reopening the browser retains the user's data (both transactions and light/dark theme preference).

### 3. Responsive Design Strategy
The application follows a **Mobile-First Data Strategy** utilizing Tailwind CSS's utility breakpoints:
- **Mobile (≤ 640px):** Single column layouts. The Sidebar collapses into a hidden drawer accessible via a hamburger menu in the Header. Charts and forms stack vertically.
- **Tablet (641px - 1024px):** Grid layouts expand. The sidebar becomes statically visible (`md:block`), and the dashboard cards utilize CSS grids (`md:grid-cols-3`).
- **Desktop (> 1024px):** Forms and transaction lists sit side-by-side using expansive dual-column (`lg:col-span-1` vs `lg:col-span-2`) designs to maximize screen real estate.

### 4. How to Extend the Project
- **Add New Categories:** Simply open `src/lib/constants.js` and add new strings to the `INCOME_CATEGORIES` or `EXPENSE_CATEGORIES` arrays. The UI dropdowns and charts will automatically adopt the new arrays.
- **Add Authentication / Cloud DB:** Replace the `useLocalStorage` hook in `TransactionContext.jsx` with an asynchronous fetching hook (`useEffect` + `fetch`/`axios`), retaining the exact same Context Provider structure.
- **Additional Analytics:** Create new charts in `ChartsSection.jsx` using Recharts, consuming the existing `transactions` state from context.

## 🎨 UI/UX Features
- **Glassmorphism:** Elegant frosted glass components via backdrop-blur styling.
- **Smooth Animations:** Integrated CSS transitions and micro-interaction hook (`useCountUp.js`) for progressive metric tracking.
- **Dark Mode:** System-respecting dark and light modes.
- **Empty States:** Intuitive user feedback when no data is available.
