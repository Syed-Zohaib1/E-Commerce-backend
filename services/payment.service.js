import Stripe from "stripe";
import { v4 as uuidv4 } from "uuid";
const stripe = new Stripe(process.env.STRIPE_SECRET);
import PaymentSession from "../model/paymentSession.js";

export const createCheckoutSession = async ({ items, orderId }) => {
  try {
    const metadataItems = JSON.stringify(items);

    // Create PaymentSession in DB
    const sessionId = uuidv4();
    const paymentSession = await PaymentSession.create({
      sessionId,
      orderId,
      paymentGateway: "stripe",
      status: "pending",
    });

    const line_items = items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    //  Create Stripe session
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items,
      success_url: `http://localhost:5173/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `http://localhost:5173/checkout`,
      metadata: {
        items: metadataItems,
        paymentSessionId: sessionId,
      },
    });

    paymentSession.providerSessionId = stripeSession.id;
    paymentSession.redirectUrl = stripeSession.url;
    await paymentSession.save();

    return stripeSession;
  } catch (error) {
    console.error("Stripe session creation error:", error);
    throw error;
  }
};
