# Handmade Art Gallery - E-commerce Platform

A full-stack E-commerce web application for showcasing and selling handmade art pieces. Sellers can manage their products and orders, while buyers can browse, add to cart, and place orders.

## 🚀 Quick Start

### Environment Setup

First, set up the environment variables for your development environment:

1. **Run the setup script:**
   ```bash
   node setup-env.js
   ```

2. **Or manually create environment files:**
   - Create `backend/.env` for local development
   - Create `frontend/.env` for local development
   - See `ENVIRONMENT_SETUP.md` for detailed instructions

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:3000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the frontend development server:**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

### Database Setup

For local development, ensure MongoDB Compass is running on `localhost:27017`.

For production, the application uses MongoDB Atlas.

## 🛍️ Features

### For Sellers
- **Seller Dashboard**: Manage products and view orders
- **Product Management**: Add, edit, delete products with multiple images
- **Order Management**: View and update order status
- **Inventory Tracking**: Track stock levels

### For Buyers
- **Product Browsing**: Browse products by category
- **Shopping Cart**: Add items, update quantities, remove items
- **Checkout Process**: Complete orders with shipping information
- **Order Tracking**: View order history and status

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all active products
- `GET /api/products/:id` - Get single product
- `GET /api/products/seller` - Get seller's products (protected)
- `POST /api/products` - Create product (seller only)
- `PUT /api/products/:id` - Update product (seller only)
- `DELETE /api/products/:id` - Delete product (seller only)

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart/add` - Add item to cart (protected)
- `PUT /api/cart/:itemId` - Update cart item (protected)
- `DELETE /api/cart/:itemId` - Remove item from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Orders
- `GET /api/orders` - Get buyer's orders (protected)
- `GET /api/orders/seller` - Get seller's orders (protected)
- `GET /api/orders/:id` - Get single order (protected)
- `POST /api/orders` - Create order (protected)
- `PUT /api/orders/:id` - Update order status (seller only)

## 📁 Project Structure

```
HandmadeArtGallery/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── cartController.js
│   │   │   └── orderController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Cart.js
│   │   │   └── Order.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── products.js
│   │   │   ├── cart.js
│   │   │   └── orders.js
│   │   ├── utils/
│   │   │   └── jwt.js
│   │   ├── app.js
│   │   └── server.js
│   ├── index.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── ProductForm.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── UserContext.jsx
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Checkout.jsx
    │   │   ├── ProductDetails.jsx
    │   │   ├── auth/
    │   │   │   ├── Signup.jsx
    │   │   │   └── Signin.jsx
    │   │   ├── seller/
    │   │   │   └── SellerDashboard.jsx
    │   │   └── user/
    │   │       └── UserDashboard.jsx
    │   ├── services/
    │   │   └── api.js
    │   └── styles/
    │       └── App.css
    └── package.json
```

## 🔐 Environment Variables

### Backend (.env)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `PORT`: Server port (default: 5003)
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `EMAIL_USER`: Email service username
- `EMAIL_PASS`: Email service password
- `FRONTEND_URL`: Frontend application URL

## 🚀 Deployment

### Production Environment Setup

Before deploying, ensure you have the correct environment variables set up:

1. **Backend Production (.env.production):**
   ```env
   NODE_ENV=production
   PORT=3000
   MONGODB_URI=mongodb+srv://rimon458jacky:Jakirul#312@handmadartgallery.tvkskny.mongodb.net/
   JWT_SECRET=your-production-jwt-secret-key
   FRONTEND_URL=https://handmadeartgallery.vercel.app
   ```

2. **Frontend Production (.env.production):**
   ```env
   VITE_API_URL=https://handmade-art-gallery.onrender.com/api
   ```

### Backend (Render)
1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard using the production values
3. Deploy using the `npm start` command
4. Your backend will be available at: `https://handmade-art-gallery.onrender.com`

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard using the production values
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy
6. Your frontend will be available at: `https://handmadeartgallery.vercel.app`

### Environment Variables for Deployment

#### Render (Backend) Environment Variables:
- `NODE_ENV=production`
- `PORT=3000`
- `MONGODB_URI=mongodb+srv://rimon458jacky:Jakirul#312@handmadartgallery.tvkskny.mongodb.net/`
- `JWT_SECRET=your-production-jwt-secret-key`
- `FRONTEND_URL=https://handmadeartgallery.vercel.app`

#### Vercel (Frontend) Environment Variables:
- `VITE_API_URL=https://handmade-art-gallery.onrender.com/api`

## 📝 Key Features

- **Multi-role Authentication**: Separate dashboards for buyers and sellers
- **Product Management**: Sellers can add, edit, delete products with multiple images
- **Shopping Cart**: Full cart functionality with quantity management
- **Order Processing**: Complete order flow with shipping information
- **Real-time Updates**: Order status updates and inventory tracking
- **Responsive Design**: Works on desktop and mobile devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License. 