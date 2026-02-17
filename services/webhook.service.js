import Stripe from "stripe";
import PaymentSession from "../model/paymentSession.js";
import Payment from "../model/paymentSchema.js";
import Order from "../model/order.js";
import Cart from "../model/cart.js";
import Notification from "../model/notificationSchema.js";
import { getIo } from "../socket.js";
import { getAdminId } from "../adminIdCache.js";
const stripe = new Stripe(process.env.STRIPE_SECRET);

export const handleWebhook = async (req) => {
  let event;
  const sig = req.headers["stripe-signature"];

  // Verify signature
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error) {
    console.error("Invalid webhook signature:", error.message);
    throw new Error(`Invalid signature: ${error.message}`);
  }

  const data = event.data.object;

  // Handle event types
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
      await handlePaymentSuccess(data);
      break;

    case "checkout.session.async_payment_failed":
    case "payment_intent.payment_failed":
      await handlePaymentFailure(data);
      break;

    default:
      console.log(`Unhandled event: ${event.type}`);
      break;
  }

  return event;
};

// Payment success handler
const handlePaymentSuccess = async (session) => {
  const internalSessionId = session.metadata?.paymentSessionId;
  if (!internalSessionId) return;
  try {
    const paymentSession = await PaymentSession.findOne({
      sessionId: internalSessionId,
    });

    if (!paymentSession) {
      console.log("PaymentSession not found");
      return;
    }

    paymentSession.status = "paid";
    paymentSession.providerSessionId = session.id;
    await paymentSession.save();

    await Payment.findOneAndUpdate(
      { transactionId: session.payment_intent },
      {
        orderId: paymentSession.orderId,
        amount: session.amount_total / 100,
        provider: "stripe",
        transactionId: session.payment_intent,
        status: "success",
        paidAt: new Date(),
      },
      { upsert: true },
    );

    const order = await Order.findByIdAndUpdate(
      paymentSession.orderId,
      {
        orderStatus: "confirmed",
        paymentStatus: "paid",
        isPaid: true,
        paidAt: new Date(),
        transactionId: session.payment_intent,
        paymentProvider: "stripe",
      },
      { new: true },
    );

    const notification = await Notification.create({
      orderId: order._id,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
    });
    const io = getIo();
    const adminId = getAdminId();
    io.to(`admin:${adminId}`).emit("new-order", notification);

    console.log("Payment successful — Order marked PAID");
    console.log("Order userId:", order?.userId);

    if (order?.userId) {
      await Cart.findOneAndUpdate(
        { userId: order.userId },
        { $set: { items: [] } },
      );
      console.log(`Cart cleared for user ${order.userId}`);
    }
  } catch (error) {
    console.error("Error processing webhook:", error);
  }
};

// Payment failure handler
const handlePaymentFailure = async (session) => {
  const internalSessionId = session.metadata?.paymentSessionId;
  if (!internalSessionId) return;
  try {
    const paymentSession = await PaymentSession.findOne({
      sessionId: internalSessionId,
    });

    if (!paymentSession) return;

    paymentSession.status = "failed";
    await paymentSession.save();

    await Payment.findOneAndUpdate(
      { transactionId: session.payment_intent || session.id },
      {
        orderId: paymentSession.orderId,
        provider: "stripe",
        status: "failed",
        paidAt: null,
      },
      { upsert: true },
    );

    await Order.findByIdAndUpdate(paymentSession.orderId, {
      orderStatus: "cancelled",
    });

    console.log("Payment FAILED — Order marked FAILED");
  } catch (error) {
    console.error("Error processing webhook:", error);
  }
};
