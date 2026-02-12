# StoreRate Platform

A full-stack application for rating stores, built with a modern tech stack.

## Project Structure

The project is divided into two main parts:

- **`frontend/`**: React application built with Vite and Tailwind CSS.
- **`backend/`**: NestJS application using Prisma ORM.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- PostgreSQL (or your preferred database)

### 1. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up your environment variables:
    - Create a `.env` file in the `backend` directory.
    - Configure your `DATABASE_URL` (PostgreSQL connection string) and `JWT_SECRET`.
4.  Run Database Migrations:
    ```bash
    npx prisma migrate dev
    ```
5.  Seed the Database (Optional but recommended):
    ```bash
    node prisma/seed-stores.js
    ```
6.  Start the Backend Server:
    ```bash
    npm run start:dev
    ```
    The backend will run on `http://localhost:3000`.

### 2. Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the Development Server:
    ```bash
    npm run dev
    ```
    The frontend will run on `http://localhost:5173`.

## Features

- **User Authentication**: Login and Register (with JWT).
- **Store Listing**: Browse a list of available stores.
- **Rating System**: Users can rate stores using a 5-star system.
- **Responsive UI**: Modern, glassmorphism-inspired design using Tailwind CSS.
- **Split-Screen Dashboard**: Efficient browsing and rating experience.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, React Query.
- **Backend**: NestJS, TypeScript, Prisma, Passport (JWT).
- **Database**: PostgreSQL (via Prisma).

## Admin Access (Planned)

- Admin features are currently under development.
