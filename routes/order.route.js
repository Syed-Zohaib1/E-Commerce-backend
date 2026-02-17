import express from "express";
import {
  getOrderStatus,
  createOrderController,
  getAllOrdersController,
  orderDetailController,
  mergeOrderController,
  updateOrderController,
  deleteOrderController,
} from "../controllers/order.Controller.js";
import { authenticate } from "../middleware/authentication.js";
import { authorizeAdmin } from "../middleware/authorization.js";
const router = express.Router();
router.get("/allOrders", getAllOrdersController);
router.get("/orderDetail/:id", orderDetailController);
router.get("/order-status/:sessionId", getOrderStatus);
router.post("/createOrder", createOrderController);
router.post("/mergeOrder", authenticate, mergeOrderController);
router.patch(
  "/updateOrder/:id",
  authenticate,
  authorizeAdmin,
  updateOrderController
);
router.delete(
  "/delete/:id",
  authenticate,
  authorizeAdmin,
  deleteOrderController
);

export default router;
