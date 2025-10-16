const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add product name'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please add category'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please add price'],
      min: [0.01, 'Price must be greater than 0'],
    },
    stock: {
      type: Number,
      required: [true, 'Please add stock quantity'],
      min: [0, "Stock can't be negative"],
      default: 0,
    },
    supplier: {
      type: String,
      trim: true,
    },
    sku: {
      type: String,
      unique: true,
      required: [true, 'Please add SKU'],
      trim: true,
    },
  },
  { timestamps: true }
);

// ✅ FIX: Avoid re-compiling the model if already created
const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

module.exports = Product;
