const jwt = require('jsonwebtoken');

// Use consistent JWT secret across the application
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-for-development';

exports.generateToken = (user) => {
  try {
    return jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
  } catch (error) {
    console.error('Error generating token:', error.message);
    throw new Error('Failed to generate authentication token');
  }
};

exports.verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    console.error('Error verifying token:', error.message);
    throw error;
  }
}; 