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

  const token = jwt.sign(
    { id: user._id, isAdmin: user.isAdmin },
    process.env.JWT
  );
  return { user, token };
};

const authService = { register, login };

export default authService;
