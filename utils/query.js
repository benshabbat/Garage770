// Model.find(), populated with `path` when one was given (e.g. ?populate=owner).
export const findAllPopulated = (Model, path) => {
  const query = Model.find();
  return path ? query.populate(path) : query;
};
