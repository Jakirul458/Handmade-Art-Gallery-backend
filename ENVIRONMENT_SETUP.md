# Environment Configuration Guide

This guide will help you set up the environment variables for both local development and production deployment.

## 📋 Configuration Summary

### Local Development
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **Database**: MongoDB Compass on localhost:27017

### Production
- **Frontend**: https://handmadeartgallery.vercel.app
- **Backend**: https://handmade-art-gallery.onrender.com
- **Database**: MongoDB Atlas

## 🔧 Setup Instructions

### 1. Backend Environment Setup

Create `backend/.env` file:

```bash
# Backend Environment Variables - Local Development

# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration - Local MongoDB Compass
MONGODB_URI=mongodb://localhost:27017/handmade-art-gallery

# JWT Configuration
JWT_SECRET=fallback-secret-key-for-development

# Email Configuration (for password reset)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# CORS Origins - Local development
FRONTEND_URL=http://localhost:5173
```

### 2. Frontend Environment Setup

Create `frontend/.env` file:

```bash
# Frontend Environment Variables - Local Development

# API Configuration
VITE_API_URL=http://localhost:3000/api

# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# App Configuration
VITE_APP_NAME=Handmade Art Gallery
VITE_APP_DESCRIPTION=Your one-stop shop for handmade art and crafts
```

### 3. Production Environment Setup

#### Backend Production (backend/.env.production)
```bash
# Backend Environment Variables - Production

# Server Configuration
PORT=3000
NODE_ENV=production

# Database Configuration - MongoDB Atlas
MONGODB_URI=mongodb+srv://rimon458jacky:Jakirul#312@handmadartgallery.tvkskny.mongodb.net/

# JWT Configuration
JWT_SECRET=your-production-jwt-secret-key

# Email Configuration (for password reset)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# CORS Origins - Production
FRONTEND_URL=https://handmadeartgallery.vercel.app
```

#### Frontend Production (frontend/.env.production)
```bash
# Frontend Environment Variables - Production

# API Configuration
VITE_API_URL=https://handmade-art-gallery.onrender.com/api

# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# App Configuration
VITE_APP_NAME=Handmade Art Gallery
VITE_APP_DESCRIPTION=Your one-stop shop for handmade art and crafts
```

## 🚀 Quick Setup Script

You can run the setup script to automatically create these files:

```bash
node setup-env.js
```

## 📝 Manual Setup Steps

If the script doesn't work, create the files manually:

1. **Create backend/.env** with local development settings
2. **Create frontend/.env** with local development settings
3. **Create backend/.env.production** with production settings
4. **Create frontend/.env.production** with production settings

## 🔄 Environment Switching

### Local Development
```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev
```

### Production Deployment

#### Render (Backend)
- Set environment variables in Render dashboard
- Use the production values from `backend/.env.production`

#### Vercel (Frontend)
- Set environment variables in Vercel dashboard
- Use the production values from `frontend/.env.production`

## ⚠️ Important Notes

1. **JWT Secret**: Change the JWT_SECRET in production to a secure random string
2. **Email Configuration**: Set up proper email credentials for password reset functionality
3. **Google OAuth**: Configure Google OAuth credentials for both local and production
4. **Database**: Ensure MongoDB Compass is running on localhost:27017 for local development
5. **CORS**: The backend is configured to accept requests from both local and production frontend URLs

## 🛠️ Troubleshooting

### Common Issues

1. **Port Already in Use**: Change PORT in backend/.env if 3000 is occupied
2. **Database Connection**: Ensure MongoDB Compass is running locally
3. **CORS Errors**: Check that frontend URL is included in backend CORS origins
4. **Environment Variables Not Loading**: Restart the development server after creating .env files

### Verification Commands

```bash
# Check if backend is running
curl http://localhost:3000/api/products

# Check if frontend can connect to backend
# Open browser console and check for API errors
```

## 📚 Additional Resources

- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Node.js Environment Variables](https://nodejs.org/en/learn/getting-started/environment-variables)
- [MongoDB Compass Setup](https://docs.mongodb.com/compass/current/)
- [Render Environment Variables](https://render.com/docs/environment-variables)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables) 