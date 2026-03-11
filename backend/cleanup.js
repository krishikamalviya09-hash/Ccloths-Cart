require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await Product.deleteMany({});
    console.log('Cleared Products');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
