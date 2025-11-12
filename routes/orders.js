/* full code from chat above */
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken } = require('../middleware/auth');

router.get('/checkout', verifyToken, orderController.checkoutPage);
router.post('/place', verifyToken, orderController.placeOrder);
router.get('/', verifyToken, orderController.listOrders);

module.exports = router;
