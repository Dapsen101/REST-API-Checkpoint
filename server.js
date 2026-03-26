// const express = require('express');
// const app = express();
// require('dotenv').config();

// // middleware to read JSON
// app.use(express.json());

// // import routes
// const userRoutes = require('./routes/userRoutes');

// // connect routes
// app.use('/api/users', userRoutes);

// // server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


const express = require('express');
const mongoose = require('mongoose');
const app = express();
require('dotenv').config();

// middleware
app.use(express.json());

// routes
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// PORT
const PORT = process.env.PORT || 5000;

// CONNECT TO MONGODB FIRST
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB!");

    // START SERVER ONLY AFTER CONNECTION
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });