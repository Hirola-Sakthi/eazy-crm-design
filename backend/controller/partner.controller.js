const Partner = require("../models/partner.model");
const transporter = require("../config/nodemailer");

exports.submitPartnerForm = async (req, res) => {
    try {
        const body = req.body;
        console.log("Partner form submission req:", req.body);

        // Parse arrays that were stringified on the client
        const parsed = {
            partnerTypes: JSON.parse(body.partnerTypes || "[]"),
            products: JSON.parse(body.products || "[]"),
            businessModel: JSON.parse(body.businessModel || "[]")
        };

        const newPartner = await Partner.create({
            ...body,
            ...parsed,
            acceptTerms: body.acceptTerms === "true"
        });

        // ============================
        // Send confirmation email to user
        // ============================
        await transporter.sendMail({
            from: `"Easy Gentech Innovation Pvt Ltd" <${process.env.SMTP_USER}>`,
            to: newPartner.email,
            subject: "Your Partner Application has been received",
            html: `
                <h3>Hello ${newPartner.fullName},</h3>
                <p>Thank you for submitting your Partner Application.</p>
                <p>Our team will review your details and get back to you within 2–3 business days.</p>
                <p>Regards,<br>Easy Gentech Innovation Pvt Ltd<br>Bangalore, 560092</p>
            `,
        });

        // ============================
        // Notify Admin
        // ============================
        await transporter.sendMail({
            from: `"Partner Portal" <${process.env.SMTP_USER}>`,
            to: process.env.ADMIN_EMAIL,
            subject: `New Partner Application — ${newPartner.companyName}`,
            html: `
                <h3>New Partner Application Received</h3>
                <p><strong>Name:</strong> ${newPartner.fullName}</p>
                <p><strong>Company:</strong> ${newPartner.companyName}</p>
                <p><strong>Email:</strong> ${newPartner.email}</p>
                <p><strong>Partner Types:</strong> ${newPartner.partnerTypes.join(", ")}</p>
                <p><strong>Submitted At:</strong> ${newPartner.submittedAt}</p>
                <p><strong>View in Admin Panel</strong></p>
            `,
        });

        res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            partner: newPartner
        });

    } catch (error) {
        console.error("Partner form error:", error);
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message
        });
    }
};

// Get all partners
exports.getAllPartners = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10, sortBy = 'createdAt', order = 'desc' } = req.query;

    const filter = {};
    if (status) filter.status = status;

    if (search) {
      filter.$text = { $search: search };
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;
    const sortOrder = order === 'asc' ? 1 : -1;

    const [partners, total] = await Promise.all([
      Partner.find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limitNum),
      Partner.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / limitNum);

    res.json({
      success: true,
      partners,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalItems: total,
        itemsPerPage: limitNum,
        hasNextPage: pageNum < totalPages,
        hasPrevPage: pageNum > 1
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get single partner
exports.getPartnerById = async (req, res) => {
  try {
    const partner = await Partner.findById(req.params.id);
    res.json({ success: true, partner });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update status (approve/reject/review)
exports.updatePartnerStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const partner = await Partner.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({ success: true, partner });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Dashboard stats
exports.getPartnerStats = async (req, res) => {
  try {
    const total = await Partner.countDocuments();
    const pending = await Partner.countDocuments({ status: "pending" });
    const approved = await Partner.countDocuments({ status: "approved" });
    const rejected = await Partner.countDocuments({ status: "rejected" });

    res.json({
      success: true,
      total,
      pending,
      approved,
      rejected,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

