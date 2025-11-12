const jwt = require('jsonwebtoken');
const User = require('../models/User');

const cookieName = process.env.COOKIE_NAME || 'classyshop_token';

async function verifyToken(req, res, next){
  try{
    const token = req.cookies[cookieName] || req.header('Authorization')?.replace('Bearer ', '');
    if(!token) return res.status(401).send('Unauthorized');
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.id).select('-password');
    next();
  }catch(err){
    return res.status(401).send('Unauthorized');
  }
}

async function verifyTokenOptional(req, res, next){
  try{
    const token = req.cookies[cookieName] || req.header('Authorization')?.replace('Bearer ', '');
    if(!token) return next();
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.id).select('-password');
    return next();
  }catch(err){
    return next();
  }
}

module.exports = { verifyToken, verifyTokenOptional };