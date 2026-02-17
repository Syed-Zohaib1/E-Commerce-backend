import { z } from "zod";

export const getCartSchema = z.object({
  // If you pass user ID as query param or in body for getting cart
  userId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid user ID format")
    .optional(),
});

// For POST /addToCart - based on your controller requirements
export const addToCartSchema = z.object({
  _id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid product ID format"),
  price: z.number().positive("Price must be a positive number"),
  existedUser: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid user ID format")
    .optional(),
  quantity: z.number().int().positive().min(1).default(1).optional(),
});

export const updateCartParamsSchema = z.object({
  cartId: z.string().min(1, "Cart ID is required"),
  productId: z.string().min(1, "Product ID is required"),
});

export const updateCartBodySchema = z.object({
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
});

export const removeCartItemParamsSchema = z.object({
  cartId: z.string().min(1, "Cart ID is required"),
  productId: z.string().min(1, "Product ID is required"),
});
