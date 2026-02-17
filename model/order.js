import mongoose from "mongoose";
const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      required: false,
    },
    cartId: {
      type: String,
      default: null,
      required: false,
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
        },
        image: {
          type: String,
          required: true,
        },
      },
    ],

    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid"],
      default: "pending",
    },

    shippingAdress: {
      fullAdress: {
        type: String,
        required: true,
      },
      country: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
      fullName: {
        type: String,
        required: true,
      },
      userEmail: {
        type: String,
        required: true,
      },
      phone: {
        type: Number,
        required: true,
      },
      emergencyContact: {
        type: Number,
      },
    },
    totalProductPrice: {
      type: Number,
      required: true,
    },

    totalAmount: {
      type: Number,
      required: true,
    },
    shippingFee: {
      type: Number,
    },
    paymentMethod: {
      type: String,
      enum: ["COD", "EasyPaisa", "JazzCash", "bank_transfer"],
      required: true,
    },

    orderStatus: {
      type: String,
      enum: ["confirmed", "dispatched", "delivered", "cancelled"],
      default: "confirmed",
    },

    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
    },

    isDelivered: {
      type: Boolean,
      default: false,
    },
    deliveredAt: { type: Date },
    isPaid: {
      type: Boolean,
      default: false,
    },
    paidAt: { type: Date },
  },

  { timestamps: true },
);
orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ orderId: 1 });
orderSchema.index({ orderStatus: 1 });
orderSchema.index({ paymentStatus: 1 });
const Order = mongoose.model("Order", orderSchema);
export default Order;
