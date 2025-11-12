// /* full code from chat above */
// const User = require('../models/User');
// const jwt = require('jsonwebtoken');

// const cookieName = process.env.COOKIE_NAME || 'classyshop_token';
// const jwtOpts = { expiresIn: process.env.JWT_EXPIRES_IN || '7d' };

// function createToken(user) {
//   return jwt.sign({ id: user._id }, process.env.JWT_SECRET, jwtOpts);
// }

// exports.showRegister = (req, res) => {
//   res.render('register');
// };

// exports.register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     const exists = await User.findOne({ email });
//     if (exists) {
//       return res.render('register', { error: 'Email already registered' });
//     }
//     const user = await User.create({ name, email, password });
//     const token = createToken(user);
//     res.cookie(cookieName, token, { httpOnly: true });
//     //res.redirect('/products');
//     res.redirect('/');   // sends user to homepage

//   } catch (err) {
//     console.error(err);
//     res.render('register', { error: 'Registration failed' });
//   }
// };

// exports.showLogin = (req, res) => {
//   res.render('login');
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) return res.render('login', { error: 'Invalid credentials' });
//     const valid = await user.comparePassword(password);
//     if (!valid) return res.render('login', { error: 'Invalid credentials' });

//     const token = createToken(user);
//     res.cookie(cookieName, token, { httpOnly: true });
//     res.redirect('/products');
//   } catch (err) {
//     console.error(err);
//     res.render('login', { error: 'Login failed' });
//   }
// };

// exports.logout = (req, res) => {
//   res.clearCookie(cookieName);
//   res.redirect('/products');
// };

const User = require('../models/User');
const jwt = require('jsonwebtoken');

const cookieName = process.env.COOKIE_NAME || 'classyshop_token';
const jwtOpts = { expiresIn: process.env.JWT_EXPIRES_IN || '7d' };

function createToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, jwtOpts);
}

exports.showRegister = (req, res) => {
  res.render('register');
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) {
      return res.render('register', { error: 'Email already registered' });
    }
    const user = await User.create({ name, email, password });
    const token = createToken(user);
    res.cookie(cookieName, token, { httpOnly: true });
    // After registration send user to homepage
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.render('register', { error: 'Registration failed' });
  }
};

exports.showLogin = (req, res) => {
  res.render('login');
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.render('login', { error: 'Invalid credentials' });
    const valid = await user.comparePassword(password);
    if (!valid) return res.render('login', { error: 'Invalid credentials' });

    const token = createToken(user);
    res.cookie(cookieName, token, { httpOnly: true });
    // Redirect to homepage after successful login
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.render('login', { error: 'Login failed' });
  }
};

exports.logout = (req, res) => {
  res.clearCookie(cookieName);
  // Redirect to homepage after logout
  res.redirect('/');
};
