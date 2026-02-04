const { ProductSchema } = require('../models/ProductSchema.js');

const addNewProduct = async (req, res) => {
  try {
    const { title, description, category, price, rating, stock } = req.body;

    // 1. Validation
    if (!title || !price || !category || !stock) {
      return res.status(400).json({
        message: 'Title, price, stock, and category are required! ⚠️',
      });
    }

    if (price <= 0 || stock <= 0) {
      return res
        .status(400)
        .json({ message: 'Price and stock should be more than 0' });
    }

    // 2. Database Creation
    const newProduct = await ProductSchema.create({
      title,
      description,
      category,
      price,
      rating,
      stock,
    });

    // 3. Success Response
    res.status(201).json({
      message: 'Product has been created successfully ✅',
      product: newProduct, // It's helpful to send the created object back!
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { addNewProduct };
