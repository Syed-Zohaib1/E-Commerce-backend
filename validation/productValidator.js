import { z } from "zod";

export const productValidator = z.object({
  name: z
    .string({ required_error: "Product name is required" })
    .trim()
    .min(1, { message: "Product name cannot be empty" })
    .max(255, { message: "Product name must not exceed 255 characters" }),

  description: z
    .string({ required_error: "Description is required" })
    .trim()
    .min(1, { message: "Description cannot be empty" }),

  price: z.preprocess((val) => {
    if (typeof val === "string") return parseFloat(val);
    return val;
  }, z.number({ required_error: "Price is required" }).min(0, { message: "Price cannot be negative" })),

  stock: z.preprocess((val) => {
    if (typeof val === "string") return parseInt(val);
    return val;
  }, z.number({ required_error: "Stock is required" }).min(0, { message: "Stock cannot be negative" })),

  categoryId: z
    .string({ required_error: "Category ID is required" })
    .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid category ID format" }),
});
