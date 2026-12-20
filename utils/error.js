export const createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

// Throws a 404 when a lookup by id found nothing.
export const assertFound = (doc, name) => {
  if (!doc) throw createError(404, `${name} not found`);
  return doc;
};
