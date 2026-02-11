const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Product = require('./models/Product');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://NIDHEESHVAR:nidheesh2005@cluster0.1feomtl.mongodb.net/ag_shop?appName=Cluster0';

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
// Get all products
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Seed products (optional, for testing)
app.post('/api/seed', async (req, res) => {
    try {
        const sampleProducts = [
            { name: "Laptop", price: 999, description: "High performance laptop", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500", category: "Electronics" },
            { name: "Headphones", price: 199, description: "Noise cancelling headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", category: "Electronics" },
            { name: "Coffee Maker", price: 49, description: "Brew great coffee", image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500", category: "Home" },
            { name: "Running Shoes", price: 89, description: "Comfortable running shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", category: "Fashion" },
        ];
        await Product.deleteMany({});
        await Product.insertMany(sampleProducts);
        res.json({ message: "Database seeded!" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
