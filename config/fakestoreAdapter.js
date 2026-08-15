
const axios = require('axios');

baseURL="https://fakestoreapi.com";

const apiClient = axios.create({
    baseURL: baseURL,
    timeout:5000,
    headers:{
        'Content-Type':'application/json',
    }
})


//get all products

exports.getAllProducts = async (req,res) => {
    try{
        const response = await apiClient.get('/products');
        res.json(response.data);
    }catch(error){
        console.error('Error fetching products:', error.message);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
}


//get single product   
exports.getSingleProducts = async (req,res) => {
    try{
        const { id } = req.params;
        const response = await apiClient.get(`/products/${id}`);
        res.json(response.data);
    }catch(error){
        res.status(500).json({ error: 'Failed to fetch product' });
    }
} 
