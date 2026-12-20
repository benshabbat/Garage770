import Review from "../models/Review.js";

const createReview = (data) => Review.create(data);

const getReviews = () => Review.find();

const reviewService = { createReview, getReviews };

export default reviewService;
