import slugify from "slugify";
import {
  addCategory,
  getHomeCategories,
} from "../services/category.service.js";

export const addCategoriesController = async (req, res) => {
  try {
    const { name } = req.body;
    const slug = slugify(name, { lower: true, strict: true });
    const data = { name, slug };
    const result = await addCategory(data);
    if (result?.message) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }
    res.status(201).json({
      success: true,
      message: "Category Added Successfully!",
      result,
    });
  } catch (error) {
    console.error("Add Category Error:", error);
    res.status(400).json({
      success: false,
      message: "Failed to add category!",
      message: error.message,
    });
  }
};

export const homeCategoryController = async (req, res) => {
  try {
    const result = await getHomeCategories();
    res
      .status(200)
      .json({ success: true, message: "Home Page Categories!", result });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
