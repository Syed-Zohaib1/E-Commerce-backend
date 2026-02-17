import PaymentSession from "../model/paymentSession.js";
import Order from "../model/order.js";
import shippingSetting from "../model/shippingSetting.js";
import Notification from "../model/notificationSchema.js";
import { getIo } from "../socket.js";
import { getAdminId } from "../adminIdCache.js";
export const fetchOrderStatus = async (sessionId) => {
  try {
    const paymentSession = await PaymentSession.findOne({
      providerSessionId: sessionId,
    });

    if (!paymentSession) {
      return { message: "Payment session not found" };
    }

    const order = await Order.findById(paymentSession.orderId);
    if (!order) {
      return { message: "Order not found" };
    }

    return {
      paymentStatus: order.paymentStatus,
      orderId: order._id,
      orderStatus: order.orderStatus,
      items: order.items,
      shippingAdress: order.shippingAdress,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
    };
  } catch (error) {
    console.error("fetchOrderStatus Error:", error);
    throw error;
  }
};

export const createOrder = async (data) => {
  try {
    const { items, userId, shippingAdress, paymentMethod, cartId } = data;
    const totalAmount = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    const shippingSettingsInfo = await shippingSetting.findOne();
    if (!shippingSettingsInfo) throw new Error("Shipping settings not found");
    const { baseFee, freeShippingThreshold } = shippingSettingsInfo;
    const shippingFee = totalAmount > freeShippingThreshold ? 0 : baseFee;

    const grandTotal = totalAmount + shippingFee;
    const newOrder = await Order.create({
      userId: userId || null,
      totalProductPrice: totalAmount,
      items,
      totalAmount: grandTotal,
      paymentStatus: "unpaid",
      paymentMethod: paymentMethod,
      orderStatus: "confirmed",
      shippingAdress,
      shippingFee,
      cartId: cartId || null,
    });

    const notification = await Notification.create({
      orderId: newOrder._id,
      totalAmount: newOrder.totalAmount,
      paymentMethod: newOrder.paymentMethod,
    });

    const io = getIo();
    const adminId = getAdminId();
    io.to(`admin:${adminId}`).emit("new-order", notification);
    return newOrder;
  } catch (error) {
    console.error("Failed To Create Order:", error);
    throw error;
  }
};

export const getAllOrders = async (data) => {
  try {
    const { page, limit, isPaid, isDelivered, orderStatus } = data;
    const skip = (page - 1) * limit;
    let query = {};

    if (isPaid !== undefined) {
      query.isPaid = isPaid === "true";
    }
    if (isDelivered !== undefined) {
      query.isDelivered = isDelivered === "true";
    }
    if (orderStatus) {
      query.orderStatus = orderStatus;
    }

    const totalItems = await Order.countDocuments(query);
    const totalPages = Math.ceil(totalItems / limit);
    const allOrders = await Order.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    if (!allOrders || allOrders.length === 0) {
      return { orders: [], totalItems: 0, totalPages: 0 };
    }
    return { allOrders, totalItems, totalPages };
  } catch (error) {
    console.error("Failed To get orders", error);
    throw error;
  }
};

export const getOrderDetail = async (id) => {
  try {
    const order = await Order.findById(id);
    if (!order) {
      return { message: "Order detail not found!" };
    }
    return order;
  } catch (error) {
    console.error("Failed To get order detail", error);
    throw error;
  }
};

export const mergeOrder = async (data) => {
  try {
    const { userId, orderIds } = data;

    if (Array.isArray(orderIds) && orderIds.length > 0) {
      await Order.updateMany(
        {
          _id: { $in: orderIds },
          userId: null,
        },
        {
          $set: { userId },
        },
      );
    }
    const orders = await Order.find({ userId }).sort({ createdAt: -1 }).lean();
    return orders;
  } catch (error) {
    throw error;
  }
};

export const updateOrder = async (data) => {
  try {
    const { orderId, orderStatus, paymentStatus } = data;
    const updateData = {};

    if (orderStatus) {
      updateData.orderStatus = orderStatus;
    }

    if (paymentStatus) {
      updateData.paymentStatus = paymentStatus;
      if (paymentStatus.toLowerCase() === "paid") {
        updateData.isPaid = true;
      }
    }

    const updatedOrder = await Order.findByIdAndUpdate(orderId, updateData, {
      new: true,
    });

    if (!updatedOrder) {
      throw new Error("Order not found!");
    }

    return updatedOrder;
  } catch (error) {
    console.error("Failed to Update Order", error);
    throw error;
  }
};

export const deleteOrder = async (id) => {
  try {
    const orderDeleted = await Order.findByIdAndDelete(id);
    if (!orderDeleted) {
      throw new Error("Order not found!");
    }
    return orderDeleted;
  } catch (error) {
    console.error("Failed to Delete Order", error);
    throw error;
  }
};
