# E-Commerce Platform - MERN Stack Learning Project

A simple e-commerce application built with MongoDB, Express, React, and Node.js for learning purposes.

## Features

- User Registration & Login with JWT Authentication
- Product Listing (10 items)
- Shopping Cart Functionality
- Add to Cart with button state change
- Responsive UI with Navigation

## Quick Start

### 1. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file with:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key
```

Seed the database and start server:
```bash
npm run seed
npm start
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`

## Default Login Credentials

After registration, you can create your own account or use the register page to create new users.

## Project Structure

```
ecommerce/
├── backend/          # Node.js + Express API
│   ├── config/       # Database configuration
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   └── server.js     # Entry point
│
└── frontend/         # React application
    └── src/
        ├── components/   # Reusable components
        ├── context/      # Context API for state
        └── pages/        # Page components
```

## Tech Stack

**Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

**Frontend**: React, React Router, Axios, Context API

## Documentation

For detailed documentation about how everything works, see [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)

## Learning Topics Covered

- MERN stack integration
- RESTful API design
- JWT authentication
- React Context API
- React Router
- MongoDB with Mongoose
- Environment variables
- Password hashing
- State management

---

**Note**: This is a learning project. For production use, additional security and features would be required.
