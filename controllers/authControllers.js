import HttpError from "../helpers/HttpError.js";
import * as authServices from "../services/authServices.js";

export const registerController = async (req, res) => {
  const newUser = await authServices.registerUser(req.body);
  res.status(201).json({
    user: {
      username: newUser.username,
      email: newUser.email,
      subscription: newUser.subscription,
    },
  });
};

export const resendVerifyEmailController = async (req, res) => {
  await authServices.resendVerify(req.body);
  res.json({
    message: "Verification email sent",
  });
};

export const verifyEmailController = async (req, res) => {
  const { verificationToken } = req.params;
  await authServices.verifyUser({ verificationToken });
  res.json({
    message: "Verification successful",
  });
};

export const loginController = async (req, res) => {
  const token = await authServices.loginUser(req.body);
  res.json(token);
};

export const getCurrentController = async (req, res) => {
  const { username, email, subscription } = req.user;
  res.json({ username, email, subscription });
};

export const logoutController = async (req, res) => {
  await authServices.logoutUser(req.user);
  res.status(204).send();
};

export const updateAvatarController = async (req, res) => {
  if (!req.file) {
    throw HttpError(400, "Avatar file is required");
  }

  const { id } = req.user;
  const avatarURL = await authServices.updateAvatar(id, req.file);
  res.json({ avatarURL });
};
