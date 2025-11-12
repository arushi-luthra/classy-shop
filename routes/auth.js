// /* full code from chat above */
// const express = require('express');
// const router = express.Router();
// const authController = require('../controllers/authController');

// router.get('/register', authController.showRegister);
// router.post('/register', authController.register);

// router.get('/login', authController.showLogin);
// router.post('/login', authController.login);

// router.post('/logout', authController.logout);
// router.get('/logout', (req, res) => {
//   res.clearCookie(process.env.COOKIE_NAME || 'classyshop_token');
//   res.redirect('/products');
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/register', authController.showRegister);
router.post('/register', authController.register);

router.get('/login', authController.showLogin);
router.post('/login', authController.login);

router.post('/logout', authController.logout);
router.get('/logout', (req, res) => {
  res.clearCookie(process.env.COOKIE_NAME || 'classyshop_token');
  // Redirect to homepage instead of /products
  res.redirect('/');
});

module.exports = router;
