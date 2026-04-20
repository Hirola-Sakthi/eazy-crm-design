const privacyPolicyModel = require("../models/privacyPolicy.model");
const termsAndConditionModel = require("../models/termsAndCondition.model");

exports.createPrivacyPolicy = async (req, res) => {
  try {
    const { title, content } = req.body;

    const existingPrivacyPolicy = await privacyPolicyModel.find();
    if (existingPrivacyPolicy.length === 1) {
      return res.status(400).json({ message: "Privacy Policy Already exists" });
    }

    const privacyPolicy = new privacyPolicyModel({
      title,
      content,
    });

    await privacyPolicy.save();

    res.status(201).json({
      success: true,
      message: "Privacy Policy created successfully",
      privacyPolicy,
    });
  } catch (error) {
    console.error("Error creating Privacy Policy:", error);
    res.status(500).json({
      success: false,
      message: "Error creating Privacy Policy",
      error: error.message,
    });
  }
};

exports.updatePrivacyPolicy = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const existingPrivacyPolicy = await privacyPolicyModel.findById(id);
    if (!existingPrivacyPolicy) {
      return res.status(404).json({
        success: false,
        message: "Privacy Policy not found",
      });
    }

    const privacyPolicy = await privacyPolicyModel.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

    res.status(200).json({
      success: true,
      message: "Privacy Policy updated successfully",
      privacyPolicy,
    });
  } catch (error) {
    console.error("Error updating Privacy Policy:", error);
    res.status(500).json({
      success: false,
      message: "Error updating Privacy Policy",
      error: error.message,
    });
  }
};

exports.getPrivacyPolicy = async (req, res) => {
  try {
    const privacyPolicy = await privacyPolicyModel.find();

    res.status(200).json({
      success: true,
      privacyPolicy,
    });
  } catch (error) {
    console.error("Error fetching privacy policy:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching privacy policy",
      error: error.message,
    });
  }
};


exports.createTermsAndConditions = async (req, res) => {
  try {
    const { title, content } = req.body;

    const existingTermsAndConditions = await termsAndConditionModel.find();
    if (existingTermsAndConditions.length === 1) {
      return res.status(400).json({ message: "Terms & Conditions Already exists" });
    }

    const termsAndCondition = new termsAndConditionModel({
      title,
      content,
    });

    await termsAndCondition.save();

    res.status(201).json({
      success: true,
      message: "Terms & Conditions created successfully",
      termsAndCondition,
    });
  } catch (error) {
    console.error("Error creating Terms & Conditions:", error);
    res.status(500).json({
      success: false,
      message: "Error creating Terms & Conditions",
      error: error.message,
    });
  }
};

exports.updateTermsAndConditions = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const existingTermsAndConditions = await termsAndConditionModel.findById(id);
    if (!existingTermsAndConditions) {
      return res.status(404).json({
        success: false,
        message: "Terms & Conditions not found",
      });
    }

    const termsAndCondition = await termsAndConditionModel.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

    res.status(200).json({
      success: true,
      message: "Terms & Conditions updated successfully",
      termsAndCondition,
    });
  } catch (error) {
    console.error("Error updating Terms & Conditions:", error);
    res.status(500).json({
      success: false,
      message: "Error updating Terms & Conditions",
      error: error.message,
    });
  }
};

exports.getTermsAndConditions = async (req, res) => {
  try {
    const termsAndCondition = await termsAndConditionModel.find();

    res.status(200).json({
      success: true,
      termsAndCondition,
    });
  } catch (error) {
    console.error("Error fetching Terms & Conditions:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching Terms & Conditions",
      error: error.message,
    });
  }
};
