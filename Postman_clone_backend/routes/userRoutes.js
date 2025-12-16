// In routes we define endpoints and map them to controller methods

// import express library
const express = require('express');
// import Router class and made its instance
const router = express.Router();
// import userController
const userController = require('../controllers/userController');

router.get('/users', userController.getAllUsers);
router.get('/users/:id', userController.getUserById);
router.post('/users', userController.createUser);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;
