import Order from "../model/order.js";
import User from "../model/userSchema.js";
import Product from "../model/products.js";

export const get_Kpi_Summary = async (data) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();
    const revenue = await Order.aggregate([
      { $match: { paymentStatus: "paid" } },
      { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } },
    ]);
    const totalRevenue = revenue[0]?.totalRevenue || 0;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const pendingOrders = await Order.countDocuments({ status: "Pending" });

    return {
      totalUsers,
      totalOrders,
      totalRevenue,
      avgOrderValue,
      pendingOrders,
    };
  } catch (error) {
    throw error;
  }
};
