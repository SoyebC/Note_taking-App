import { Router } from "express";
import {
  registerUser,
  LoginUser,
  LogoutUser,
} from "../controller/Auth.controller.js";
import {
  userRegisterValidator,
  userLoginValidator,
} from "../validator/index.js";
// import { validator } from "../middleware/validator.middleware.js";
import { verifyToken } from "../middleware/Auth.middleware.js";

const router = Router();

router.route("/register").post(userRegisterValidator(), registerUser);

router.route("/login").post(userLoginValidator(), LoginUser);
// secure route
router.route("/logout").post(verifyToken, LogoutUser);

export default router;
