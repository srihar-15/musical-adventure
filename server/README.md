# Nexus HR - Backend Server

This is the Node.js/Express backend for the Nexus HR application. It is built with TypeScript and follows a modular architecture.

## 📂 Structure

```
server/
  src/
    config/       # Database configuration
    controllers/  # Request handlers
    middleware/   # Custom middleware (Auth, Error, etc.)
    models/       # Mongoose schemas
    routes/       # API route definitions
    utils/        # Helper functions
    app.ts        # Express app setup
    index.ts      # Entry point
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+)
- **MongoDB**: You MUST have a MongoDB instance running.
  - Local: `mongodb://localhost:27017/nexus_hr`
  - Atlas: Update `MONGODB_URI` in `.env`

### Installation

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Start the server:
    ```bash
    # Development (with hot-reload)
    npm run dev

    # Production
    npm start
    ```

## 🔑 Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nexus_hr
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

## 📡 API Endpoints

- **Auth**: `/api/auth`
- **Employees**: `/api/employees`
- **Leaves**: `/api/leaves`
- **Attendance**: `/api/attendance`
- **Performance**: `/api/reviews`
- **Audit Logs**: `/api/logs`
- **Budgets**: `/api/budgets`
- **Notifications**: `/api/notifications`
- **Init**: `/api/init` (Aggregated data for frontend initialization)
