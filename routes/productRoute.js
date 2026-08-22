
// const upload = require('../middleware/cloudinary');

// const express = require('express');
// const router = express.Router();
// const productController = require('../controllers/productController.js')

// const auth = require('../middleware/authMiddleware');
// const role = require('../middleware/roleMiddleware');

// const {
//   createProduct,
//   getProducts,
//   sellProduct,
//   getSingleProduct
// } = require('../controllers/productController');



// // --------------------------------------------
// // To allow Admin to CREATE
// router.post('/', auth, role('admin'), createProduct);

// // Everyone logged in can VIEW
// router.get('/', auth, getProducts);


// //To get a product
// router.get('/:id',auth,getSingleProduct)

// // To allow Sales to sell
// router.patch('/:id/sell', auth, role('sales'),sellProduct);
// // router.patch('/:id/upload',productController.updateProductImage)

// router.patch('/:id/upload',upload.single('Imageurl'),productController.updateProductImage);

// router.post('/createproductwithemail', upload.single('Imageurl'),productController.createProductwithEmail);


// module.exports = router;


const upload = require('../middleware/cloudinary');

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController.js');

const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const {
  createProduct,
  getProducts,
  sellProduct,
  getSingleProduct
} = require('../controllers/productController');


/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Inventory product operations
 */


/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Product created successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */
router.post('/', auth, role('admin'), createProduct);


/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of products
 *       401:
 *         description: Unauthorized
 */
router.get('/', auth, getProducts);


/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get a single product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Product details
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found
 */
router.get('/:id', auth, getSingleProduct);


/**
 * @swagger
 * /api/products/{id}/sell:
 *   patch:
 *     summary: Sell a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Product sold successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Sales access required
 */
router.patch('/:id/sell', auth, role('sales'), sellProduct);


/**
 * @swagger
 * /api/products/{id}/upload:
 *   patch:
 *     summary: Upload a product image
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               Imageurl:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Product image uploaded successfully
 *       401:
 *         description: Unauthorized
 */

router.patch(
  '/:id/upload',
  auth,
  upload.single('Imageurl'),
  productController.updateProductImage
);


/**
 * @swagger
 * /api/products/createproductwithemail:
 *   post:
 *     summary: Create a product with email notification
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               Imageurl:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Product created successfully
 */
router.post(
  '/createproductwithemail',
  upload.single('Imageurl'),
  productController.createProductwithEmail
);


module.exports = router;