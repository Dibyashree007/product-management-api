const express = require("express");

const {
    createProduct,
    getProducts,
    getProductById
} = require("../controllers/productController");

const {
    createProductValidation
} = require("../validations/productValidation");

const validationMiddleware = require("../middleware/validationMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post(
    "/products",
    upload.single("image"),
    createProductValidation,
    validationMiddleware,
    createProduct
);

router.get(
    "/products",
    getProducts
);

router.get(
    "/products/:id",
    getProductById
);

module.exports = router;