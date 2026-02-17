import ShippingSettings from "../model/shippingSetting.js";
import { getIo } from "../socket.js";
export const saveShippingSettings = async (data) => {
  try {
    const { baseFee, freeShippingThreshold } = data;

    const settings = await ShippingSettings.findOneAndUpdate(
      {},
      {
        baseFee,
        freeShippingThreshold,
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );
    const io = getIo();
    io.emit("shipping-fee-updated");
    return settings;
  } catch (error) {
    console.error("Error saving shipping settings:", error);
    throw error;
  }
};

export const getShippingFee = async () => {
  try {
    const shippingFee = await ShippingSettings.findOne();
    if (!shippingFee) {
      throw new Error("shipping fee not found!");
    }
    return shippingFee;
  } catch (error) {
    console.error("Error Fetching shipping settings:", error);
    throw error;
  }
};
