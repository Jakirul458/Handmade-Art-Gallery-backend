#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Creating environment files...\n');

// Backend .env for local development
const backendEnvContent = `# Backend Environment Variables - Local Development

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
const frontendEnvContent = `# Frontend Environment Variables - Local Development

# API Configuration
VITE_API_URL=http://localhost:3000/api

# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# App Configuration
VITE_APP_NAME=Handmade Art Gallery
VITE_APP_DESCRIPTION=Your one-stop shop for handmade art and crafts
`;

// Production backend .env
const backendEnvProdContent = `# Backend Environment Variables - Production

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
const frontendEnvProdContent = `# Frontend Environment Variables - Production

# API Configuration
VITE_API_URL=https://handmade-art-gallery.onrender.com/api

# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# App Configuration
VITE_APP_NAME=Handmade Art Gallery
VITE_APP_DESCRIPTION=Your one-stop shop for handmade art and crafts
`;

function createFile(filePath, content) {
  try {
    fs.writeFileSync(filePath, content);
    console.log(`✅ Created: ${filePath}`);
    return true;
  } catch (error) {
    console.error(`❌ Error creating ${filePath}:`, error.message);
    return false;
  }
}

// Create the files
const files = [
  { path: path.join(__dirname, 'backend', '.env'), content: backendEnvContent },
  { path: path.join(__dirname, 'frontend', '.env'), content: frontendEnvContent },
  { path: path.join(__dirname, 'backend', '.env.production'), content: backendEnvProdContent },
  { path: path.join(__dirname, 'frontend', '.env.production'), content: frontendEnvProdContent }
];

let successCount = 0;
files.forEach(file => {
  if (createFile(file.path, file.content)) {
    successCount++;
  }
});

console.log(`\n📊 Summary: ${successCount}/${files.length} files created successfully`);

if (successCount === files.length) {
  console.log('\n🎉 All environment files created successfully!');
  console.log('\n📋 Next Steps:');
  console.log('1. Start MongoDB Compass on localhost:27017');
  console.log('2. Run: cd backend && npm run dev');
  console.log('3. Run: cd frontend && npm run dev');
  console.log('4. For production deployment, use the .env.production files');
} else {
  console.log('\n⚠️  Some files could not be created. Please create them manually.');
  console.log('See ENVIRONMENT_SETUP.md for detailed instructions.');
} 