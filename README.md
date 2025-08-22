# Expense Tracker Backend

Node.js + Express + MongoDB backend with clean architecture (controllers/services), Swagger docs, JWT auth, and Excel export.

## Quick Start

1) Install deps
```bash
npm install
```

3) Run in dev
```bash
npm run dev
```

4) Swagger (after server starts): `http://localhost:5000/api-docs`

## Features
- Auth: Signup, Login, Me
- Expenses: CRUD, filters by month/category/paymentMethod
- Reports: Monthly summary (total, byCategory, byPaymentMethod)
- Export: Monthly Excel download

## Folder Structure
```
src/
  config/
  controllers/
  services/
  models/
  routes/
  middleware/
  utils/
  app.js
  server.js
swagger.json
```

