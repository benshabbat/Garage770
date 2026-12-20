import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { assertFound, createError } from "../utils/error.js";
import { formatPhone } from "../utils/format.js";
import { findAllPopulated } from "../utils/query.js";

const hashPassword = async (password) =>
  bcrypt.hash(String(password), await bcrypt.genSalt(10));

const createUser = async ({ username, email, phone, password }) => {
  if (!password) throw createError(400, "Password is required");
  return User.create({
    username,
    email,
    phone: formatPhone(phone),
    password: await hashPassword(password),
  });
};

// Only fields that were sent are changed; a new password is hashed.
const updateUser = async (id, { password, phone, ...fields }) => {
  const update = { ...fields };
  if (password) update.password = await hashPassword(password);
  if (phone !== undefined) update.phone = formatPhone(phone);
  const user = await User.findByIdAndUpdate(
    id,
    { $set: update },
    { new: true, runValidators: true }
  );
  return assertFound(user, "User");
};

const deleteUser = async (id) =>
  assertFound(await User.findByIdAndDelete(id), "User");

const getUser = async (id) =>
  assertFound(await User.findById(id).populate("cars"), "User");

const getUsers = () => User.find();

const getUsersByType = (populate) => findAllPopulated(User, populate);

const userService = {
  createUser,
  updateUser,
  deleteUser,
  getUser,
  getUsers,
  getUsersByType,
};

export default userService;
