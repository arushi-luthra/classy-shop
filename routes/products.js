// /* full code from chat above */
// const express = require('express');
// const router = express.Router();
// const productController = require('../controllers/productController');
// const { verifyToken } = require('../middleware/auth');
// const isAdmin = require('../middleware/isAdmin');





// // NOTE: keep admin routes before the :id route if you change ordering
// router.get('/', productController.listProducts);
// router.get('/admin/new', verifyToken, isAdmin, productController.showCreateForm);
// router.post('/admin', verifyToken, isAdmin, productController.createProduct);
// router.get('/admin/:id/edit', verifyToken, isAdmin, productController.showEditForm);
// router.post('/admin/:id', verifyToken, isAdmin, productController.updateProduct);
// router.post('/admin/:id/delete', verifyToken, isAdmin, productController.deleteProduct);

// // product detail (must be after admin routes)
// router.get('/:id', productController.showProduct);

// module.exports = router;

// routes/products.js
// routes/products.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { verifyToken } = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');

// NOTE: keep admin routes before the :id route if you change ordering

// Public listing (home products page)
router.get('/', productController.listProducts);

// Search route (adds product search functionality)
// Example: GET /products/search?q=shirt
router.get('/search', productController.searchProducts);

// Admin routes (protected)
router.get('/admin/new', verifyToken, isAdmin, productController.showCreateForm);
router.post('/admin', verifyToken, isAdmin, productController.createProduct);
router.get('/admin/:id/edit', verifyToken, isAdmin, productController.showEditForm);
router.post('/admin/:id', verifyToken, isAdmin, productController.updateProduct);
router.post('/admin/:id/delete', verifyToken, isAdmin, productController.deleteProduct);

// product detail (must be after admin routes)
router.get('/:id', productController.showProduct);

module.exports = router;
