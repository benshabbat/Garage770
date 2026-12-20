import reviewService from "../services/reviewService.js";
import { sendResult } from "../utils/asyncHandler.js";

export const createReview = sendResult((req) =>
  reviewService.createReview(req.body)
);
export const getReviews = sendResult(() => reviewService.getReviews());
