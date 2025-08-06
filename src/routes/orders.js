const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

// All order routes require authentication
router.use(auth);

// Buyer routes
router.get('/', orderController.getOrders);
router.get('/seller', orderController.getSellerOrders);
router.get('/:id', orderController.getOrder);
router.post('/', orderController.createOrder);

// Seller routes
router.put('/:id', orderController.updateOrder);

module.exports = router; 