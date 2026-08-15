
const fakeStoreController = require('../controllers/fakestoreController');

const express = require('express');
const router = express.Router();


router.get('/products', fakeStoreController.getAllProducts);
router.get('/products/:id', fakeStoreController.getSingleProducts);

module.exports = router;