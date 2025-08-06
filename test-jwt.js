const jwt = require('jsonwebtoken');

// Test JWT functionality
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-for-development';

console.log('Testing JWT functionality...');
console.log('JWT Secret:', JWT_SECRET);

// Test data
const testUser = {
  _id: '507f1f77bcf86cd799439011',
  role: 'buyer'
};

try {
  // Generate token
  console.log('\n1. Generating token...');
  const token = jwt.sign(
    { id: testUser._id, role: testUser.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
  console.log('Token generated successfully');
  console.log('Token length:', token.length);
  console.log('Token preview:', token.substring(0, 50) + '...');

  // Verify token
  console.log('\n2. Verifying token...');
  const decoded = jwt.verify(token, JWT_SECRET);
  console.log('Token verified successfully');
  console.log('Decoded payload:', decoded);

  // Test with different secret (should fail)
  console.log('\n3. Testing with wrong secret (should fail)...');
  try {
    jwt.verify(token, 'wrong-secret');
    console.log('ERROR: Token verification should have failed!');
  } catch (error) {
    console.log('Correctly failed with wrong secret:', error.message);
  }

  console.log('\n✅ JWT test completed successfully!');
} catch (error) {
  console.error('❌ JWT test failed:', error.message);
} 