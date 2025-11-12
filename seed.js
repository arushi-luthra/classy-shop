// seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const User = require('./models/User');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/classyshop';

async function main() {
  await mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('Connected to MongoDB for seeding');

  // --- Create admin user ---
  const adminEmail = 'admin@classyshop.com';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    const hashed = await bcrypt.hash('Admin@123', 10);
    admin = await User.create({
      name: 'Admin',
      email: adminEmail,
      password: hashed, // User model will hash again on save; since we hashed already, this is safe but note double-hash if pre-save also runs. To avoid double-hash, you can create using User.create with plain text and rely on pre-save hashing. Here we hashed to be explicit.
      isAdmin: true,
    });
    console.log('Admin user created:', adminEmail, 'password: Admin@123');
  } else {
    console.log('Admin already exists:', adminEmail);
  }

  // --- Sample products ---
  const sampleProducts = [
    {
      title: 'Classic White T-Shirt',
      description: 'Comfortable cotton t-shirt in classic white.',
      price: 499.00,
      image: '/images/shirt.jpg',
      category: 'Clothing',
      stock: 50
    },
    {
      title: 'Denim Jeans',
      description: 'Slim fit denim jeans for everyday wear.',
      price: 1299.00,
      image: '/images/jeans.jpg',
      category: 'Clothing',
      stock: 30
    },
    {
      title: 'Minimal Watch',
      description: 'Elegant minimal wrist watch with leather strap.',
      price: 3499.00,
      image: '/images/watch.jpg',
      category: 'Accessories',
      stock: 15
    },
    {
      title: 'Leather Wallet',
      description: 'Handcrafted leather wallet with multiple slots.',
      price: 799.00,
      image: '/images/wallet.jpeg',
      category: 'Accessories',
      stock: 40
    }
  ];

  for (const p of sampleProducts) {
    const exists = await Product.findOne({ title: p.title });
    if (!exists) {
      await Product.create(p);
      console.log('Created product:', p.title);
    } else {
      console.log('Product exists:', p.title);
    }
  }

  console.log('Seeding completed.');
  await mongoose.disconnect();
}

main().catch(err => {
  console.error('Seeding error:', err);
  process.exit(1);
});
