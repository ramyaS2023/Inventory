const Product = require('../models/productModel');
const asyncHandler = require('express-async-handler');

// ✅ Get all products
const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ✅ Get product by ID
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

// ✅ Create product
const createProduct = asyncHandler(async (req, res) => {
  const { name, category, price, stock, supplier, sku } = req.body;

  const exists = await Product.findOne({ sku });
  if (exists) return res.status(400).json({ message: 'SKU already exists' });

  const product = new Product({ name, category, price, stock, supplier, sku });
  const created = await product.save();
  res.status(201).json(created);
});

// ✅ Update product
const updateProduct = asyncHandler(async (req, res) => {
  const { name, category, price, stock, supplier, sku } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) return res.status(404).json({ message: 'Product not found' });

  if (sku && sku !== product.sku) {
    const exists = await Product.findOne({ sku });
    if (exists) return res.status(400).json({ message: 'SKU already exists' });
  }

  product.name = name;
  product.category = category;
  product.price = price;
  product.stock = stock;
  product.supplier = supplier;
  product.sku = sku;

  const updated = await product.save();
  res.json(updated);
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product removed successfully' });
});


module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
