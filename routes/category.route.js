import express from "express";
import {
  addCategoriesController,
  homeCategoryController,
} from "../controllers/category.Controller.js";
import ValidatingSchema from "../middleware/validatingSchema.js";
import { categoryValidator } from "../validation/categoryValidator.js";
import { authenticate } from "../middleware/authentication.js";
import { authorizeAdmin } from "../middleware/authorization.js";
const router = express.Router();

router.post(
  "/addCategory",
  ValidatingSchema(categoryValidator),
  authenticate,
  authorizeAdmin,
  addCategoriesController
);
router.get("/getHomeCategories", homeCategoryController);

export default router;
