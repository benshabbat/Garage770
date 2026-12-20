import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { createError } from "../utils/error.js";
import userService from "./userService.js";

const register = (data) => userService.createUser(data);

// Returns the user and a signed token; the controller decides how to send them.
const login = async ({ username, password }) => {
  const user = await User.findOne({ username });
  const isPassword =
    user && (await bcrypt.compare(String(password ?? ""), user.password));
  if (!isPassword) throw createError(400, "Wrong password or username!");

  // The role is not stored in the token: it is read fresh on every request.
  const token = jwt.sign({ id: user._id }, process.env.JWT, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
  return { user, token };
};

const authService = { register, login };

export default authService;
