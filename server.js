// // server.js
// require('dotenv').config();
// const express = require('express');
// const path = require('path');
// const cookieParser = require('cookie-parser');
// const morgan = require('morgan');
// const connectDB = require('./config/db');

// const engine = require('ejs-mate'); // layout support for EJS

// const authRoutes = require('./routes/auth');
// const productRoutes = require('./routes/products');
// const cartRoutes = require('./routes/cart');
// const orderRoutes = require('./routes/orders');

// const app = express();

// // use ejs-mate so views can call layout('layout')
// app.engine('ejs', engine);
// app.set('view engine', 'ejs');
// app.set('views', path.join(__dirname, 'views'));

// app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());
// app.use(cookieParser());
// app.use(morgan('dev'));

// // expose optional user to views if token present
// const { verifyTokenOptional } = require('./middleware/auth');
// app.use(verifyTokenOptional, (req, res, next) => {
//   res.locals.currentUser = req.user || null;
//   next();
// });



// // routes
// app.use('/', authRoutes);
// app.use('/products', productRoutes);
// app.use('/cart', cartRoutes);
// app.use('/orders', orderRoutes);

// // redirect root to products listing
// //app.get('/', (req, res) => res.redirect('/products'));

// app.get('/', (req, res) => {
//   res.render('home'); // renders views/home.ejs
// });


// const PORT = process.env.PORT || 4000;

// // connect to DB and start server
// connectDB(process.env.MONGO_URI)
//   .then(() => {
//     console.log('MongoDB connected');
//     app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
//   })
//   .catch(err => {
//     console.error('DB connection error', err);
//     process.exit(1);
//   });


// server.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const connectDB = require('./config/db');

const engine = require('ejs-mate'); // layout support for EJS

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');

const app = express();

// use ejs-mate so views can call layout('layout')
app.engine('ejs', engine);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// static + body parsing + other middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

// expose optional user to views if token present
// verifyTokenOptional should set req.user when token exists, otherwise leave undefined/null
const { verifyTokenOptional } = require('./middleware/auth');
app.use(verifyTokenOptional, (req, res, next) => {
  // Provide both names so templates can use either `currentUser` or `user`
  res.locals.currentUser = req.user || null;
  res.locals.user = req.user || null;
  next();
});

// --- Home route (renders landing page) ---
// Place this before mounting authRoutes so authRoutes do not override '/'
const Product = require('./models/Product'); // require model to optionally show featured on home

app.get('/', async (req, res, next) => {
  try {
    // optional: fetch 4 featured or latest products for home preview
    let featured = [];
    try {
      featured = await Product.find().sort({ createdAt: -1 }).limit(4).exec();
    } catch (e) {
      // if DB not ready or product model issues, fallback to empty featured array
      featured = [];
    }
    res.render('home', { featured });
  } catch (err) {
    next(err);
  }
});

// --- Mount other routers ---
// Keep auth on root so /login and /register routes still work
app.use('/', authRoutes);

// Products mounted at /products
app.use('/products', productRoutes);

// Cart & orders
app.use('/cart', cartRoutes);
app.use('/orders', orderRoutes);

// If you had old redirect to /products, remove it so / is landing page
// app.get('/', (req, res) => res.redirect('/products'));  // removed

// 404 handler (optional)
app.use((req, res) => {
  res.status(404).render('404', { url: req.originalUrl });
});

const PORT = process.env.PORT || 4000;

// connect to DB and start server
connectDB(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('DB connection error', err);
    process.exit(1);
  });
