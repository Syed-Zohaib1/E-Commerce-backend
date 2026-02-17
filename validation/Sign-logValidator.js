import { z } from "zod";

export const loginValidator = z.object({
  email: z
    .string({ required_error: "Email is Required" })
    .trim()
    .email({ message: "Invalid email" })
    .min(5, { message: "Email must be atleast of 5 characters" })
    .max(255, { message: "Email must not be more than 255 characters" }),
  password: z
    .string({ required_error: "Password is Required" })
    .trim()
    .min(6, { message: "Password must be atleast of 6 characters" })
    .max(30, { message: "Password must not be more than 30 characters" }),
  cartProducts: z
    .object({
      items: z.array(
        z.object({
          productId: z.string().min(1, "Product ID is required"),
          price: z.number().nonnegative("Price must be positive"),
          quantity: z.number().int().positive("Quantity must be at least 1"),
        })
      ),
    })
    .optional(),
});

export const signUpValidator = loginValidator.extend({
  name: z
    .string({ required_error: "Name is Required" })
    .trim()
    .min(3, { message: "Name must be atleast of 3 characters" })
    .max(255, { message: "Name must not be more than 255 characters" }),
});
