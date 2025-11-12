/* full code from chat above */
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyTokenOptional, verifyToken } = require('../middleware/auth');

router.get('/', verifyTokenOptional, cartController.viewCart);
router.post('/add', verifyToken, cartController.addToCart); // from form (productId in body)
router.post('/add/:productId', verifyToken, cartController.addToCart); // quick-add route
router.post('/update', verifyToken, cartController.updateItem);
router.post('/clear', verifyToken, cartController.clearCart);

module.exports = router;
