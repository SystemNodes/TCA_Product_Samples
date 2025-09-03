const express = require('express');
const { 
    addProduct, 
    getAllProducts, 
    getOneProduct
} = require('../controllers/productController');

const router = express.Router();

router.post('/product', addProduct);
router.get('/product', getAllProducts);
router.get('/product/:id', getOneProduct);

module.exports = router