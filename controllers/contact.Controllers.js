import { SendMail } from "../services/contactus.service.js";

export const sendmail = async (req, res) => {
  try {
    const { email, subject, message } = req.body;
    const data = { email, subject, message };
    const result = await SendMail(data);
    res.status(200).json({ message: result.messageId });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
