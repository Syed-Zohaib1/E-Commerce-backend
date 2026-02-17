import Product from "../model/products.js";

const getAllProducts = async () => {
  try {
    const products = await Product.find();
    if (products.length === 0) {
      return { message: "Failed To Fetch Products!" };
    }
    return products;
  } catch (error) {
    throw error;
  }
};

const addProduct = async (data) => {
  try {
    const { name, description, stock, price, categoryId, images } = data;
    const newProduct = await Product.create({
      name,
      description,
      price,
      stock,
      categoryId,
      images,
    });
    const populatedProduct = await Product.findById(newProduct._id).populate(
      "categoryId",
      "name slug"
    );
    return populatedProduct;
  } catch (error) {
    throw error;
  }
};

export { getAllProducts, addProduct };
