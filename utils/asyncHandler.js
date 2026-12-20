// Forwards errors thrown by async route handlers to the error middleware.
export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

// For handlers whose only job is returning data:
// runs `action(req)` and sends whatever it resolves to as JSON.
export const sendResult = (action) =>
  asyncHandler(async (req, res) => {
    res.status(200).json(await action(req));
  });
