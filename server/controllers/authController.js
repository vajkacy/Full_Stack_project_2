require('dotenv').config();

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize'); // 1. Import Operators

const { AuthSchema } = require('../models/AuthSchema.js');

const register = async (req, res) => {
  try {
    const {
      userName,
      password,
      email,
      phone,
      birthDate,
      gender,
      role,
    } = req.body;

    // 1. Check if user already exists
    const existingUser = await AuthSchema.findOne({
      where: {
        [Op.or]: [{ email: email }, { phone: phone }],
      },
    });

    if (existingUser) {
      // Be specific in your error message so the user knows what's wrong!
      const conflict = existingUser.email === email ? 'Email' : 'Phone number';
      return res
        .status(400)
        .json({ message: `${conflict} is already registered. 🚫` });
    }
    // 2. Hash the password

    const hashedPassword = await bcrypt.hash(password, 10);
    // 3. Create new User

    const newUser = await AuthSchema.create({
      userName,
      password: hashedPassword,
      email,
      phone,
      birthDate,
      gender,
      role,
    });
    res.status(201).json({
      message: 'User created successfully! 🎉',
      user: newUser.userName,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // 1. Find user by email
    const user = await AuthSchema.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    // Compare hashed password

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'invalid password' });
    }

    // Create jwt token

    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: '1d' }
    );
    res.status(200).json({
      message: 'Login successful!',
      accessToken,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { register, login };
