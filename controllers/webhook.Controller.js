import { handleWebhook } from "../services/webhook.service.js";

export const handleWebhookController = async (req, res) => {
  console.log("Webhook received at controller");
  console.log("Headers:", req.headers);

  try {
    const event = await handleWebhook(req);
    console.log("Webhook processed:", event.type);
    res.status(200).send({ received: true });
  } catch (err) {
    console.error("Webhook error:", err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
};
