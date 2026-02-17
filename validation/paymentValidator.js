import { z } from "zod";

// Helper for validating MongoDB ObjectId format
const objectId = z
  .string({ required_error: "ID is required" })
  .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid ObjectId format" });

export const paymentValidator = z.object({
  userId: objectId,
  orderId: objectId,

  amount: z
    .number({ required_error: "Amount is required" })
    .min(0, { message: "Amount cannot be negative" }),

  method: z.enum(["COD", "EasyPaisa", "JazzCash"], {
    required_error: "Payment method is required",
  }),

  status: z
    .enum(["pending", "success", "failed"])
    .optional()
    .default("pending"),

  transactionId: z.string().nullable().optional(),

  provider: z.string().nullable().optional(),

  paidAt: z.union([z.string().datetime(), z.date()]).optional(),
});
