
const Product = require('../models/productModel');
const cloudinary=require('../config/cloudinaryConfig')


const User=require('../models/userModel');
const sendEmail=require("../middleware/emailSender");


exports.createProductwithEmail=async (req,res) => {

  try {
    const {Name,Price,Quantity} = req.body;

    // const product=new Product ({name,price});
    const product = new Product({Name,Price,Quantity,Imageurl: req.file ? req.file.path : null});





    await product.save();

    //GET ALL ADMINS
    const admins=await User.find({role: "admin"});
    const adminEmails=admins.map(a =>a.email);

    //SEND EMAIL
    const subject="New Product Created";
    const message=`
      <h3>New Product Alert💃</h3>
      <p> A new Product has been created!</p>

      <ul>
        <li><strong>Name:</strong> ${product.Name}</li>
        <li><strong>Price:</strong> ${product.Price}</li>
        <li><strong>Quantity:</strong> ${product.Quantity}</li>

          
      </ul>`
    ;

    if (adminEmails.length >0) {
      await sendEmail(adminEmails, subject,message);
    }

    return res.status (201).json({
      message: "Product created with admins notified",
      product,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({message:error.message});
  }
};




//updateproductimage
exports.updateProductImage = async (req,res) =>{

  try {
    const productId =req.params.id;

    const product =await Product.findById(productId);

    if (!product) {
      return res.status(404).json({message:"Product not found!"});
    }
//delete old image if exists
    if (product.Imageurl) {
      const publicid = product.Imageurl.split('/').pop().split(".")[0];
      await cloudinary.uploader.destroy('products/${public}');
    }

    //save new image
    product.Imageurl=req.file.path;

    await product.save();
    res.status(200).json({
      message:"Image updated successfully",
      product,
    });
  }

  catch (error){
    res.status(500).json({message: error.message})
  }
};




// Admin, add product
exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

// For Everyone to view products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};


// ------------------------------------------------------------------
exports.sellProduct = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({ msg: 'Product not found' });
  }

  if (product.Quantity < quantity) {
    return res.status(400).json({ msg: 'Not enough stock' });
  }

  product.Quantity -= quantity;

  await product.save();

  res.json({ msg: 'Product sold', product });
};


// --------------------------A SINGLE PRODUCT-------------------------------------
exports.getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};