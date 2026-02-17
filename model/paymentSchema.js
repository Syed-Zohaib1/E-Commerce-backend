import mongoose from "mongoose";
const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
    },

    transactionId: {
      type: String,
      default: null,
    },

    provider: {
      type: String,
      default: null,
    },

    paidAt: {
      type: Date,
    },
  },

  { timestamps: true }
);
paymentSchema.index({ transactionId: 1 }, { unique: true, sparse: true }); // prevents duplicates (sparse allows nulls)
const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
