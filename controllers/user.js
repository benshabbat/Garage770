import userService from "../services/userService.js";
import { sendResult } from "../utils/asyncHandler.js";

export const createUser = sendResult((req) => userService.createUser(req.body));
export const updateUser = sendResult((req) =>
  userService.updateUser(req.params.id, req.body)
);
export const deleteUser = sendResult(async (req) => {
  await userService.deleteUser(req.params.id);
  return "The User has been removed";
});
export const getUser = sendResult((req) => userService.getUser(req.params.id));
export const getUsers = sendResult(() => userService.getUsers());
export const getUsersByType = sendResult((req) =>
  userService.getUsersByType(req.query.populate)
);
