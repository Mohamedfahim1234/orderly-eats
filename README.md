# Forkful - Food Preorder Platform

Forkful is a modern, full-stack food preorder application designed to streamline the ordering process for both customers and restaurant administrators. Built with a React frontend and a Node.js backend using Clean Architecture principles, Forkful provides a seamless, real-time experience for managing menus, placing orders, and tracking statuses.

## 🚀 Features

### Customer Experience
- **Interactive Menu:** Browse a dynamic menu with rich images, categories, and vegetarian indicators.
- **Cart & Checkout:** Add items to the cart, apply promotional coupons, and proceed to checkout with selected pickup slots.
- **Order Tracking:** Real-time order tracking from placement to preparation, readiness, and pickup.
- **Authentication:** Secure user registration, login, and JWT-based session persistence.

### Admin Dashboard
- **Menu Management:** Create, read, update, and delete (CRUD) menu items. Toggle item availability.
- **Order Processing:** Monitor incoming orders in real-time, update their statuses, and view detailed receipts.
- **Business Analytics:** View visual charts displaying revenue, order trends, and best-selling items.
- **Role-Based Access Control:** Secure admin routes restricted to users with administrative privileges.

## 💻 Technology Stack

### Frontend (orderly-eats)
- **Framework:** React + TypeScript + Vite
- **Routing:** TanStack Router for type-safe file-based routing
- **UI Components:** Tailwind CSS + shadcn/ui + Lucide Icons + Recharts
- **State Management:** Zustand (Cart Store), React Context (Auth)
- **Data Fetching:** Axios (with interceptors for JWT)

### Backend (backend)
- **Runtime:** Node.js + Express
- **Language:** TypeScript
- **Architecture:** Clean Architecture (Domain-Driven Design)
- **Database:** PostgreSQL + TypeORM
- **Authentication:** JSON Web Tokens (JWT) & bcrypt

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL running locally or via Docker

### 1. Database Setup
1. Create a PostgreSQL database (e.g., `forkful`).
2. Update the `.env` file in the `backend` directory with your database credentials.

### 2. Backend Setup
```bash
cd backend
npm install
npm run build
npm run start
```
*Note: The backend may include seed scripts (`npm run seed`) to populate initial menu items.*

### 3. Frontend Setup
```bash
cd orderly-eats
npm install
npm run dev
```
*The frontend will run on `http://localhost:5173`.*

## 📂 Project Structure

### Frontend Structure
- `/src/routes/`: File-based routing setup (admin pages, checkout, cart, auth, menu).
- `/src/components/`: Reusable UI components (Navbar, CheckoutStepper, FoodCard, etc.).
- `/src/lib/`: Core utilities including API clients (`api.ts`), state management (`cart-store.ts`), and auth context.

### Backend Structure
- `/src/domain/`: Core business entities and repository interfaces.
- `/src/use-cases/`: Application-specific business rules.
- `/src/interfaces/`: Controllers and HTTP route definitions.
- `/src/infrastructure/`: TypeORM database implementation, Express server setup, and seeding logic.

## 🤝 Integration Journey
The project originally started with static mock data on the frontend. The complete frontend-backend integration replaced these hardcoded arrays with a robust API service layer (`src/lib/api.ts`). Components such as `RecentOrdersTable`, `MenuManager`, `CheckoutPage`, and `OrdersPage` now fetch data dynamically from the backend, ensuring a unified and production-ready architecture.

## 📄 License
This project is for demonstration and learning purposes. Feel free to adapt it to your own needs!
