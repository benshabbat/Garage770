import jwt from "jsonwebtoken";
import userService from "../services/userService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createError } from "../utils/error.js";

const expired = () => createError(401, "Session expired, please log in again");

const readToken = (token) => {
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT);
  } catch (err) {
    throw err.name === "TokenExpiredError"
      ? expired()
      : createError(403, "Token is not valid!");
  }
  // Tokens issued before expiry was added never expire: make them log in again.
  if (!payload.exp) throw expired();
  return payload;
};

// Checks the token and that its user still exists. `req.user.isAdmin` is read
// from the database, so a role change applies on the very next request.
export const verifyToken = asyncHandler(async (req, res, next) => {
  const token = req.cookies.access_token;
  if (!token) throw createError(401, "You are not authenticated!");
  const { id } = readToken(token);
  const user = await userService.getAuthUser(id);
  if (!user) throw createError(401, "User no longer exists");
  req.user = user;
  next();
});

// Verifies the token, then lets the request through only if `isAllowed(req)`
// holds. `isAllowed` may be async.
const authorize = (isAllowed) => (req, res, next) =>
  verifyToken(req, res, async (err) => {
    if (err) return next(err);
    let allowed;
    try {
      allowed = await isAllowed(req);
    } catch (error) {
      return next(error);
    }
    next(allowed ? undefined : createError(403, "You are not auth"));
  });

export const verifyAdmin = authorize((req) => req.user.isAdmin);

// Admins always pass. Anyone else passes only if their id is one of the
// owner ids that `getOwnerIds(req)` returns (a single id or an array).
export const verifyOwner = (getOwnerIds) =>
  authorize(async (req) => {
    if (req.user.isAdmin) return true;
    const ownerIds = [await getOwnerIds(req)].flat();
    return ownerIds.some((id) => id != null && String(id) === req.user.id);
  });
