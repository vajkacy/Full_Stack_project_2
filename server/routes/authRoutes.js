const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController.js');

// The path will be /auth/register
router.post('/register', authController.register);

// The path will be /auth/login
router.post('/login', authController.login);

module.exports = router;
