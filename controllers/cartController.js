/* full code from chat above */
const Cart = require('../models/Cart');
const Product = require('../models/Product');

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
    cart = await cart.populate('items.product');
  }
  return cart;
}

exports.viewCart = async (req, res) => {
  try {
    if (!req.user) return res.redirect('/login');
    const cart = await getOrCreateCart(req.user._id);
    res.render('cart', { cart });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.addToCart = async (req, res) => {
  try {
    if (!req.user) return res.status(401).send('Login required');
    const productId = req.body.productId || req.params.productId;
    const qty = parseInt(req.body.quantity || 1, 10);

    const product = await Product.findById(productId);
    if (!product) return res.status(404).send('Product not found');

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const idx = cart.items.findIndex(i => i.product.toString() === productId);
    if (idx > -1) {
      cart.items[idx].quantity += qty;
    } else {
      cart.items.push({ product: productId, quantity: qty });
    }

    await cart.save();
    res.redirect('/cart');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateItem = async (req, res) => {
  try {
    if (!req.user) return res.status(401).send('Login required');
    // Expect arrays if multiple rows, or single productId/quantity
    let { productId, quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.redirect('/cart');

    // If arrays, iterate
    if (Array.isArray(productId) && Array.isArray(quantity)) {
      for (let i = 0; i < productId.length; i++) {
        const pid = productId[i];
        const qty = parseInt(quantity[i], 10);
        const idx = cart.items.findIndex(it => it.product.toString() === pid);
        if (idx > -1) {
          if (qty <= 0) cart.items.splice(idx, 1);
          else cart.items[idx].quantity = qty;
        }
      }
    } else if (productId) {
      const qty = parseInt(quantity, 10);
      const idx = cart.items.findIndex(it => it.product.toString() === productId);
      if (idx > -1) {
        if (qty <= 0) cart.items.splice(idx, 1);
        else cart.items[idx].quantity = qty;
      }
    }

    await cart.save();
    res.redirect('/cart');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.clearCart = async (req, res) => {
  try {
    if (!req.user) return res.status(401).send('Login required');
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
    res.redirect('/cart');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
