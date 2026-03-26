// Import express
const express = require('express');
const router = express.Router();

// Import mongoose (for ID validation)
const mongoose = require('mongoose');

// Import User model
const User = require('../models/User');


/*
========================================
CREATE A NEW USER
POST /api/users
========================================
*/
router.post('/', async (req, res) => {
  try {
    const user = new User(req.body); // create new user from request body
    const savedUser = await user.save(); // save to DB
    res.status(201).send(savedUser); // send response
  } catch (err) {
    res.status(500).send(err.message);
  }
});


/*
========================================
GET ALL USERS
GET /api/users
========================================
*/
router.get('/', async (req, res) => {
  try {
    const users = await User.find(); // fetch all users
    res.send(users);
  } catch (err) {
    res.status(500).send(err.message);
  }
});


/*
========================================
GET SINGLE USER BY ID
GET /api/users/:id
========================================
*/
router.get('/:id', async (req, res) => {
  try {
    // Check if ID is valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).send("Invalid user ID");
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).send("User not found");
    }

    res.send(user);
  } catch (err) {
    res.status(500).send(err.message);
  }
});


/*
========================================
UPDATE USER BY ID
PUT /api/users/:id
========================================
*/
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).send("Invalid user ID");
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // return updated document
    );

    if (!updatedUser) {
      return res.status(404).send("User not found");
    }

    res.send(updatedUser);
  } catch (err) {
    res.status(500).send(err.message);
  }
});


/*
========================================
DELETE USER BY ID
DELETE /api/users/:id
========================================
*/
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).send("Invalid user ID");
    }

    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).send("User not found");
    }

    res.send("User deleted successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});


module.exports = router;