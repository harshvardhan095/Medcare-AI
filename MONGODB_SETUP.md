# Healthcare AI - MongoDB Backend Setup Guide

## Overview
This application now uses MongoDB for the backend with JWT-based authentication.

## MongoDB Setup

### 1. Get MongoDB Connection String
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with credentials
4. Get your connection string

### 2. Configure Environment Variables
Update `.env.local` with your MongoDB connection details:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
NEXTAUTH_SECRET=your-random-secret-key
NEXTAUTH_URL=http://localhost:3000
JWT_SECRET=your-jwt-secret-key
```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  name: String,
  password: String (hashed with bcryptjs),
  createdAt: Date,
  updatedAt: Date,
  lastLogin: Date (optional)
}
```

## Authentication API Endpoints

### Register
**POST** `/api/auth/register`

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "user_id",
    "email": "john@example.com",
    "name": "John Doe"
  },
  "token": "jwt_token"
}
```

### Login
**POST** `/api/auth/login`

Request body:
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

Response (200):
```json
{
  "message": "Login successful",
  "user": {
    "id": "user_id",
    "email": "john@example.com",
    "name": "John Doe"
  },
  "token": "jwt_token"
}
```

### Logout
**POST** `/api/auth/logout`

Response (200):
```json
{
  "message": "Logged out successfully"
}
```

## Frontend Pages

### Login Page
- Path: `/auth/login`
- Description: User login form
- Features: Email/password input, error handling, redirect to sign-up

### Sign Up Page
- Path: `/auth/sign-up`
- Description: User registration form
- Features: Name, email, password confirmation, validation, redirect to dashboard

### Sign Up Success Page
- Path: `/auth/sign-up-success`
- Description: Confirmation page after successful registration

## Using Authentication

### Frontend: useAuth Hook
```typescript
import { useAuth } from '@/hooks/use-auth'

export function MyComponent() {
  const { user, loading, logout } = useAuth()

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <p>Welcome, {user?.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### Protected Routes
Routes under `/dashboard` are automatically protected and require authentication. Users without a valid token will be redirected to login.

## Installation

1. Install dependencies:
```bash
pnpm install
```

2. Update `.env.local` with MongoDB URI and secrets

3. Run development server:
```bash
pnpm dev
```

4. Visit `http://localhost:3000`

## Security Notes
- Passwords are hashed using bcryptjs with salt rounds = 10
- JWT tokens expire after 7 days
- Change `NEXTAUTH_SECRET` and `JWT_SECRET` in production
- Use HTTPS in production
- Store tokens securely in the client

## Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB URI is correct
- Check network access in MongoDB Atlas (add your IP)
- Ensure database user credentials are correct

### Authentication Errors
- Clear browser localStorage and try again
- Check browser console for error messages
- Verify API endpoints in network tab

## Next Steps
1. Add user profile page
2. Implement password reset functionality
3. Add email verification
4. Implement OAuth providers (Google, GitHub)
