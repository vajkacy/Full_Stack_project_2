const express = require('express');
const router = express.Router();
const { validToken, isAdmin } = require('../middleware/authMiddleware.js');
const productController = require('../controllers/productController.js');

//The path will be /product/add
router.post('/add', validToken, isAdmin, productController.addNewProduct);
//The path will be /product/
router.put('/:id', validToken, isAdmin, productController.updateProduct);
//The path will be /product/
router.delete('/:id', validToken, isAdmin, productController.deleteProduct);
//The path will be /product
router.get('/', productController.getAllProduct);

module.exports = router;
