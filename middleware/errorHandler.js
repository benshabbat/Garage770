import { createError } from "../utils/error.js";

export const notFound = (req, res, next) =>
  next(createError(404, `Not found: ${req.method} ${req.originalUrl}`));

// Sends every error as JSON: { status, message }.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let status = err.status || err.statusCode || 500;
  let message = err.message;

  if (err.name === "ValidationError" || err.name === "CastError") status = 400;
  if (err.code === 11000) {
    status = 409;
    message = `${Object.keys(err.keyValue ?? {}).join(", ") || "Value"} already exists`;
  }
  if (status >= 500) {
    console.error(err);
    if (process.env.NODE_ENV === "production") message = "Internal server error";
  }

  res.status(status).json({ status, message });
};

export default errorHandler;
