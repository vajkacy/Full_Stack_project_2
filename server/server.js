require('dotenv').config(); //load form env files
const db = require('./utils/db.js');
const express = require('express');
const cors = require('cors');
const app = express();

// app routers imports
const authRoutes = require('./routes/authRoutes.js');
const productRoutes = require('./routes/productRoutes.js');

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes

app.use('/auth', authRoutes);
app.use('/product', productRoutes);

db.sequelize
  .sync()
  .then(() => {
    console.log('Connection to database has been successful');
  })
  .catch(err => {
    console.error(`Can't connect to database: ${err}`);
  });

app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});
