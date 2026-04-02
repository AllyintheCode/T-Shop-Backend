const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Product = require('../models/Product');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

// Verify User Middleware
const verifyUser = (req, res, next) => {
  const authHeader = req.headers.token;
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) return res.status(403).json('Token is not valid!');
      req.user = user;
      next();
    });
  } else {
    return res.status(401).json("You are not authenticated!");
  }
};

// TOGGLE WISHLIST PRODUCT
router.post('/wishlist/:productId', verifyUser, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const productId = req.params.productId;
    
    if (!user) return res.status(404).json("User not found");

    if (user.wishlist.includes(productId)) {
      // Remove from wishlist
      await user.updateOne({ $pull: { wishlist: productId } });
      res.status(200).json("Product removed from wishlist");
    } else {
      // Add to wishlist
      await user.updateOne({ $push: { wishlist: productId } });
      res.status(200).json("Product added to wishlist");
    }
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET USER WISHLIST
router.get('/wishlist', verifyUser, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('wishlist');
    res.status(200).json(user.wishlist);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Verify Admin Middleware
const verifyAdmin = (req, res, next) => {
  verifyUser(req, res, () => {
    if (req.user.isAdmin) {
      next();
    } else {
      res.status(403).json("You are not allowed to do that!");
    }
  });
};

// GET ALL USERS (Admin Only)
router.get('/', verifyAdmin, async (req, res) => {
  try {
    const users = await User.find().select("-password"); // Hide passwords
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

// CHANGE USER ROLE (Admin Only)
router.put('/:id/role', verifyAdmin, async (req, res) => {
  try {
    const userToUpdate = await User.findById(req.params.id);
    if (!userToUpdate) return res.status(404).json("User not found");

    userToUpdate.isAdmin = !userToUpdate.isAdmin;
    const updatedUser = await userToUpdate.save();

    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
