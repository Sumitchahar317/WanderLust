const express = require("express");
const router = express.Router({mergeParams : true });
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview, isLoggedIn ,isReviewAuthor} = require("../middleware.js");

const reviewsControllers = require("../controllers/reviews.js");

// Reviews add route
router.post("/",isLoggedIn,  validateReview, wrapAsync(reviewsControllers.newReviewRoute));

// reviews deletion route
router.delete("/:reviewId" ,isLoggedIn , isReviewAuthor , wrapAsync(reviewsControllers.reviewDestroyRoute));


module.exports = router;