import mongoose from "mongoose";

const cartAnalyticsSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },
    guestCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    userCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const CartAnalytics = mongoose.model("CartAnalytics", cartAnalyticsSchema);

export default CartAnalytics;
