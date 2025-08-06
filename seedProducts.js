const mongoose = require('mongoose');
const Product = require('./src/models/Product');
const User = require('./src/models/User');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/handmade-art-gallery');

const sampleProducts = [
  {
    name: 'Hand-Painted Glass Bottle - Ocean Waves',
    description: 'Beautiful hand-painted glass bottle featuring ocean waves and marine life. Perfect for home decoration or as a unique gift.',
    price: 3500.00,
    category: 'Bottle Painting',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'],
    dimensions: '8" x 3"',
    materials: 'Glass, Acrylic Paint',
    stock: 5,
    tags: ['glass', 'ocean', 'hand-painted', 'decoration']
  },
  {
    name: 'Custom Portrait - Family',
    description: 'Hand-drawn portrait of your family. Send us your photo and we\'ll create a beautiful sketch that captures your special moments.',
    price: 8500.00,
    category: 'Portrait',
    images: ['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop'],
    dimensions: '11" x 14"',
    materials: 'Charcoal on Paper',
    stock: 3,
    tags: ['portrait', 'family', 'custom', 'charcoal']
  },
  {
    name: 'Abstract Canvas Painting - Sunset',
    description: 'Vibrant abstract painting inspired by sunset colors. Adds warmth and energy to any room.',
    price: 6500.00,
    category: 'Canvas Painting',
    images: ['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop'],
    dimensions: '16" x 20"',
    materials: 'Acrylic on Canvas',
    stock: 2,
    tags: ['abstract', 'sunset', 'canvas', 'acrylic']
  },
  {
    name: 'Sketch - Cityscape',
    description: 'Detailed pencil sketch of urban architecture. Perfect for modern home decor.',
    price: 4500.00,
    category: 'Sketch',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'],
    dimensions: '12" x 16"',
    materials: 'Graphite on Paper',
    stock: 4,
    tags: ['sketch', 'cityscape', 'architecture', 'modern']
  },
  {
    name: 'Ceramic Vase - Floral Design',
    description: 'Hand-painted ceramic vase with intricate floral patterns. Both decorative and functional.',
    price: 3800.00,
    category: 'Ceramic',
    images: ['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop'],
    dimensions: '10" x 6"',
    materials: 'Ceramic, Glaze',
    stock: 6,
    tags: ['ceramic', 'vase', 'floral', 'functional']
  },
  {
    name: 'Watercolor - Nature Scene',
    description: 'Delicate watercolor painting of a peaceful nature scene. Soft colors and flowing brushstrokes.',
    price: 5200.00,
    category: 'Watercolor',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'],
    dimensions: '14" x 18"',
    materials: 'Watercolor on Paper',
    stock: 3,
    tags: ['watercolor', 'nature', 'peaceful', 'soft']
  }
];

async function seedProducts() {
  try {
    // First, find or create a seller user
    let seller = await User.findOne({ role: 'seller' });
    
    if (!seller) {
      // Create a seller user if none exists
      seller = new User({
        firstName: 'Sample',
        lastName: 'Seller',
        email: 'seller@example.com',
        password: 'password123',
        role: 'seller',
        phone: '1234567890'
      });
      await seller.save();
      console.log('Created seller user:', seller.email);
    }

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Add sample products with the seller
    const productsWithSeller = sampleProducts.map(product => ({
      ...product,
      seller: seller._id
    }));

    await Product.insertMany(productsWithSeller);
    console.log('Added sample products to database');

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedProducts(); 