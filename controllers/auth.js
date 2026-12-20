import authService from "../services/authService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// Same options for setting and clearing, otherwise the browser keeps the cookie.
const COOKIE_NAME = "access_token";
const COOKIE_OPTIONS = { httpOnly: true };

export const register = asyncHandler(async (req, res) => {
  const user = await authService.register(req.body);
  const { _id, username, phone, email } = user;
  res.status(200).json({ _id, username, phone, email });
});

export const login = asyncHandler(async (req, res) => {
  const { user, token } = await authService.login(req.body);
  res
    .cookie(COOKIE_NAME, token, COOKIE_OPTIONS)
    .status(200)
    .json({ _id: user.id });
});

export const logout = (req, res) => {
  res
    .clearCookie(COOKIE_NAME, COOKIE_OPTIONS)
    .status(200)
    .send("User has been logged out.");
};
