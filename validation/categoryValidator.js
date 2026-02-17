import { z } from "zod";

export const categoryValidator = z.object({
  name: z
    .string()
    .min(1, "Category name is required")
    .max(50, "Category name is too long")
    .trim()
    .regex(
      /^[a-zA-Z0-9\s&]+$/,
      "Category name can only contain letters, numbers, spaces, and &"
    ),
});
