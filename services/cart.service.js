import mongoose from "mongoose";
import Cart from "../model/cart.js";
import CartAnalytics from "../model/cartAnalytics.js";
export const getCart = async (userId) => {
  try {
    const cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart) {
      return { cartId: null, products: [] };
    }

    return {
      cartId: cart._id,
      products: cart.items.map((item) => ({
        _id: item.productId._id,
        name: item.productId.name,
        price: item.price,
        stock: item.productId.stock,
        quantity: item.quantity,
        image: item.productId.images?.[0] || null,
      })),
    };
  } catch (error) {
    throw error;
  }
};
export const addToCart = async (data) => {
  try {
    const { productId, price, existedUser, quantity } = data;
    if (!existedUser) {
      return { message: "existedUser is required for addToCart" };
    }
    const existedCart = await Cart.findOne({ userId: existedUser });
    if (!existedCart) {
      return { message: "Cart not found for this user" };
    }

    existedCart.items.push({ productId, price, quantity });
    await existedCart.save();

    return existedCart;
  } catch (error) {
    throw error;
  }
};

export const cartAnalytics = async (analyticData) => {
  try {
    const { productId, existedUser } = analyticData;
    const fieldToInc = existedUser ? "userCount" : "guestCount";

    // Single atomic operation
    const updatedAnalytics = await CartAnalytics.findOneAndUpdate(
      { productId },
      {
        $inc: { [fieldToInc]: 1, totalCount: 1 },
        $setOnInsert: { productId }, //This ensures that if this product doesn’t exist in the collection yet,
        // MongoDB will create a new document with that productId.
      },
      {
        new: true, // return updated doc
        upsert: true, // create if doesn't exist
      }
    );

    return updatedAnalytics;
  } catch (error) {
    console.error("Error in cartAnalytics:", error);
    throw error;
  }
};

export const updateCartItems = async (data) => {
  try {
    const { cartId, productId, quantity } = data;
    const cart = await Cart.findOneAndUpdate(
      {
        _id: cartId,
        "items.productId": new mongoose.Types.ObjectId(productId),
      },
      { $set: { "items.$.quantity": quantity } },
      { new: true }
    ).populate("items.productId");

    if (!cart) {
      console.log("Cart or product not found");
      return { message: "Cart or product not found" };
    }

    return {
      cartId: cart._id,
      products: cart.items.map((item) => ({
        _id: item.productId._id,
        name: item.productId.name,
        price: item.price,
        stock: item.productId.stock,
        quantity: item.quantity,
        image: item.productId.images?.[0] || null,
      })),
    };
  } catch (error) {
    console.error("Error updating cart item:", error);
    throw error;
  }
};

export const removeCartItem = async ({ cartId, productId }) => {
  try {
    if (!cartId || cartId === "null") {
      return { message: "Cannot delete the cart" };
    }
    const cart = await Cart.findById(cartId).populate("items.productId");

    if (!cart) {
      // No cart exists for this user
      return { message: "Cart not found" };
    }

    // Check if product exists in cart
    const itemExists = cart.items.some(
      (item) => item.productId._id.toString() === productId
    );

    if (!itemExists) {
      return { message: "Product not found in cart or already removed" };
    }

    // Remove the item
    cart.items = cart.items.filter(
      (item) => item.productId._id.toString() !== productId
    );

    await cart.save();

    return { message: "Deleted Successfully!" };
  } catch (error) {
    console.error("Error deleting cart item:", error);
    throw error;
  }
};

export const mergeCartService = async ({ existedUser, cartProducts }) => {
  try {
    const cart = await Cart.findOne({ userId: existedUser }).populate(
      "items.productId"
    );
    if (!cart) throw new Error("Cart not found");
    if (
      !cartProducts ||
      !cartProducts.items ||
      cartProducts.items.length === 0
    ) {
      return {
        cartId: cart._id,
        products: cart.items.map((i) => ({
          _id: i.productId._id,
          name: i.productId.name,
          price: i.price,
          stock: i.productId.stock,
          image: i.productId.images?.[0] || null,
          quantity: i.quantity,
        })),
      };
    }

    const existingIds = new Set(
      cart.items.map((i) => i.productId._id.toString())
    );

    for (const guestItem of cartProducts.items) {
      if (!existingIds.has(guestItem.productId)) {
        cart.items.push({
          productId: guestItem.productId,
          price: guestItem.price,
          quantity: guestItem.quantity,
        });
      }
    }
    await cart.save();
    await cart.populate("items.productId");

    return {
      cartId: cart._id,
      products: cart.items.map((i) => ({
        _id: i.productId._id,
        name: i.productId.name,
        price: i.price,
        stock: i.productId.stock,
        image: i.productId.images?.[0],
        quantity: i.quantity,
      })),
    };
  } catch (error) {
    throw error;
  }
};
