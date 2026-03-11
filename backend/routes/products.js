const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    let products = await Product.find();
    if (products.length === 0) {
      const seedData = [
        { name: "Premium White Linen Shirt", price: 2999, description: "Breathable and stylish, perfect for summer essentials.", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800", stock: 25 },
        { name: "Classic Navy Blue Blazer", price: 8499, description: "A versatile blazer for formal and semi-formal occasions.", image: "https://images.unsplash.com/photo-1594932224036-9c678a701b58?auto=format&fit=crop&q=80&w=800", stock: 15 },
        { name: "Slim Fit Black Chinos", price: 3499, description: "Comfortable and sharp, suitable for any setting.", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800", stock: 30 },
        { name: "Leather Chelsea Boots", price: 6999, description: "Handcrafted leather boots with a timeless silhouette.", image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&q=80&w=800", stock: 10 },
        { name: "Silk Necktie (Burgundy)", price: 1499, description: "Add a touch of elegance to your suit with this silk tie.", image: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800", stock: 50 },
        { name: "Tailored Grey Trousers", price: 4299, description: "Premium wool blend trousers for a sophisticated look.", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800", stock: 20 },
        { name: "Cashmere V-Neck Sweater", price: 5999, description: "Ultra-soft cashmere for warmth and comfort.", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800", stock: 12 },
        { name: "Designer Leather Belt", price: 2499, description: "Durable leather with a classic buckle design.", image: "https://images.unsplash.com/photo-1624222247344-550fb80519dc?auto=format&fit=crop&q=80&w=800", stock: 40 },
        { name: "Oxford Button-Down Shirt", price: 3199, description: "Classic Oxford weave for a smart-casual wardrobe.", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800", stock: 35 },
        { name: "Wool Overcoat (Camel)", price: 12999, description: "Long-length wool overcoat for maximum style and warmth.", image: "https://images.unsplash.com/photo-1539533377285-3013895171e2?auto=format&fit=crop&q=80&w=800", stock: 8 }
      ];
      products = await Product.insertMany(seedData);
    }
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
