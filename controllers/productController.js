
const Product = require('../models/productModel');

// Admin, add product
exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

// For Everyone to view products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};


// ------------------------------------------------------------------
exports.sellProduct = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({ msg: 'Product not found' });
  }

  if (product.Quantity < quantity) {
    return res.status(400).json({ msg: 'Not enough stock' });
  }

  product.Quantity -= quantity;

  await product.save();

  res.json({ msg: 'Product sold', product });
};


// --------------------------A SINGLE PRODUCT-------------------------------------
exports.getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};