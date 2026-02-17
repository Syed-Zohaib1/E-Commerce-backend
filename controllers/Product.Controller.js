import { getAllProducts, addProduct } from "../services/product.service.js";
import cloudinary from "../utils/cloudinary.js";
import fs from "fs";

const allProductsController = async (req, res) => {
  try {
    const result = await getAllProducts();
    if (!result.length) {
      return res.status(200).json({
        success: true,
        message: "No products found.",
        products: [],
      });
    }
    res.status(200).json({
      status: true,
      result,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const addProductController = async (req, res) => {
  try {
    const { name, description, stock, price, categoryId } = req.body;

    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one image is required" });
    }

    const imageURLs = [];

    for (const file of req.files) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "product" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        stream.end(file.buffer);
      });

      imageURLs.push(uploadResult.secure_url);
    }

    const data = {
      name,
      description,
      stock,
      price,
      categoryId,
      images: imageURLs,
    };

    const result = await addProduct(data);

    res.status(201).json({
      success: true,
      message: "Product Added!",
      result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to add product!",
      error: error.message,
    });
  }
};

export { allProductsController, addProductController };
