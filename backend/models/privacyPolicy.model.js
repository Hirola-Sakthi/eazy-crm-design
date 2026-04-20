const mongoose = require("mongoose");

const privacyPolicySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Privacy Policy title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    content: {
      type: String,
      required: [true, "Privacy Policy content is required"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("privacyPolicy", privacyPolicySchema);
