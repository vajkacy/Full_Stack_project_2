const express = require('express');
const router = express.Router();
const { validToken, isAdmin } = require('../middleware/authMiddleware.js');
const productController = require('../controllers/productController.js');

router.post('/add', validToken, isAdmin, productController.addNewProduct);

module.exports = router;
