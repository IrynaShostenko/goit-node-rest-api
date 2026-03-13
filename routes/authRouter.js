import { Router } from "express";

import {
  registerController,
  loginController,
  getCurrentController,
  logoutController,
  updateAvatarController,
  verifyEmailController,
  resendVerifyEmailController,
} from "../controllers/authControllers.js";

import validateBody from "../helpers/validateBody.js";

import {
  authRegisterSchema,
  authLoginSchema,
  emailSchema,
} from "../schemas/authSchemas.js";

import authenticate from "../middlewares/authenticate.js"; 

import upload from "../middlewares/upload.js";

const authRouter = Router();

authRouter.post("/register", validateBody(authRegisterSchema), registerController,
);

authRouter.get("/verify/:verificationToken", verifyEmailController);

authRouter.post("/verify", validateBody(emailSchema), resendVerifyEmailController);

authRouter.post("/login", validateBody(authLoginSchema), loginController,
);

authRouter.get("/current", authenticate, getCurrentController);

authRouter.post("/logout", authenticate, logoutController);

authRouter.patch("/avatars", authenticate, upload.single("avatar"), updateAvatarController);



export default authRouter;