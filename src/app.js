const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Product Management API is running"
    });
});

app.use("/api/v1", productRoutes);

module.exports = app;