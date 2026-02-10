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
    // -----------------------------
    // 1. Extract query parameters from URL
    // Example URL:
    // /api/products?page=2&size=10&category=phone&minPrice=100&maxPrice=500&sortBy=price&order=DESC
    // -----------------------------
    const {
      page,
      size,
      category,
      minPrice,
      maxPrice,
      sortBy,
      order,
    } = req.query;

    // -----------------------------
    // 2. Pagination logic
    // size  -> how many products per page
    // page  -> which page number
    // +size -> convert string to number (e.g. "10" -> 10)
    // default limit = 10 if size is not provided
    // -----------------------------
    const limit = size ? +size : 10;

    // offset = how many rows to skip in DB
    // Example:
    // page = 1 → offset = 0
    // page = 2 → offset = 10
    // page = 3 → offset = 20
    const offset = page ? (page - 1) * limit : 0;

    // -----------------------------
    // 3. Filtering conditions object
    // This object is built dynamically
    // Only filters that exist in query will be added
    // -----------------------------
    let condition = {};

    // Filter by category
    // If user sends: ?category=laptop
    if (category) {
      condition.category = category;
    }

    // Filter by price range
    // Supports:
    // ?minPrice=100
    // ?maxPrice=500
    // ?minPrice=100&maxPrice=500
    if (minPrice || maxPrice) {
      condition.price = {}; // create price filter object

      // Sequelize: price >= minPrice
      if (minPrice) {
        condition.price[Op.gte] = Number(minPrice); // convert to number
      }

      // Sequelize: price <= maxPrice
      if (maxPrice) {
        condition.price[Op.lte] = Number(maxPrice); // convert to number
      }
    }

    // -----------------------------
    // 4. Sorting logic
    // sortBy -> column name (e.g. price, name, createdAt)
    // order  -> ASC or DESC
    // -----------------------------

    // Default sort column = createdAt (newest products)
    const sortColumn = sortBy || 'createdAt';

    // Only allow ASC or DESC (prevents invalid SQL and injection)
    const sortDirection = order === 'DESC' ? 'DESC' : 'ASC';

    // -----------------------------
    // 5. Database query execution
    // findAndCountAll:
    // - rows  -> actual products
    // - count -> total matching products (without pagination)
    // -----------------------------
    const result = await ProductSchema.findAndCountAll({
      where: condition, // filters
      order: [[sortColumn, sortDirection]], // sorting
      limit: limit, // page size
      offset: offset, // pagination offset
    });

    // -----------------------------
    // 6. API Response structure
    // -----------------------------
    res.status(200).json({
      totalItems: result.count, // total products in DB that match filter
      products: result.rows, // current page products
      totalPages: Math.ceil(result.count / limit), // how many pages exist
      currentPage: page ? +page : 1, // current page number
    });
  } catch (error) {
    // -----------------------------
    // 7. Error handling
    // -----------------------------
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = { addNewProduct, updateProduct, deleteProduct, getAllProduct };
