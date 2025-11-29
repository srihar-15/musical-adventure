# 🚀 Nexus HR - AI-Powered Workforce Management System

![Stack](https://img.shields.io/badge/Stack-MERN-blue)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success)

> An enterprise-grade Employee Management System featuring Role-Based Access Control (RBAC), Multi-Level Approval Workflows, and Generative AI Analytics.

---

## 🏗 Architecture Overview

This project follows a standard **MERN Stack** (MongoDB, Express, React, Node.js) architecture with a clear separation of concerns.

```
/
├── client/             # Frontend Application (React 19 + TypeScript + Vite)
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Route views
│   │   ├── store/      # Global State (Zustand)
│   │   └── services/   # API & AI integrations
│   └── vite.config.ts  # Vite Configuration
├── server/             # Backend Application (Node.js + Express)
│   ├── models.js       # Mongoose Schemas
│   └── index.js        # API Routes & Controllers
└── docs/               # Architecture & API Documentation
```

## 🔥 Key Features

### 1. 🛡️ Role-Based Access Control (RBAC)
- **Admin:** Full system access, audit logs, budget management.
- **HR Manager:** Leave approvals, attendance monitoring, performance reviews.
- **Employee:** Self-service portal (Profile, Leave Requests, Pay Slips).

### 2. 🧠 AI-Driven Analytics
- Integrated **Google Gemini 2.5 Flash** model.
- Analyzes raw workforce data to detect **Burnout Risks** and **Salary Disparities**.

### 3. ⚡ Core Modules
- **Leave Management:** Multi-tier approval workflow.
- **Time & Attendance:** Digital punch-clock.
- **Audit Logging:** Immutable record of all system actions.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Instance (Local or Atlas)
- Google Gemini API Key

### Installation

1.  **Install Dependencies**
    ```bash
    # Install server dependencies
    cd server
    npm install

    # Install client dependencies
    cd ../client
    npm install
    ```

2.  **Environment Setup**
    -   **Server**: Create `server/.env` with `MONGO_URI` and `API_KEY`.
    -   **Client**: Create `client/.env` with `VITE_API_KEY`.

3.  **Run Application**
    -   **Backend**: `cd server && npm start` (Runs on port 5000)
    -   **Frontend**: `cd client && npm run dev` (Runs on port 3001)

---

## 📄 Documentation

- [Architecture & Data Flow](./docs/ARCHITECTURE.md)
- [Database Schema (ERD)](./docs/DATABASE_SCHEMA.md)
- [API Reference](./docs/API_REFERENCE.md)

---

© 2024 Nexus HR Systems.