import {
  saveShippingSettings,
  getShippingFee,
} from "../services/shippingSetting.service.js";
export const updateShippingController = async (req, res) => {
  try {
    const { baseFee, freeShippingThreshold } = req.body;
    const data = { baseFee, freeShippingThreshold };
    const result = await saveShippingSettings(data);
    res
      .status(200)
      .json({ message: "Shipping settings saved", settings: result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getShippingFeeController = async (req, res) => {
  try {
    const shippingFee = await getShippingFee();
    res.status(200).json({ message: "Shipping settings", shippingFee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
