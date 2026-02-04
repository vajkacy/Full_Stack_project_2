require('dotenv').config();

const { verify } = require('jsonwebtoken');

const validToken = (req, res, next) => {
  const accessToken = req.header('accessToken');

  if (!accessToken) {
    return res
      .status(401)
      .json({ message: 'Access denied. invalid token! ✋' });
  }

  try {
    const validToken = verify(accessToken, process.env.JWT_SECRET_KEY);
    req.user = validToken;
    next();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const isAdmin = (req, res, next) => {
  // We check the role property specifically
  if (req.user && req.user.role === 'admin') {
    // If they are an admin, we call next() to move to the next function
    next();
  } else {
    // If they aren't an admin, we send an error 🛑
    res.status(403).json({ message: 'Access denied. Admins only! ✋' });
  }
};

module.exports = { isAdmin, validToken };
