import mongoose from "mongoose";

const shippingSettingsSchema = new mongoose.Schema(
  {
    baseFee: {
      type: Number,
      required: true,
      default: 250,
    },
    freeShippingThreshold: {
      type: Number,
      required: true,
      default: 1500,
    },
  },
  { timestamps: true }
);

export default mongoose.model("ShippingSettings", shippingSettingsSchema);
