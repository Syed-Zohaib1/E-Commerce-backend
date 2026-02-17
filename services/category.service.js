import Category from "../model/category.js";

export const addCategory = async (data) => {
  try {
    const { name, slug } = data;
    const exists = await Category.findOne({ slug: slug });
    if (exists) {
      return { message: "Category Already Exists!" };
    }
    const newCategory = await Category.create({
      name: name,
      slug: slug,
    });
    return newCategory;
  } catch (error) {
    throw error;
  }
};

export const getHomeCategories = async () => {
  try {
    const category = await Category.aggregate([
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "categoryId",
          as: "products",
        },
      },
      {
        $addFields: {
          products: {
            $map: {
              input: "$products",
              as: "product",
              in: {
                _id: "$$product._id",
                name: "$$product.name",
                price: "$$product.price",
                stock: "$$product.stock",
                description: "$$product.description",
                images: ["$$product.images"],
                categoryId: {
                  _id: "$_id",
                  name: "$name",
                  slug: "$slug",
                },
              },
            },
          },
        },
      },
      {
        $project: {
          _id: 1,
          name: 1,
          slug: 1,
          products: 1,
        },
      },
    ]);
    return category;
  } catch (error) {
    console.error("Aggregation Error:", error);
    throw error;
  }
};
