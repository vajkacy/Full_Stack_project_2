const validateProductQuery = (req, res, next) => {
  const { page, size, sortBy, order } = req.query;

  // 1. Validate Pagination (Page and Size)
  if (
    page &&
    (isNaN(page) || Number(page) <= 0 || !Number.isInteger(Number(page)))
  ) {
    return res.status(400).json({ error: 'Page must be a positive integer.' });
  }

  if (
    size &&
    (isNaN(size) || Number(size) <= 0 || !Number.isInteger(Number(size)))
  ) {
    return res.status(400).json({ error: 'Size must be a positive integer.' });
  }

  // 2. Validate Sorting (Your existing code)
  const allowedColumns = ['price', 'rating', 'createdAt', 'name'];
  if (sortBy && !allowedColumns.includes(sortBy)) {
    return res
      .status(400)
      .json({ error: `Invalid sortBy. Use: ${allowedColumns.join(', ')}` });
  }

  const allowedOrders = ['ASC', 'DESC'];
  if (order && !allowedOrders.includes(order.toUpperCase())) {
    return res.status(400).json({ error: "Order must be 'ASC' or 'DESC'." });
  }

  next(); // Everything looks good!
};
module.exports = validateProductQuery;
