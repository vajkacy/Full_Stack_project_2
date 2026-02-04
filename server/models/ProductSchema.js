const { DataTypes } = require('sequelize');
const { sequelize } = require('../utils/db.js');

const ProductSchema = sequelize.define('product', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  category: {
    type: DataTypes.ENUM(
      'electronics',
      'fashion',
      'living',
      'beauty',
      'sport',
      'toys',
      'automotive',
      'books',
      'food',
      'special'
    ),
    allowNull: false,
  },
  price: {
    type: DataTypes.DECIMAL,
    allowNull: false,
  },
  rating: {
    type: DataTypes.DECIMAL(3, 1),
    defaultValue: 5,
    validate: {
      min: 1,
      max: 5,
    },
  },
  stock: {
    type: DataTypes.INTEGER,
  },
});

module.exports = { ProductSchema };
