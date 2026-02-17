import { z } from "zod";
export const shippingSchemaValidator = z.object({
  baseFee: z
    .number({ invalid_type_error: "Base fee must be a number" })
    .min(0, "Base fee cannot be negative"),
  freeShippingThreshold: z
    .number({ invalid_type_error: "Threshold must be a number" })
    .min(0, "Threshold cannot be negative"),
});
