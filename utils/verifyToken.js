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

// Verifies the token, then lets the request through only if `isAllowed(req)` holds.
const authorize = (isAllowed) => (req, res, next) =>
  verifyToken(req, res, (err) => {
    if (err) return next(err);
    return isAllowed(req) ? next() : next(createError(403, "You are not auth"));
  });

// NOTE: kept as it was: any logged-in user passes, ownership is not checked yet.
export const verifyUser = authorize(
  (req) => req.user.id === req.params.id || req.user.isAdmin || req.user.id
);

export const verifyAdmin = authorize((req) => req.user.isAdmin);
