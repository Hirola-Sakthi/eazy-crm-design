const mongoose = require("mongoose");

const termsAndConditionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Terms & Condition title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    content: {
      type: String,
      required: [true, "Terms & Condition content is required"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("termsAndCondition", termsAndConditionSchema);
