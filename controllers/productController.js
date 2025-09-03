const productModel = require('../models/productModel');

exports.addProduct = async (req, res) => {
    try{
        const {productName, price, quantity, description} = req.body;

        // Check if product already exists
        const prodductExists = await productModel.findOne({productName});
        if (prodductExists){
            res.status(400).json({
                message: `${productName} aleady in the database, please update the quantity instead`
            })
        }

        const product = await productModel.create({
            productName, 
            price, 
            quantity, 
            description
        });

        res.status(201).json({
            message: "Product added successfully",
            data: product
        });
    }catch(error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getAllProducts = async (req, res) => {
    try{
        const allProducts = await productModel.find();

        res.status(200).json({
            message: "All products in stock",
            data: allProducts
        });
    }catch (error){
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getOneProduct = async (req, res) => {
    try {
        const {id} = req.params
        const oneProduct = await productModel.findById(id);

        res.status(200).json({
            data: oneProduct
        })
    }catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};