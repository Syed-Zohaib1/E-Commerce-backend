import express from "express";
const router = express.Router();
import { authenticate } from "../middleware/authentication.js";
import { authorizeAdmin } from "../middleware/authorization.js";
import {
  registerController,
  loginController,
  userController,
} from "../controllers/user.Controller.js";
import {
  loginValidator,
  signUpValidator,
} from "../validation/Sign-logValidator.js";
import ValidatingSchema from "../middleware/validatingSchema.js";

router.post("/register", ValidatingSchema(signUpValidator), registerController);
router.post("/login", ValidatingSchema(loginValidator), loginController);
router.get("/allUsers", authenticate, authorizeAdmin, userController);

export default router;
