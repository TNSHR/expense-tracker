# ExpenseWise — Full Stack Expense Tracker

A complete MERN stack expense tracker built with TypeScript. Covers all features from the assignment brief plus bonus items (auth, charts, dark mode).

## Tech Stack

| Layer     | Tech                                    |
|-----------|-----------------------------------------|
| Frontend  | React 18, TypeScript, React Router v6   |
| Backend   | Node.js, Express, TypeScript            |
| Database  | MongoDB with Mongoose ODM               |
| Auth      | JWT (JSON Web Tokens) + bcryptjs        |
| Charts    | Recharts                                |
| Styling   | Pure CSS (one file per component)       |

## Features Implemented

**Core Assignment**
- ✅ Add, Edit, Delete expenses
- ✅ View expense history (paginated)
- ✅ Search expenses by title (debounced)
- ✅ Filter by category, start date, end date
- ✅ Dashboard: total expenses, monthly, recent transactions

**Bonus**
- ✅ User authentication (register + login with JWT)
- ✅ Expense charts (bar chart + pie chart via Recharts)
- ✅ Dark mode (persisted in localStorage)

## Project Structure

```
expense-tracker/
├── client/                    # React frontend
│   ├── public/index.html
│   └── src/
│       ├── components/
│       │   ├── Auth/          # AuthPage.tsx + Auth.css
│       │   ├── Charts/        # Charts.tsx + Charts.css
│       │   ├── Dashboard/     # Dashboard.tsx + Dashboard.css + RecentTransactions.tsx
│       │   ├── ExpenseForm/   # ExpenseForm.tsx + ExpenseForm.css
│       │   ├── ExpenseItem/   # ExpenseItem.tsx + ExpenseItem.css
│       │   ├── ExpenseList/   # ExpenseList.tsx + ExpenseList.css
│       │   ├── FilterBar/     # FilterBar.tsx + FilterBar.css
│       │   ├── Modal/         # Modal.tsx + Modal.css
│       │   ├── Navbar/        # Sidebar.tsx + Sidebar.css
│       │   └── SearchBar/     # SearchBar.tsx + SearchBar.css
│       ├── context/
│       │   ├── AuthContext.tsx
│       │   └── ThemeContext.tsx
│       ├── hooks/
│       │   └── useExpenses.ts
│       ├── pages/
│       │   └── AppLayout.tsx
│       ├── styles/
│       │   └── global.css
│       ├── types/index.ts
│       ├── utils/
│       │   ├── api.ts
│       │   └── formatters.ts
│       ├── App.tsx
│       └── index.tsx
│
└── server/                    # Express backend
    └── src/
        ├── config/db.ts
        ├── controllers/
        │   ├── auth.controller.ts
        │   └── expense.controller.ts
        ├── middleware/
        │   └── auth.middleware.ts
        ├── models/
        │   ├── User.ts
        │   └── Expense.ts
        ├── routes/
        │   ├── auth.routes.ts
        │   └── expense.routes.ts
        └── index.ts
```

## REST API Endpoints

### Auth
| Method | Route               | Description         | Auth? |
|--------|---------------------|---------------------|-------|
| POST   | /api/auth/register  | Create account      | No    |
| POST   | /api/auth/login     | Login               | No    |
| GET    | /api/auth/me        | Get current user    | Yes   |

### Expenses
| Method | Route                    | Description                   | Auth? |
|--------|--------------------------|-------------------------------|-------|
| GET    | /api/expenses            | Get expenses (search/filter)  | Yes   |
| GET    | /api/expenses/summary    | Dashboard summary data        | Yes   |
| POST   | /api/expenses            | Add new expense               | Yes   |
| PUT    | /api/expenses/:id        | Update expense                | Yes   |
| DELETE | /api/expenses/:id        | Delete expense                | Yes   |

### Query params for GET /api/expenses
- `search` — search by title
- `category` — filter by category
- `startDate`, `endDate` — date range filter
- `page`, `limit` — pagination

## Setup & Running

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)

### Step 1: Clone or unzip the project

### Step 2: Set up environment variables
```bash
cp server/.env.example server/.env
```
Edit `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=pick_any_long_random_string
JWT_EXPIRES_IN=7d
```

### Step 3: Install dependencies
```bash
# From root
npm run install-all
```
Or manually:
```bash
cd server && npm install
cd ../client && npm install
```

### Step 4: Run in development
```bash
# Both together (from root, needs concurrently)
npm install
npm run dev

# OR separately
cd server && npm run dev      # runs on http://localhost:5000
cd client && npm start        # runs on http://localhost:3000
```

### Step 5: Open
Visit `http://localhost:3000` — register an account and start tracking.

## Design Decisions Worth Knowing for Interview

1. **Separate CSS per component** — each component owns its styles, no global class conflicts
2. **Custom hooks** — `useExpenses` abstracts all API logic; components stay clean
3. **Context API** — AuthContext + ThemeContext instead of Redux for this scale
4. **JWT in localStorage** — auto-attached via axios interceptor; 401 logs out automatically
5. **Debounced search** — 400ms delay on search input to avoid firing API on every keystroke
6. **Mongoose indexes** — `{ user, date }` and `{ user, category }` for fast queries
7. **Pagination on backend** — not loading all expenses at once
8. **Form validation** — client-side first, server is still the source of truth
9. **TypeScript throughout** — shared types in `client/src/types/index.ts`
10. **Dark mode via CSS variables** — `data-theme` attribute on `<html>`, no JS class toggling needed

## Categories

Food, Transport, Shopping, Entertainment, Health, Education, Bills, Other
