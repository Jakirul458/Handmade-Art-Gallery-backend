#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up environment configuration...\n');

// Backend .env for local development
const backendEnv = `# Backend Environment Variables - Local Development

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
`;

// Frontend .env for local development
const frontendEnv = `# Frontend Environment Variables - Local Development

# API Configuration
VITE_API_URL=http://localhost:3000/api

# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# App Configuration
VITE_APP_NAME=Handmade Art Gallery
VITE_APP_DESCRIPTION=Your one-stop shop for handmade art and crafts
`;

// Production backend .env
const backendEnvProd = `# Backend Environment Variables - Production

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
`;

// Production frontend .env
const frontendEnvProd = `# Frontend Environment Variables - Production

# API Configuration
VITE_API_URL=https://handmade-art-gallery.onrender.com/api

# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# App Configuration
VITE_APP_NAME=Handmade Art Gallery
VITE_APP_DESCRIPTION=Your one-stop shop for handmade art and crafts
`;

try {
  // Create backend .env
  fs.writeFileSync(path.join(__dirname, 'backend', '.env'), backendEnv);
  console.log('✅ Created backend/.env for local development');
  
  // Create frontend .env
  fs.writeFileSync(path.join(__dirname, 'frontend', '.env'), frontendEnv);
  console.log('✅ Created frontend/.env for local development');
  
  // Create production environment files
  fs.writeFileSync(path.join(__dirname, 'backend', '.env.production'), backendEnvProd);
  console.log('✅ Created backend/.env.production');
  
  fs.writeFileSync(path.join(__dirname, 'frontend', '.env.production'), frontendEnvProd);
  console.log('✅ Created frontend/.env.production');
  
  console.log('\n📋 Environment Configuration Summary:');
  console.log('\n🔧 Local Development:');
  console.log('   • Frontend: http://localhost:5173');
  console.log('   • Backend: http://localhost:3000');
  console.log('   • Database: mongodb://localhost:27017/handmade-art-gallery');
  
  console.log('\n🚀 Production:');
  console.log('   • Frontend: https://handmadeartgallery.vercel.app');
  console.log('   • Backend: https://handmade-art-gallery.onrender.com');
  console.log('   • Database: MongoDB Atlas (configured in .env.production)');
  
  console.log('\n⚠️  Important Notes:');
  console.log('   • Update JWT_SECRET in production');
  console.log('   • Configure email settings for password reset');
  console.log('   • Set up Google OAuth credentials');
  console.log('   • Add .env files to .gitignore (already done)');
  
  console.log('\n🎯 Next Steps:');
  console.log('   1. Start MongoDB Compass on localhost:27017');
  console.log('   2. Run: cd backend && npm run dev');
  console.log('   3. Run: cd frontend && npm run dev');
  console.log('   4. For production, use the .env.production files');
  
} catch (error) {
  console.error('❌ Error creating environment files:', error.message);
  console.log('\n📝 Manual Setup Required:');
  console.log('Create the following files manually:');
  console.log('   • backend/.env');
  console.log('   • frontend/.env');
  console.log('   • backend/.env.production');
  console.log('   • frontend/.env.production');
} 