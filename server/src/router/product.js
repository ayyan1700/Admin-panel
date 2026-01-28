const express = require("express");
const { Product } = require("../model/products");
const { AuthMiddleware } = require("../middleware/auth");

const productRouter = express.Router();

// GET all products
productRouter.get("/getAllProducts", AuthMiddleware, async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).send({ message: "Product data fetched successfully", products });
  } catch (error) {
    res.status(500).send({ message: "Server Error", error: error.message });
  }
});

// GET single product
productRouter.get("/getProduct/:id", AuthMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) return res.status(404).send({ message: "Product not found" });

    res.status(200).send({ message: "Product fetched successfully", product });
  } catch (error) {
    res.status(400).send({ message: "BAD REQUEST", error: error.message });
  }
});

// ADD product
productRouter.post("/addProduct", AuthMiddleware, async (req, res) => {
  try {
    const { user } = req;
    const { name, description, price, category, imageUrl, inStock } = req.body;

    const product = new Product({
      name,
      description,
      price,
      category,
      imageUrl,
      inStock,
      userId: user._id,
    });

    await product.save();
    res.status(201).send({ message: "Product added successfully", product });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).send({ message: "Validation Error", errors: error.errors });
    }
    res.status(500).send({ message: "Server Error", error: error.message });
  }
});

// DELETE product
productRouter.delete("/deleteProduct/:id", AuthMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) return res.status(404).send({ message: "Product not found" });

    res.status(200).send({ message: "Product deleted successfully", product });
  } catch (error) {
    res.status(500).send({ message: "Server Error", error: error.message });
  }
});

// UPDATE product
productRouter.patch("/updateProduct/:id", AuthMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const product = await Product.findByIdAndUpdate(id, data, {
      new: true,           // return updated product
      runValidators: true, // validate schema on update
    });

    if (!product) return res.status(404).send({ message: "Product not found" });

    res.status(200).send({ message: "Product updated successfully", product });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).send({ message: "Validation Error", errors: error.errors });
    }
    res.status(500).send({ message: "Server Error", error: error.message });
  }
});

module.exports = { productRouter };
