const productService = require("../services/productService");

const createProduct = async (req, res, next) => {
    try {
        const productData = {
            ...req.body,
            image: req.file ? req.file.filename : null
        };

        const product = await productService.createProduct(productData);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });
    } catch (error) {
        next(error);
    }
};

const getProducts = async (req, res, next) => {
    try {
        const {
            page = 1,
            limit = 10,
            category,
            search,
            sortBy = "createdAt",
            sortOrder = "desc"
        } = req.query;

        const result = await productService.getProducts({
            page: Number(page),
            limit: Number(limit),
            category,
            search,
            sortBy,
            sortOrder
        });

        res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const getProductById = async (req, res, next) => {
    try {
        const product = await productService.getProductById(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            data: product
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProductById
};