import jwt from "jsonwebtoken";
import { createError } from "./error.js";

export const verifyToken = (req, res, next) => {
  const token = req.cookies.access_token;
  if (!token) return next(createError(401, "You are not authenticated!"));
  jwt.verify(token, process.env.JWT, (err, user) => {
    if (err) return next(createError(403, "Token is not valid!"));
    req.user = user;
    next();
  });
};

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
