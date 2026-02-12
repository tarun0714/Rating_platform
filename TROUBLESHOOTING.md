# Quick Diagnostic Guide

## Check if Services are Running

### 1. Check Backend (Port 3000)
Open your browser and go to:
- http://localhost:3000/api

You should see the Swagger API documentation page.

### 2. Check Frontend (Port 5173)
Open your browser and go to:
- http://localhost:5173

You should see the login page with a gradient background.

## Common Issues & Solutions

### Issue 1: "Cannot connect to backend"
**Symptoms**: Frontend loads but API calls fail

**Solution**:
1. Check if backend is running in terminal
2. Look for "Application is running on: http://localhost:3000" message
3. If not running, restart with: `npm run start:dev`

### Issue 2: "Page not loading" (Frontend)
**Symptoms**: http://localhost:5173 doesn't load

**Solution**:
1. Check if Vite dev server is running
2. Look for "Local: http://localhost:5173/" message in terminal
3. If not running, restart with: `npm run dev`

### Issue 3: "Database connection error"
**Symptoms**: Backend starts but crashes when accessing API

**Solution**:
1. Verify PostgreSQL is running
2. Check `.env` file has correct DATABASE_URL
3. Run: `npx prisma db push` to create tables

### Issue 4: "Registration fails"
**Symptoms**: Can't create account

**Common causes**:
- Name too short (must be 20-60 characters)
- Password too weak (needs uppercase + special character)
- Email already exists

**Solution**: Use a longer name like "John Doe Smith Johnson Anderson"

## What to Tell Me

Please let me know:
1. **Which page are you trying to access?**
   - Frontend (http://localhost:5173)?
   - Backend API (http://localhost:3000/api)?

2. **What error message do you see?**
   - In the browser?
   - In the terminal?

3. **What were you trying to do?**
   - Register?
   - Login?
   - Rate a store?

This will help me fix the specific issue you're experiencing!
