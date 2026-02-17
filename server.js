import dotenv from "dotenv";
dotenv.config();
import http from "http";
import { initSocket } from "./socket.js";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoute from "./routes/user.route.js";
import productRoute from "./routes/product.route.js";
import categoryRoute from "./routes/category.route.js";
import cartRoute from "./routes/cart.route.js";
import contactusRoute from "./routes/contactus.route.js";
import orderRoute from "./routes/order.route.js";
import paymentRoute from "./routes/payment.route.js";
import { handleWebhookController } from "./controllers/webhook.Controller.js";
import shippingRoute from "./routes/shipping.route.js";
import { loadAdminId } from "./adminIdCache.js";
import saleAnalytics from "./routes/salesAnalytics.route.js";
const app = express();
const server = http.createServer(app);
const io = initSocket(server);

app.use(cors({ origin: "http://localhost:5173" }));

app.post(
  "/api/v1/webhooks/handleWebhook",
  express.raw({ type: "application/json" }),
  handleWebhookController,
);

app.use(express.json());
app.use("/api/v1/user", userRoute);
app.use("/api/v1/products", productRoute);
app.use("/api/v1/category", categoryRoute);
app.use("/api/v1/cart", cartRoute);
app.use("/api/v1/contact-us", contactusRoute);
app.use("/api/v1/orders", orderRoute);
app.use("/api/v1/payment", paymentRoute);
app.use("/api/v1/shipping", shippingRoute);
app.use("/api/v1/sales", saleAnalytics);
const port = process.env.PORT;
const MONGOURL = process.env.MONGO_URL;

mongoose
  .connect(MONGOURL)
  .then(async () => {
    console.log("Database Connected Successfully!");
    await loadAdminId();
    server.listen(port, () => {
      console.log(`App is running on port ${port}`);
    });
  })
  .catch((error) => {
    console.log(error.message);
  });
