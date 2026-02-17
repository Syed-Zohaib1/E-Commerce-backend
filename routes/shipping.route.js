import express from "express";
import { authenticate } from "../middleware/authentication.js";
import { authorizeAdmin } from "../middleware/authorization.js";
import {
  updateShippingController,
  getShippingFeeController,
} from "../controllers/shippingSetting.Controller.js";
import ValidatingSchema from "../middleware/validatingSchema.js";
import { shippingSchemaValidator } from "../validation/shippingSettingValidator.js";
const router = express.Router();

router.put(
  "/updateShippingFee",
  authenticate,
  authorizeAdmin,
  ValidatingSchema(shippingSchemaValidator),
  updateShippingController,
);

router.get("/getShippingFee", getShippingFeeController);

export default router;
