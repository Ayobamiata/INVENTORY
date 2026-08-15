
const upload = require('../middleware/cloudinary');

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController.js')

const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const {
  createProduct,
  getProducts,
  sellProduct,
  getSingleProduct
} = require('../controllers/productController');



// --------------------------------------------
// To allow Admin to CREATE
router.post('/', auth, role('admin'), createProduct);

// Everyone logged in can VIEW
router.get('/', auth, getProducts);


//To get a product
router.get('/:id',auth,getSingleProduct)

// To allow Sales to sell
router.patch('/:id/sell', auth, role('sales'),sellProduct);
// router.patch('/:id/upload',productController.updateProductImage)

router.patch('/:id/upload',upload.single('Imageurl'),productController.updateProductImage);

router.post('/createproductwithemail', upload.single('Imageurl'),productController.createProductwithEmail);


module.exports = router;


