import { z } from "zod";

// Helper for validating MongoDB ObjectId format
const objectId = z
  .string({ required_error: "ID is required" })
  .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid ObjectId format" });

// Schema for individual order item
const orderItemSchema = z.object({
  productId: objectId,
  quantity: z
    .number({ required_error: "Quantity is required" })
    .min(1, { message: "Quantity must be at least 1" }),
  price: z
    .number({ required_error: "Price is required" })
    .min(0, { message: "Price cannot be negative" }),
});

// Schema for shipping address
const shippingAddressSchema = z.object({
  fullname: z
    .string({ required_error: "Full name is required" })
    .min(1, "Full name cannot be empty"),
  street: z
    .string({ required_error: "Street is required" })
    .min(1, "Street cannot be empty"),
  country: z
    .string({ required_error: "Country is required" })
    .min(1, "Country cannot be empty"),
  city: z
    .string({ required_error: "City is required" })
    .min(1, "City cannot be empty"),
  zip: z
    .string({ required_error: "ZIP code is required" })
    .min(1, "ZIP code cannot be empty"),
  phone: z.number({ required_error: "Phone number is required" }),
});

// Main order schema
export const orderValidator = z.object({
  userId: objectId,

  items: z
    .array(orderItemSchema)
    .min(1, { message: "At least one item is required" }),

  total: z
    .number({ required_error: "Total is required" })
    .min(0, { message: "Total cannot be negative" }),

  status: z
    .enum(["pending", "delivered", "cancelled"])
    .optional()
    .default("pending"),

  shippingAdress: shippingAddressSchema,

  totalAmount: z
    .number({ required_error: "Total amount is required" })
    .min(0, { message: "Total amount cannot be negative" }),
});
