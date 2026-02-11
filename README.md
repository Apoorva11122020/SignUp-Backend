# Backend - Full Stack Authentication API

A production-ready RESTful API built with Express.js, TypeScript, and Supabase for user authentication and profile management.

## 🚀 Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** Supabase (PostgreSQL)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator
- **CORS:** Enabled for frontend integration

## 📁 Project Structure

```
backend/
├── /src
│   ├── /api                    # Interface Adapter Layer
│   │   ├── /controllers       # Request/Response handlers
│   │   │   ├── auth.controller.ts
│   │   │   └── user.controller.ts
│   │   ├── /middlewares       # Auth guards & error handling
│   │   │   ├── auth.middleware.ts
│   │   │   └── errorHandler.ts
│   │   └── /routes            # Endpoint definitions
│   │       ├── auth.routes.ts
│   │       └── user.routes.ts
│   │
│   ├── /services              # Application Layer (Business Logic)
│   │   ├── auth.service.ts   # Authentication logic
│   │   └── user.service.ts   # User management logic
│   │
│   ├── /models                # Domain Layer (Entities)
│   │   └── User.ts           # User model & DTOs
│   │
│   ├── /config                # Infrastructure Layer
│   │   └── db.ts             # Supabase connection
│   │
│   ├── app.ts                 # Express app setup
│   └── server.ts              # Server entry point
├── .env                       # Environment variables
├── .env.example              # Environment template
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Supabase account and project
- Git

### Installation Steps

1. **Clone or navigate to the backend directory:**

```bash
cd backend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Configure environment variables:**

Create a `.env` file in the root of the backend directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=5000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_anon_key

# JWT Configuration
JWT_SECRET=your_very_secure_secret_key_change_this
JWT_EXPIRES_IN=7d

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

4. **Setup Supabase Database:**

Follow the instructions in [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) to create the required database tables.

5. **Start the development server:**

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### Production Build

```bash
# Build TypeScript to JavaScript
npm run build

# Start production server
npm start
```

## 📡 API Endpoints

### Authentication Endpoints

#### POST `/api/auth/signup`
Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### POST `/api/auth/login`
Login with existing credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### POST `/api/auth/forgot-password`
Request a password reset link for a user.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response (always generic to avoid account enumeration):**
```json
{
  "success": true,
  "message": "If an account exists for that email, you will receive a password reset link shortly."
}
```

#### POST `/api/auth/reset-password`
Reset a user's password using a token from the reset link.

**Request Body:**
```json
{
  "token": "reset-token-from-email",
  "password": "NewSecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password has been reset successfully. You can now sign in."
}
```

### User Endpoints (Protected)

All user endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

#### GET `/api/user/profile`
Get current user's profile.

**Response:**
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

#### PUT `/api/user/profile`
Update current user's profile.

**Request Body:**
```json
{
  "name": "John Smith"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "uuid",
    "name": "John Smith",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Health Check

#### GET `/`
Check API status.

**Response:**
```json
{
  "success": true,
  "message": "API is running",
  "version": "1.0.0"
}
```

## 🔒 Security Features

- **Password Hashing:** Passwords are hashed using bcrypt with salt rounds of 12
- **JWT Authentication:** Secure token-based authentication
- **Input Validation:** Request validation using express-validator
- **CORS Protection:** Configured to allow only specified frontend origins
- **Error Handling:** Centralized error handling middleware
- **Environment Variables:** Sensitive data stored in environment variables

## 🧪 Testing the API

You can test the API using tools like:
- **Postman**
- **Insomnia**
- **cURL**
- **Thunder Client** (VS Code extension)

Example cURL request:

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'

# Get Profile (replace TOKEN with actual JWT)
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer TOKEN"
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use:**
   - Change the PORT in `.env` file
   - Or kill the process using port 5000

2. **Database connection errors:**
   - Verify SUPABASE_URL and SUPABASE_KEY in `.env`
   - Check if Supabase project is active
   - Ensure database table is created

3. **JWT errors:**
   - Make sure JWT_SECRET is set in `.env`
   - Verify token is being sent in Authorization header
   - Check if token has expired

4. **Password reset not working:**
   - Make sure the following columns exist on the `users` table in Supabase:
     - `reset_token` (TEXT, nullable)
     - `reset_token_expires` (TIMESTAMPTZ, nullable)
   - Example SQL:

```sql
ALTER TABLE users
ADD COLUMN IF NOT EXISTS reset_token TEXT,
ADD COLUMN IF NOT EXISTS reset_token_expires TIMESTAMPTZ;
```

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Supabase Documentation](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [JWT Introduction](https://jwt.io/introduction)

## 📝 License

This project is created for educational purposes.

## 👤 Author

Built as part of a full-stack web application assignment.
