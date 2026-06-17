# CLAUDE.md — Expense Tracker (React Native + Express + MongoDB)

## Project Overview
A mobile expense/income tracker with a strong emphasis on visual polish.
Users log transactions (income or expense), tag them by category, and see
a monthly summary with charts. The goal is for this app to look premium
and "wow" in a 30-second demo, not just function correctly.

## Tech Stack
- Frontend: React Native (Expo), React Navigation
- Charts: react-native-chart-kit (or Victory Native if chart-kit feels limited)
- Backend: Node.js + Express
- Database: MongoDB Atlas (Mongoose for schema/models)
- Auth: JWT-based, simple email + password (bcrypt for hashing)
- State: React Context or Zustand (keep it simple, no Redux needed)

## Visual & Design Direction (IMPORTANT)
This app should feel modern, colorful, and "alive" — not a boring form-based CRUD app.
- Dark theme by default, with vibrant accent colors (e.g. neon green for income,
  coral/red for expenses, electric purple/blue for highlights)
- Use gradients on key cards (balance card, summary card) instead of flat colors
- Big, bold typography for the main balance number on the home screen
- Smooth animations on screen transitions and when adding a transaction
  (use react-native-reanimated or Moti if available)
- Category icons (use a library like @expo/vector-icons) next to every
  transaction in lists — no plain text-only rows
- Pie chart for category breakdown, bar chart for income vs expense trend
  over the month — both should animate in on load
- Floating action button (FAB) for "Add Transaction" instead of a plain button
- Pull-to-refresh and skeleton loaders instead of plain "Loading..." text
- Empty states should have a friendly illustration/icon + short message,
  not just blank screens

## Data Model

### User
- _id
- name
- email (unique)
- passwordHash
- createdAt

### Transaction
- _id
- userId (ref User)
- type: "income" | "expense"
- amount: Number
- category: String (e.g. "Food", "Transport", "Salary", "Shopping", "Bills", "Other")
- note: String (optional)
- date: Date
- createdAt

## API Endpoints

### Auth
- POST /api/auth/register — { name, email, password }
- POST /api/auth/login — { email, password } → returns JWT

### Transactions (all require auth middleware)
- GET /api/transactions — list all transactions for logged-in user
  (support query params: month, year, type, category)
- POST /api/transactions — create a transaction
- PUT /api/transactions/:id — update a transaction
- DELETE /api/transactions/:id — delete a transaction
- GET /api/transactions/summary — returns totals grouped by category and
  by income/expense for a given month, used to feed the charts

## Screens

1. **Login / Register** — clean, centered form, app logo, gradient background
2. **Home / Dashboard** — big balance card at top (gradient), this month's
   income vs expense, recent transactions list, FAB to add new transaction
3. **Add/Edit Transaction** — modal or bottom sheet (not a full page nav if possible),
   amount input front and center, category picker as icon grid, type toggle
   (income/expense) as a segmented control
4. **Reports** — pie chart for category breakdown, bar chart for monthly trend,
   month selector at top to switch between months
5. **Profile/Settings** — user info, logout button, maybe a theme toggle

## Folder Structure (suggested)
/backend

/models       (User.js, Transaction.js)

/routes       (auth.js, transactions.js)

/middleware   (auth.js)

server.js

/mobile

/screens      (Login, Register, Home, AddTransaction, Reports, Profile)

/components   (BalanceCard, TransactionItem, CategoryIcon, ChartCard, FAB)

/context      (AuthContext)

/api          (axios instance, api calls)

App.js

## Build Order (for Claude Code to follow)
1. Backend: set up Express server, MongoDB connection, User + Transaction models
2. Backend: auth routes (register/login) + JWT middleware
3. Backend: transaction CRUD routes + summary endpoint
4. Mobile: Expo project setup, navigation structure, AuthContext
5. Mobile: Login/Register screens
6. Mobile: Home screen with balance card + recent transactions (static data first)
7. Mobile: Connect Home screen to real API data
8. Mobile: Add/Edit transaction screen (bottom sheet or modal)
9. Mobile: Reports screen with charts wired to summary endpoint
10. Polish pass: animations, empty states, loading skeletons, icons

## Coding Preferences
- Keep components small and reusable
- Use async/await, not .then() chains
- Comment complex logic briefly, skip obvious comments
- Don't touch backend auth logic once working unless explicitly asked
- Favor functional components with hooks throughout