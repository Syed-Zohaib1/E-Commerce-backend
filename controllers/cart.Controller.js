import {
  cartAnalytics,
  addToCart,
  getCart,
  updateCartItems,
  removeCartItem,
} from "../services/cart.service.js";

export const getCartController = async (req, res) => {
  try {
    const { userId } = req.body;
    const result = await getCart(userId);
    if (!result || result.products.length === 0) {
      return res.status(200).json({
        success: true,
        message: "Your cart is empty",
        result: { cartId: null, products: [] },
      });
    }
    res.status(200).json({ success: true, message: "Your Cart!", result });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const addToCartController = async (req, res) => {
  try {
    const { _id, price, existedUser } = req.body;
    const data = { productId: _id, price, existedUser, quantity: 1 };
    const analyticData = { productId: _id, existedUser };
    if (existedUser) {
      const [cartResult, analyticsResult] = await Promise.all([
        addToCart(data),
        cartAnalytics(analyticData),
      ]);
      if (cartResult?.message) {
        return res.status(400).json({ message: cartResult.message });
      }
      res.status(200).json({
        success: true,
        message: "Product added to cart",
        analytics: analyticsResult,
        cartResult: cartResult,
      });
    } else {
      const result = await cartAnalytics(analyticData);
      res.status(200).json({
        success: true,
        message: "Analytics updated (guest user)",
        result,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to add product to cart",
      error: error.message,
    });
  }
};

export const updateCartItemsController = async (req, res) => {
  try {
    const { cartId, productId } = req.params;
    const { quantity } = req.body;
    console.log("update body", req.body);

    if (quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const data = { cartId, productId, quantity };
    const result = await updateCartItems(data);
    console.log("item updated result", result);

    if (result?.message) {
      return res.status(400).json({ message: result.message });
    }

    res.status(200).json({
      success: true,
      message: "Quantity updated!",
      result,
    });
  } catch (error) {
    console.error("Error updating cart item:", error.message);
    if (error.message === "Cart or product not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
    res.status(500).json({
      success: false,
      message: "Failed to update cart item",
      error: error.message,
    });
  }
};

export const removeCartItemController = async (req, res) => {
  try {
    const { cartId, productId } = req.params;
    const data = { cartId, productId };
    const result = await removeCartItem(data);
    if (
      result.message === "Cannot delete the cart" ||
      result.message === "Product not found in cart or already removed" ||
      result.message === "Cart not found"
    ) {
      return res.status(400).json({ success: false, message: result.message });
    }
    res.status(200).json({
      success: true,
      message: "Product Item Deleted Successfully!",
      result,
    });
  } catch (error) {
    if (error.message === "Cart not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({
      success: false,
      message: "Failed to remove cart item",
      error: error.message,
    });
  }
};
