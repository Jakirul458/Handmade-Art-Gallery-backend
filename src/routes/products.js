const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const auth = require('../middleware/auth');
const { requireSeller } = require('../middleware/auth');

// Public routes
router.get('/', productController.getProducts);
router.get('/:id', productController.getProduct);

// Protected routes (seller only)
router.get('/seller/products', auth, requireSeller, productController.getSellerProducts);
router.post('/', auth, requireSeller, productController.createProduct);
router.put('/:id', auth, requireSeller, productController.updateProduct);
router.delete('/:id', auth, requireSeller, productController.deleteProduct);

module.exports = router; 