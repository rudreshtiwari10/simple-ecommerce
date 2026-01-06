# E-Commerce Platform - MERN Stack

## Table of Contents
1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Setup Instructions](#setup-instructions)
6. [How It Works](#how-it-works)
7. [API Endpoints](#api-endpoints)
8. [Database Schema](#database-schema)
9. [Frontend Components](#frontend-components)
10. [Environment Variables](#environment-variables)

---

## Overview

This is a simple e-commerce learning project built using the MERN stack (MongoDB, Express, React, Node.js). It demonstrates the fundamental concepts of building a full-stack web application with user authentication, product listing, and shopping cart functionality.

## Features

- User Registration and Login
- JWT-based Authentication
- Display 10 products on the home page
- Add products to cart
- Button state changes from "Add to Cart" to "Added" after adding
- View cart with total price
- Responsive navigation bar
- Clean and simple UI

## Tech Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **dotenv**: Environment variable management
- **cors**: Cross-origin resource sharing

### Frontend
- **React**: UI library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Context API**: State management

## Project Structure

```
ecommerce/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── models/
│   │   ├── user.js               # User schema
│   │   └── Product.js            # Product schema
│   ├── routes/
│   │   ├── authRoutes.js         # Authentication routes
│   │   └── productRoutes.js      # Product routes
│   ├── .env                      # Environment variables
│   ├── .env.example              # Environment variables template
│   ├── package.json              # Backend dependencies
│   ├── seed.js                   # Database seeding script
│   └── server.js                 # Entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js         # Navigation component
    │   ├── context/
    │   │   └── CartContext.js    # Cart state management
    │   ├── pages/
    │   │   ├── Home.js           # Home page with products
    │   │   ├── Cart.js           # Cart page
    │   │   ├── Login.js          # Login page
    │   │   └── Register.js       # Registration page
    │   ├── App.js                # Main app component
    │   ├── App.css               # Styling
    │   └── index.js              # Entry point
    └── package.json              # Frontend dependencies
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (if not already present) with the following variables:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key_here
   ```

4. Seed the database with 10 products:
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The app will run on `http://localhost:3000`

## How It Works

### 1. User Authentication Flow

#### Registration
1. User navigates to `/register`
2. Fills in name, email, and password
3. Frontend sends POST request to `/api/auth/register`
4. Backend hashes the password using bcryptjs
5. User data is saved to MongoDB
6. Success message shown, user redirected to login

#### Login
1. User navigates to `/login`
2. Enters email and password
3. Frontend sends POST request to `/api/auth/login`
4. Backend validates credentials
5. JWT token is generated and sent back
6. Token and user data stored in localStorage
7. User redirected to home page
8. Navbar shows user name and logout button

### 2. Product Display Flow

1. Home component loads and calls `useEffect`
2. Axios GET request to `/api/products`
3. Backend queries MongoDB for all products (limited to 10)
4. Products sent as JSON response
5. Frontend updates state with products
6. Products displayed in a grid layout
7. Each product shows:
   - Product name
   - Price in rupees
   - "Add to Cart" button

### 3. Cart Functionality Flow

#### Adding to Cart
1. User clicks "Add to Cart" button on a product
2. `addToCart` function from CartContext is called
3. Product is added to cart array in state
4. Button text changes to "Added"
5. Button becomes disabled to prevent duplicate additions
6. Cart count in navbar updates

#### Viewing Cart
1. User clicks "Cart" link in navbar
2. Navigates to `/cart`
3. Cart page displays all cart items
4. Shows product name and price for each item
5. Calculates and displays total price
6. If cart is empty, shows empty cart message

### 4. State Management

The application uses React Context API for cart state management:

- **CartContext**: Provides cart state and addToCart function
- **CartProvider**: Wraps the entire app in App.js
- Components access cart using `useContext(CartContext)`

### 5. Navigation Flow

The Navbar component:
- Shows "E-Commerce Store" brand
- Links to Home and Cart
- Displays cart item count
- Shows user name if logged in
- Logout button clears localStorage and redirects to login

## API Endpoints

### Authentication Routes

#### POST `/api/auth/register`
- **Description**: Register a new user
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "message": "User registered"
  }
  ```

#### POST `/api/auth/login`
- **Description**: Login user
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "token": "jwt_token_here",
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```

### Product Routes

#### GET `/api/products`
- **Description**: Get all products (limited to 10)
- **Response**:
  ```json
  [
    {
      "_id": "product_id",
      "name": "Wireless Headphones",
      "price": 2999,
      "image": "headphones.jpg"
    },
    ...
  ]
  ```

## Database Schema

### User Model
```javascript
{
  name: String,
  email: { type: String, unique: true },
  password: String  // Hashed using bcryptjs
}
```

### Product Model
```javascript
{
  name: String,
  price: Number,
  image: String
}
```

## Frontend Components

### Pages

1. **Home.js**
   - Fetches products from API
   - Displays products in grid
   - Handles "Add to Cart" functionality
   - Shows button state based on cart contents

2. **Cart.js**
   - Displays all cart items
   - Calculates total price
   - Shows empty cart message if no items

3. **Login.js**
   - Login form with email and password
   - Handles authentication
   - Stores token in localStorage
   - Shows error messages

4. **Register.js**
   - Registration form with name, email, password
   - Creates new user account
   - Shows success/error messages
   - Redirects to login after success

### Components

1. **Navbar.js**
   - Navigation links
   - Cart count display
   - User info and logout
   - Responsive design

2. **CartContext.js**
   - Manages cart state
   - Provides addToCart function
   - Accessible throughout the app

## Environment Variables

### Backend `.env`

```env
PORT=5000                                    # Server port
MONGO_URI=mongodb://localhost:27017/ecommerce  # MongoDB connection string
JWT_SECRET=your_jwt_secret_key_here          # Secret key for JWT signing
```

**Important**:
- Never commit the `.env` file to version control
- Keep your JWT_SECRET secure and random
- For production, use MongoDB Atlas or similar cloud database

## Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs before storing
2. **JWT Authentication**: Secure token-based authentication
3. **Environment Variables**: Sensitive data stored in .env file
4. **CORS**: Configured to handle cross-origin requests

## Learning Outcomes

By studying this project, you'll understand:

1. **MERN Stack Integration**: How MongoDB, Express, React, and Node.js work together
2. **RESTful API Design**: Creating and consuming REST APIs
3. **Authentication**: Implementing user registration and login with JWT
4. **State Management**: Using React Context API for global state
5. **Routing**: Client-side routing with React Router
6. **Database Operations**: CRUD operations with MongoDB and Mongoose
7. **Environment Configuration**: Managing sensitive data with environment variables
8. **Full-Stack Flow**: Data flow from database to UI and back

## Future Enhancements

Possible improvements for learning:
- Add product quantity management in cart
- Remove items from cart functionality
- User profile page
- Product search and filtering
- Order placement and history
- Admin panel for managing products
- Product images upload
- Payment integration
- Email verification
- Password reset functionality

---

## Running the Complete Application

1. **Start MongoDB** (if using local installation):
   ```bash
   mongod
   ```

2. **Start Backend** (in backend directory):
   ```bash
   npm run seed   # First time only, to add products
   npm start
   ```

3. **Start Frontend** (in frontend directory):
   ```bash
   npm start
   ```

4. **Access the application**:
   - Open browser to `http://localhost:3000`
   - Register a new account
   - Browse products
   - Add items to cart
   - View cart and total

---

**Note**: This is a learning project and is intentionally kept simple. For production use, additional security measures, error handling, validation, and features would be necessary.
