import express from "express";
import {
  allProductsController,
  addProductController,
} from "../controllers/Product.Controller.js";
import ValidatingSchema from "../middleware/validatingSchema.js";
import { productValidator } from "../validation/productValidator.js";
import { authenticate } from "../middleware/authentication.js";
import { authorizeAdmin } from "../middleware/authorization.js";
import upload from "../utils/multer.js";

const router = express.Router();

router.get(
  "/getAllProducts",
  authenticate,
  authorizeAdmin,
  allProductsController
);
router.post(
  "/addProduct",
  upload.array("images", 3),
  ValidatingSchema(productValidator),
  authenticate,
  authorizeAdmin,
  addProductController
);

export default router;
