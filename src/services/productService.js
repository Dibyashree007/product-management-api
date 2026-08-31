const Product = require("../models/productModel");

const createProduct = async (productData) => {
    const product = await Product.create(productData);

    return product;
};

// const getProducts = async ({
//     page = 1,
//     limit = 10,
//     category,
//     search,
//     sortBy = "createdAt",
//     sortOrder = "desc"
// }) => {
//     const filter = {
//         isActive: true
//     };

//     // Filtering by category
//     if (category) {
//         filter.category = category;
//     }

//     // Search by product name
//     if (search) {
//         filter.name = {
//             $regex: search,
//             $options: "i"
//         };
//     }

//     const skip = (page - 1) * limit;

//     const sort = {
//         [sortBy]: sortOrder === "asc" ? 1 : -1
//     };

//     const [products, total] = await Promise.all([
//         Product.find(filter)
//             .sort(sort)
//             .skip(skip)
//             .limit(limit),

//         Product.countDocuments(filter)
//     ]);

//     return {
//         products,
//         pagination: {
//             currentPage: page,
//             totalPages: Math.ceil(total / limit),
//             totalProducts: total,
//             limit
//         }
//     };
// };


const getProducts = async ({
    page = 1,
    limit = 10,
    category,
    search,
    sortBy = "createdAt",
    sortOrder = "desc"
}) => {
    const skip = (page - 1) * limit;

    const filter = {};

    if (category) {
        filter.category = category;
    }

    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } }
        ];
    }

    const sort = {
        [sortBy]: sortOrder === "asc" ? 1 : -1
    };

    const [products, total] = await Promise.all([
        Product.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit),

        Product.countDocuments(filter)
    ]);

    return {
        products,
        pagination: {
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalItems: total,
            itemsPerPage: limit
        }
    };
};

const getProductById = async (id) => {
    const product = await Product.findOne({
        _id: id,
        isActive: true
    });

    if (!product) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return product;
};

module.exports = {
    createProduct,
    getProducts,
    getProductById
};