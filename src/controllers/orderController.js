const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get buyer's orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user.id })
      .populate('items.product', 'name images')
      .populate('items.seller', 'firstName lastName email phone')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders' });
  }
};

// Get seller's orders
exports.getSellerOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      'items.seller': req.user.id
    })
    .populate('buyer', 'firstName lastName email phone')
    .populate('items.product', 'name images')
    .sort({ createdAt: -1 });
    
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching seller orders' });
  }
};

// Get single order
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('buyer', 'firstName lastName email phone')
      .populate('items.product', 'name images description')
      .populate('items.seller', 'firstName lastName email phone');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Check if user is authorized to view this order
    if (order.buyer._id.toString() !== req.user.id && 
        !order.items.some(item => item.seller._id.toString() === req.user.id)) {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }
    
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching order' });
  }
};

// Create order from cart
exports.createOrder = async (req, res) => {
  try {
    const { shippingAddress, notes } = req.body;
    
    if (!shippingAddress) {
      return res.status(400).json({ message: 'Shipping address is required' });
    }
    
    // Get user's cart
    const cart = await Cart.findOne({ user: req.user.id })
      .populate('items.product');
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }
    
    // Validate stock and create order items
    const orderItems = [];
    for (const item of cart.items) {
      const product = item.product;
      
      if (!product.isActive) {
        return res.status(400).json({ 
          message: `Product "${product.name}" is no longer available` 
        });
      }
      
      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock for "${product.name}"` 
        });
      }
      
      orderItems.push({
        product: product._id,
        seller: product.seller,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
      });
    }
    
    // Create order
    const order = new Order({
      buyer: req.user.id,
      items: orderItems,
      shippingAddress,
      notes
    });
    
    await order.save();
    
    // Update product stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity }
      });
    }
    
    // Clear cart
    cart.items = [];
    await cart.save();
    
    // Populate order details
    await order.populate('buyer', 'firstName lastName email phone');
    await order.populate('items.product', 'name images');
    await order.populate('items.seller', 'firstName lastName email phone');
    
    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating order' });
  }
};

// Update order status (seller only)
exports.updateOrder = async (req, res) => {
  try {
    const { status, sellerNotes } = req.body;
    const { id } = req.params;
    
    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Check if user is a seller for this order
    const isSeller = order.items.some(item => 
      item.seller.toString() === req.user.id
    );
    
    if (!isSeller) {
      return res.status(403).json({ message: 'Not authorized to update this order' });
    }
    
    // Update order
    const updateData = {};
    if (status) updateData.status = status;
    if (sellerNotes) updateData.sellerNotes = sellerNotes;
    
    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    )
    .populate('buyer', 'firstName lastName email phone')
    .populate('items.product', 'name images')
    .populate('items.seller', 'firstName lastName email phone');
    
    res.json({
      success: true,
      message: 'Order updated successfully',
      order: updatedOrder
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating order' });
  }
}; 