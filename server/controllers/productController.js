const { ProductSchema } = require('../models/ProductSchema.js');
const { Op } = require('sequelize');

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

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedRows = await ProductSchema.update(updates, {
      where: { id: id },
    });

    if (updatedRows === 0) {
      return res.status(404).json({ message: 'Product not found! 🔍' });
    }

    return res
      .status(200)
      .json({ message: 'Product updated successfully! ✅' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedRows = await ProductSchema.destroy({
      where: { id: id },
    });
    /*.destroy() method, it returns a number representing exactly how many rows were removed from your database 
If deletedRows is greater than 0, it means the product was there and is now gone. If it is 0, it means the ID provided didn't match anything.
*/
    if (deletedRows === 0) {
      return res.status(404).json({ message: 'Product not found! 🔍' });
    }

    // How should we send the successful 204 response here?
    return res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllProduct = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, sortBy, order } = req.query;
    let condition = {};

    // 1. Filter by Category
    if (category) {
      condition.category = category;
    }

    // 2. Filter by Price Range
    if (minPrice || maxPrice) {
      condition.price = {};
      if (minPrice) condition.price[Op.gte] = Number(minPrice);
      if (maxPrice) condition.price[Op.lte] = Number(maxPrice);
    }

    // 3. Determine Sort Order
    // We use a nested array: [[column, direction]]
    const sortColumn = sortBy || 'createdAt'; // Default to date if no sort provided
    const sortDirection = order === 'DESC' ? 'DESC' : 'ASC'; // Default to ASC

    const products = await ProductSchema.findAll({
      where: condition,
      order: [[sortColumn, sortDirection]],
    });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
module.exports = { addNewProduct, updateProduct, deleteProduct, getAllProduct };
