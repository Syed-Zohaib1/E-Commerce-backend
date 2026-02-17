import express from "express";
import {
  getCartController,
  addToCartController,
  updateCartItemsController,
  removeCartItemController,
} from "../controllers/cart.Controller.js";
import ValidatingSchema from "../middleware/validatingSchema.js";
import {
  getCartSchema,
  addToCartSchema,
  updateCartParamsSchema,
  updateCartBodySchema,
  removeCartItemParamsSchema,
} from "../validation/cartValidator.js";

const router = express.Router();
router.post("/getCart", ValidatingSchema(getCartSchema), getCartController);
router.post(
  "/addToCart",
  ValidatingSchema(addToCartSchema),
  addToCartController
);
router.patch(
  "/:cartId/product/:productId",
  ValidatingSchema(updateCartParamsSchema, "params"),
  ValidatingSchema(updateCartBodySchema, "body"),
  updateCartItemsController
);

router.delete(
  "/:cartId/product/:productId",
  ValidatingSchema(removeCartItemParamsSchema, "params"),
  removeCartItemController
);
export default router;
