import {
  fetchOrderStatus,
  createOrder,
  getAllOrders,
  getOrderDetail,
  mergeOrder,
  updateOrder,
  deleteOrder,
} from "../services/order.service.js";

export const getOrderStatus = async (req, res) => {
  const { sessionId } = req.params;

  try {
    const orderData = await fetchOrderStatus(sessionId);
    if (orderData.message) {
      return res.status(404).json({ message: orderData.message });
    }

    res.status(200).json({ message: "Your Order", orderData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const createOrderController = async (req, res) => {
  try {
    const { items, userId, shippingAdress, paymentMethod, cartId } = req.body;
    const data = {
      items,
      userId,
      shippingAdress,
      paymentMethod,
      cartId,
    };
    const order = await createOrder(data);

    res.status(201).json({
      message: "Order Created Successfully",
      order,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const getAllOrdersController = async (req, res) => {
  try {
    const { page = 1, isPaid, isDelivered, orderStatus } = req.query;
    const limit = 15;
    const data = {
      page: Number(page),
      limit,
      isPaid,
      isDelivered,
      orderStatus,
    };

    const orders = await getAllOrders(data);

    res.status(200).json({
      message: "All Orders",
      orders: orders.allOrders,
      totalItems: orders.totalItems,
      totalPages: orders.totalPages,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const orderDetailController = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await getOrderDetail(id);
    if (order?.message) {
      return res.status(404).json({ message: order.message });
    }
    res.status(200).json({
      message: "Order Detail",
      order,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const mergeOrderController = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const orderIds = Array.isArray(req.body.orderIds) ? req.body.orderIds : [];
    const data = {
      userId,
      orderIds,
    };
    const orders = await mergeOrder(data);
    return res.status(200).json({
      message: "Orders merged successfully",
      orders,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
export const updateOrderController = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;
    const orderId = req.params.id;
    const data = { orderId, orderStatus, paymentStatus };
    const updatedOrder = await updateOrder(data);
    console.log(updatedOrder);

    if (updatedOrder?.message) {
      return res.status(404).json({ message: updatedOrder.message });
    }
    res
      .status(200)
      .json({ message: "Order Updated Successfully!", updatedOrder });
  } catch (error) {
    console.error("Failed To update order", error);
    res.status(500).json({ message: error.message });
  }
};

export const deleteOrderController = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedOrder = await deleteOrder(id);
    if (deletedOrder?.message) {
      return res.status(404).json({ message: deletedOrder.message });
    }
    res
      .status(200)
      .json({ message: "Order Deleted Successfully!", deletedOrder });
  } catch (error) {
    console.error("Failed To delete order", error);
    res.status(500).json({ message: error.message });
  }
};
