# FinEdge - Personal Finance & Expense Tracker API

A Node.js REST API for managing personal finances, tracking expenses, and getting AI-powered saving tips.

## Features

- **User Management** - Register and authenticate users
- **Transaction Tracking** - Track income and expenses with categories
- **Budget Planning** - Set monthly goals and savings targets
- **Analytics** - Get financial summaries and monthly trends
- **AI Features** - Auto-categorization and smart saving tips
- **Caching** - In-memory cache with TTL for performance

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run production server
npm start
```

## API Endpoints

### Health Check
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/health` | Verify server is running |

### Users
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/users` | Register new user |
| POST | `/users/login` | Login user |
| GET | `/users` | Get all users (auth required) |
| GET | `/users/:id` | Get user by ID (auth required) |
| PATCH | `/users/:id` | Update user (auth required) |
| DELETE | `/users/:id` | Delete user (auth required) |

### Transactions
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/transactions` | Add income/expense |
| GET | `/transactions` | Fetch all transactions |
| GET | `/transactions/:id` | View single transaction |
| PATCH | `/transactions/:id` | Update transaction |
| DELETE | `/transactions/:id` | Delete transaction |

**Query Filters:** `?userId=&type=&category=&startDate=&endDate=`

### Budgets
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/budgets` | Create monthly budget |
| GET | `/budgets` | Get all budgets |
| GET | `/budgets/:id` | Get budget by ID |
| PATCH | `/budgets/:id` | Update budget |
| DELETE | `/budgets/:id` | Delete budget |

### Summary & Analytics
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/summary` | Get income-expense summary |
| GET | `/summary/monthly` | Get monthly trends |
| GET | `/summary/tips` | Get AI saving tips |

## Sample Requests

### Register User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "email": "john@example.com", "password": "password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/users/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "password123"}'
```

### Add Transaction
```bash
curl -X POST http://localhost:3000/transactions \
  -H "Content-Type: application/json" \
  -d '{"type": "expense", "amount": 500, "description": "Lunch at restaurant", "userId": "123"}'
```

### Get Summary
```bash
curl http://localhost:3000/summary?userId=123
```

## Project Structure

```
src/
├── app.js                 # Express app entry point
├── controllers/           # Route handlers
├── data/                  # JSON data files
├── middleware/            # Custom middleware
│   ├── auth.js           # JWT authentication
│   ├── errorHandler.js   # Global error handling
│   ├── logger.js         # Request logging
│   ├── rateLimiter.js    # Rate limiting
│   └── validator.js      # Input validation
├── models/               # Data models (file persistence)
├── routes/               # API routes
├── services/             # Business logic
└── utils/                # Utilities
    ├── aiHelper.js       # Auto-categorization & tips
    ├── analytics.js      # Financial calculations
    ├── cache.js          # In-memory cache with TTL
    └── errors.js         # Custom error classes
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 3000 | Server port |
| NODE_ENV | development | Environment mode |
| CORS_ORIGIN | * | Allowed CORS origin |

## License

ISC
