const mongoose = require("mongoose");

const partnerSchema = new mongoose.Schema(
  {
    // Step 1 — Contact details
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    role: { type: String, trim: true },

    // Step 2 — Company Info
    companyName: { type: String, required: true, trim: true },
    website: { type: String, trim: true },
    country: { type: String, trim: true },
    yearEstablished: { type: Number },
    companySize: { type: String },
    annualRevenue: { type: String },

    // Step 3 — Partner Types
    partnerTypes: [{ type: String }],
    targetRegions: { type: String, trim: true },
    needApi: { type: String, trim: true },

    // Step 4 — Products
    products: [{ type: String }],

    // Step 5 — Business Capability
    existingClients: { type: String },
    salesTeam: { type: String },
    technicalTeam: { type: String },
    businessModel: [{ type: String }],
    linkedin: { type: String },

    // Step 6 — Terms
    acceptTerms: { type: Boolean, default: false },

    // Status
    status: {
      type: String,
      enum: ["pending", "reviewed", "approved", "rejected"],
      default: "pending",
    },

    submittedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

// Useful indexes for searching
partnerSchema.index({ email: 1 });
partnerSchema.index({ status: 1 });
partnerSchema.index({ companyName: "text", fullName: "text" });

module.exports = mongoose.model("Partner", partnerSchema);
