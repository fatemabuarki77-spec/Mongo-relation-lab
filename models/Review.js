const mongoose = require("mongoose");
const reviewsSchema = mongoose.Schema(
  {
    reviewTitle: {
      type: String,
      required: true,
    },
    reviewBody: {
      type: String,
      required: true,
      minLength: 6,
      maxLength: 100,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },

  { timestamps: true },
);

const Review = mongoose.model("Review", reviewsSchema);

module.exports = Review;
