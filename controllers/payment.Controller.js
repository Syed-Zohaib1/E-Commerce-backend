import { createCheckoutSession } from "../services/payment.service.js";
import Order from "../model/order.js";
import shippingSetting from "../model/shippingSetting.js";
export const createCheckout = async (req, res) => {
  try {
    const { items, userId, shippingAdress } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "No items provided" });
    }
    if (
      !shippingAdress ||
      !shippingAdress.fullAdress ||
      !shippingAdress.country ||
      !shippingAdress.city ||
      !shippingAdress.phone
    ) {
      return res
        .status(400)
        .json({ message: "Complete shipping address is required" });
    }
    const cartAmount = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    const shippingSettingsInfo = await shippingSetting.findOne();
    if (!shippingSettingsInfo) throw new Error("Shipping settings not found");
    const { baseFee, freeShippingThreshold } = shippingSettingsInfo;
    const shippingFee = cartAmount > freeShippingThreshold ? 0 : baseFee;
    const totalAmount = cartAmount + shippingFee;
    const order = await Order.create({
      userId: userId || null,
      items,
      totalProductPrice: cartAmount,
      totalAmount,
      shippingFee,
      paymentStatus: "unpaid",
      paymentMethod: "bank_transfer",
      orderStatus: "confirmed",
      shippingAdress,
    });
    const session = await createCheckoutSession({ items, orderId: order._id });
    res.json({
      message: "Order Created",
      order,
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
