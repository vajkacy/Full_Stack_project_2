// This could go in a new folder like server/middleware/validateProductQuery.js
const validateProductSort = (req, res, next) => {
  const allowedColumns = ['price', 'rating', 'createdAt', 'name'];
  const allowedOrders = ['ASC', 'DESC'];

  const { sortBy, order } = req.query;

  // 1. Check if sortBy is valid
  if (sortBy && !allowedColumns.includes(sortBy)) {
    return res.status(400).json({
      error: `Cannot sort by ${sortBy}. Use: ${allowedColumns.join(', ')}`,
    });
  }

  // 2. Check if order is valid
  if (order && !allowedOrders.includes(order.toUpperCase())) {
    return res.status(400).json({ error: "Order must be 'ASC' or 'DESC'" });
  }

  next(); // Everything is fine, move to the controller!
};
module.exports = validateProductSort;
