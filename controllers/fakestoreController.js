
const apiAdapter = require("../config/fakestoreAdapter");

//get all products
exports.getAllProducts = async (req, res) => {
    await apiAdapter.getAllProducts(req, res);
};

//get single product
exports.getSingleProducts = async (req, res) => {
    await apiAdapter.getSingleProducts(req, res);
};