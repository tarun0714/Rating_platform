# Quick Start Guide

## Prerequisites Check

Before running, ensure you have:
1. ✅ Node.js installed (v18+)
2. ✅ PostgreSQL installed and running
3. ✅ Database credentials ready

## Step 1: Set Up PostgreSQL Database

### Option A: Using pgAdmin or PostgreSQL GUI
1. Open pgAdmin or your PostgreSQL client
2. Create a new database named `store_rating`
3. Note your username and password

### Option B: Using Command Line
```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE store_rating;

# Exit
\q
```

## Step 2: Configure Backend Environment

Open `backend\.env` and update with your PostgreSQL credentials:

```env
# Example for local PostgreSQL
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/store_rating?schema=public"

# Replace:
# - postgres: with your PostgreSQL username
# - YOUR_PASSWORD: with your PostgreSQL password
# - localhost:5432: if your PostgreSQL runs on different host/port
```

## Step 3: Run Database Migrations

```bash
cd backend
npx prisma migrate dev --name init
```

This will create all necessary tables.

## Step 4: Start the Backend

```bash
# In backend directory
npm run start:dev
```

Backend will run at: http://localhost:3000
API docs at: http://localhost:3000/api

## Step 5: Start the Frontend

```bash
# In a NEW terminal, from frontend directory
cd frontend
npm run dev
```

Frontend will run at: http://localhost:5173

## Step 6: Test the Application

1. Open http://localhost:5173 in your browser
2. Click "Register here"
3. Create an account (remember: name must be 20-60 characters)
4. Start rating stores!

## Troubleshooting

### "Can't reach database server"
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env`
- Verify database credentials

### TypeScript Errors in IDE
- The JWT module has a type definition issue that doesn't affect runtime
- The application will work correctly despite the IDE warning

### Port Already in Use
- Backend: Change PORT in `backend\.env`
- Frontend: Vite will auto-select next available port

## Creating an Admin User

To create an admin account, use this API call after backend is running:

```bash
curl -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Admin User Administrator\",\"email\":\"admin@example.com\",\"password\":\"Admin123!\",\"role\":\"ADMIN\"}"
```

Then login with:
- Email: admin@example.com
- Password: Admin123!
