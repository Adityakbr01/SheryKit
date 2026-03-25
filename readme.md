
# 🗃️ SheryKit ⚡

A modern, scalable asset management platform inspired by ImageKit. Designed for seamless digital asset organization, optimization, and distribution.

SheryKit ⚡ is built as a robust monorepo, featuring a fast **Next.js frontend** and a secure, enterprise-grade **Node.js/Express backend** equipped with Role-Based Access Control (RBAC).

---

## ✨ Features

- 📤 **Asset Upload & Management** - Easily upload and organize your digital assets.
- ⚡ **Real-time Preview & Optimization** - Instant preview, automatic compression, and format conversion.
- 🔒 **Enterprise Access Control** - Secure permission management using robust RBAC architectures.
- 🛠️ **RESTful API** - Comprehensive API integration for programmatic access.
- 🔍 **Search & Filter** - Powerful search capabilities to find assets quickly.
- 📊 **Analytics Dashboard** - Monitor asset usage and performance metrics.

## 🏗️ Tech Stack

- **Frontend (`/web`):** Next.js (App Router), React, Tailwind CSS, TypeScript
- **Backend (`/server`):** Node.js, Express.js, TypeScript, Passport.js for Authentication

## 📂 Project Structure

This repository is structured as a monorepo:

```text
SheryKit ⚡/
├── web/         # Next.js frontend application
├── server/      # Node.js Express backend with RBAC & Auth
├── arctecture.md # Architectural documentation
└── readme.md    # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm, yarn, or pnpm

### 1. Backend Setup

Navigate to the server directory and start the backend service:

```bash
cd server
npm install

# Set up environment variables
cp .env.example .env 

# Start the development server
npm run dev
```

> **Note:** Ensure your database credentials and API keys in `server/.env` are properly configured.

### 2. Frontend Setup

In a new terminal window, initialize the web application:

```bash
cd web
npm install

# Start the Next.js development server
npm run dev
```

The web app should now be running on [http://localhost:3000](http://localhost:3000).

---

## 📝 Configuration

Set up your specific environment variables in the `.env` files located in their respective `server/` and `web/` directories. Example configuration entries:

```env
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
```

## 🤝 Contributing

Contributions are highly appreciated! Please fork the repository and submit a pull request. Include detailed commit messages and ensure code styling remains consistent.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 💬 Support

For issues, questions, or feature requests, please open an issue and include relevant context.
