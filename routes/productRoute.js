
const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const {
  createProduct,
  getProducts,
  sellProduct,
  getSingleProduct
} = require('../controllers/productController');


module.exports = router;

// --------------------------------------------
// To allow Admin to CREATE
router.post('/', auth, role('admin'), createProduct);

// Everyone logged in can VIEW
router.get('/', auth, getProducts);


//To get a product
router.get('/:id',auth,getSingleProduct)

// To allow Sales to sell
router.patch('/:id/sell', auth, role('sales'),sellProduct);