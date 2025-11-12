// /* full code from chat above */
// const Product = require('../models/Product');

// exports.listProducts = async (req, res) => {
//   try {
//     const products = await Product.find().sort({ createdAt: -1 });
//     res.render('products', { products });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Server error');
//   }
// };

// exports.showProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product) return res.status(404).send('Not found');
//     res.render('product', { product });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Server error');
//   }
// };

// // Admin create/edit basic handlers
// exports.showCreateForm = (req, res) => {
//   res.render('admin/product-form', { product: null });
// };

// exports.createProduct = async (req, res) => {
//   try {
//     const { title, description, price, image, category, stock } = req.body;
//     await Product.create({ title, description, price, image, category, stock });
//     res.redirect('/products');
//   } catch (err) {
//     console.error(err);
//     res.render('admin/product-form', { error: 'Create failed', product: req.body });
//   }
// };

// exports.showEditForm = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     res.render('admin/product-form', { product });
//   } catch (err) {
//     console.error(err);
//     res.redirect('/products');
//   }
// };

// exports.updateProduct = async (req, res) => {
//   try {
//     await Product.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
//     res.redirect('/products');
//   } catch (err) {
//     console.error(err);
//     res.render('admin/product-form', { error: 'Update failed', product: req.body });
//   }
// };

// exports.deleteProduct = async (req, res) => {
//   try {
//     await Product.findByIdAndDelete(req.params.id);
//     res.redirect('/products');
//   } catch (err) {
//     console.error(err);
//     res.redirect('/products');
//   }
// };
const Product = require('../models/Product');

// --- helper to escape regex safely ---
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// List all products
exports.listProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render('products', { products, query: '' }); // pass query empty by default
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Search products
exports.searchProducts = async (req, res) => {
  try {
    const q = (req.query.q || '').trim();

    if (!q) {
      // no query → redirect back to list
      return res.redirect('/products');
    }

    const safe = escapeRegex(q);
    const regex = new RegExp(safe, 'i');

    const products = await Product.find({
      $or: [
        { title: regex },
        { description: regex },
        { category: regex }
      ]
    }).limit(200);

    res.render('products', { products, query: q });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Show single product
exports.showProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send('Not found');
    res.render('product', { product });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Admin create/edit basic handlers
exports.showCreateForm = (req, res) => {
  res.render('admin/product-form', { product: null });
};

exports.createProduct = async (req, res) => {
  try {
    const { title, description, price, image, category, stock } = req.body;
    await Product.create({ title, description, price, image, category, stock });
    res.redirect('/products');
  } catch (err) {
    console.error(err);
    res.render('admin/product-form', { error: 'Create failed', product: req.body });
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.render('admin/product-form', { product });
  } catch (err) {
    console.error(err);
    res.redirect('/products');
  }
};

exports.updateProduct = async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
    res.redirect('/products');
  } catch (err) {
    console.error(err);
    res.render('admin/product-form', { error: 'Update failed', product: req.body });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
  } catch (err) {
    console.error(err);
    res.redirect('/products');
  }
};
