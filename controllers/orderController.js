/* full code from chat above */
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.checkoutPage = async (req, res) => {
  try {
    if (!req.user) return res.redirect('/login');
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.redirect('/cart');

    // compute total
    const total = cart.items.reduce((acc, it) => acc + (it.product.price * it.quantity), 0);
    res.render('checkout', { cart, total });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.placeOrder = async (req, res) => {
  try {
    if (!req.user) return res.status(401).send('Login required');
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.redirect('/cart');

    const items = cart.items.map(it => ({
      product: it.product._id,
      quantity: it.quantity,
      price: it.product.price
    }));
    const total = items.reduce((acc, it) => acc + it.price * it.quantity, 0);

    const order = await Order.create({
      user: req.user._id,
      items,
      total,
      status: 'placed'
    });

    // reduce stock (best-effort)
    await Promise.all(items.map(async it => {
      await Product.findByIdAndUpdate(it.product, { $inc: { stock: -it.quantity }});
    }));

    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

    res.render('order-success', { order });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.listOrders = async (req, res) => {
  try {
    if (!req.user) return res.status(401).send('Login required');
    const orders = await Order.find({ user: req.user._id }).populate('items.product').sort({ createdAt: -1 });
    res.render('orders', { orders });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
