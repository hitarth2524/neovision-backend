const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

// GET /api/products
router.get('/', (req, res) => {
  // Read dynamically so changes in data/products.json reflect immediately without a server restart
  const fs = require('fs');
  const path = require('path');
  const productsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/products.json'), 'utf8'));

  const { category, stock, search } = req.query;
  let filtered = [...productsData];

  if (category && category !== 'All') {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  if (stock) {
    filtered = filtered.filter(p => p.stockLevel === stock);
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  res.json({ success: true, count: filtered.length, data: filtered });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
  res.json({ success: true, data: product });
});

// GET /api/products/categories/list
router.get('/categories/list', (req, res) => {
  const categories = ['All', ...new Set(products.map(p => p.category))];
  res.json({ success: true, data: categories });
});

module.exports = router;
