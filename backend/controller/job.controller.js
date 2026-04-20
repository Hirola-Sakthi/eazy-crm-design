const Job = require("../models/job.model");
const Application = require("../models/jobApplication.model");
const uploadToCloudinary = require("../utils/cloudinaryUpload");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// CREATE job
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json({ success: true, job });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// UPDATE job
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!job) return res.status(404).json({ success: false, message: "Job not found" });

    res.json({ success: true, job });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET all jobs
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json({ success: true, jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllPublishedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "published" }).sort({ createdAt: -1 });
    res.json({ success: true, jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// GET single job
exports.getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });

    res.json({ success: true, job });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE job
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });

    res.json({ success: true, message: "Job deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.submitApplication = async (req, res) => {
  try {
    const {
      jobId,
      name,
      email,
      phone,
      portfolio,
      coverLetter,
      experienceYears,
      experienceDetails,
      skills,
      education,
      notes,
      resumeURL, // <-- IMPORTANT: read resumeURL
    } = req.body;

    console.log("req body", req.body);

    if (!jobId) {
      return res.status(400).json({ success: false, message: "jobId is required" });
    }

    let resumeUrl = resumeURL || ""; // default to resumeURL sent by frontend

    // If resume file was uploaded — send to Cloudinary
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer, "job_applications/resumes");
      resumeUrl = uploadResult.secure_url;
    }

    const application = await Application.create({
      jobId,
      name,
      email,
      phone,
      portfolio,
      coverLetter,
      experienceYears,
      experienceDetails,
      skills,
      education,
      notes,
      resume: resumeUrl, // <-- correctly saved
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    console.error("Application error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.uploadResume = async (req, res) => {
  try {
    const { file, name } = req.body;

    if (!file) {
      return res.status(400).json({ success: false, message: "No file provided" });
    }

    const uploaded = await cloudinary.uploader.upload(file, {
      folder: "resumes",
      public_id: name.split(".")[0],
      resource_type: "raw",
    });

    return res.json({
      success: true,
      url: uploaded.secure_url,
    });
  } catch (error) {
    console.error("Cloudinary error:", error);
    return res.status(500).json({ success: false, message: "Cloudinary upload failed" });
  }
};

exports.getApplications = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      jobId = "",
      status = "",
      sortBy = "newest",
      minExperience = "",
      maxExperience = "",
      fromDate = "",
      toDate = "",
    } = req.query;

    // Build filter object
    const filter = {};

    // Filter by job
    if (jobId) {
      filter.jobId = jobId;
    }

    // Filter by status (if you add status field to application)
    if (status && status !== "All") {
      filter.status = status;
    }

    // Search by name or email
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { skills: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by experience
    if (minExperience) {
      filter.experienceYears = { ...filter.experienceYears, $gte: Number(minExperience) };
    }
    if (maxExperience) {
      filter.experienceYears = { ...filter.experienceYears, $lte: Number(maxExperience) };
    }

    // Filter by date range
    if (fromDate) {
      filter.createdAt = { ...filter.createdAt, $gte: new Date(fromDate) };
    }
    if (toDate) {
      filter.createdAt = { ...filter.createdAt, $lte: new Date(toDate) };
    }

    // Determine sort order
    let sort = {};
    switch (sortBy) {
      case "newest":
        sort = { createdAt: -1 };
        break;
      case "oldest":
        sort = { createdAt: 1 };
        break;
      case "name-asc":
        sort = { name: 1 };
        break;
      case "name-desc":
        sort = { name: -1 };
        break;
      case "experience-high":
        sort = { experienceYears: -1 };
        break;
      case "experience-low":
        sort = { experienceYears: 1 };
        break;
      default:
        sort = { createdAt: -1 };
    }

    // Calculate pagination
    const skip = (Number(page) - 1) * Number(limit);

    // Execute query with pagination
    const applications = await Application.find(filter)
      .populate("jobId", "title location type status")
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    // Get total count for pagination
    const totalCount = await Application.countDocuments(filter);
    const totalPages = Math.ceil(totalCount / Number(limit));

    // Get stats
    const stats = await getApplicationStats();

    res.json({
      success: true,
      applications,
      pagination: {
        currentPage: Number(page),
        totalPages,
        totalCount,
        limit: Number(limit),
        hasNextPage: Number(page) < totalPages,
        hasPrevPage: Number(page) > 1,
      },
      stats,
    });
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET single application by ID
exports.getApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate(
      "jobId",
      "title location type status salary"
    );

    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    res.json({ success: true, application });
  } catch (error) {
    console.error("Error fetching application:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET applications by job ID
exports.getApplicationsByJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { page = 1, limit = 10, sortBy = "newest" } = req.query;

    let sort = {};
    switch (sortBy) {
      case "newest":
        sort = { createdAt: -1 };
        break;
      case "oldest":
        sort = { createdAt: 1 };
        break;
      default:
        sort = { createdAt: -1 };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const applications = await Application.find({ jobId })
      .populate("jobId", "title location type")
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    const totalCount = await Application.countDocuments({ jobId });
    const totalPages = Math.ceil(totalCount / Number(limit));

    // Get job details
    const job = await Job.findById(jobId);

    res.json({
      success: true,
      job,
      applications,
      pagination: {
        currentPage: Number(page),
        totalPages,
        totalCount,
        limit: Number(limit),
      },
    });
  } catch (error) {
    console.error("Error fetching applications by job:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE application status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true }
    ).populate("jobId", "title location type");

    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    res.json({ success: true, application });
  } catch (error) {
    console.error("Error updating application:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE application
exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    res.json({ success: true, message: "Application deleted successfully" });
  } catch (error) {
    console.error("Error deleting application:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// BULK delete applications
exports.bulkDeleteApplications = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, message: "No application IDs provided" });
    }

    await Application.deleteMany({ _id: { $in: ids } });

    res.json({ success: true, message: `${ids.length} applications deleted successfully` });
  } catch (error) {
    console.error("Error bulk deleting applications:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// BULK update application status
exports.bulkUpdateStatus = async (req, res) => {
  try {
    const { ids, status } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, message: "No application IDs provided" });
    }

    await Application.updateMany({ _id: { $in: ids } }, { status });

    res.json({ success: true, message: `${ids.length} applications updated successfully` });
  } catch (error) {
    console.error("Error bulk updating applications:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET application stats
const getApplicationStats = async () => {
  try {
    const total = await Application.countDocuments();
    
    // Get applications by status (if status field exists)
    const newCount = await Application.countDocuments({ status: "new" });
    const reviewingCount = await Application.countDocuments({ status: "reviewing" });
    const shortlistedCount = await Application.countDocuments({ status: "shortlisted" });
    const rejectedCount = await Application.countDocuments({ status: "rejected" });
    const hiredCount = await Application.countDocuments({ status: "hired" });

    // Get applications received today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayCount = await Application.countDocuments({
      createdAt: { $gte: today },
    });

    // Get applications received this week
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekCount = await Application.countDocuments({
      createdAt: { $gte: weekAgo },
    });

    // Get applications received this month
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    const monthCount = await Application.countDocuments({
      createdAt: { $gte: monthAgo },
    });

    return {
      total,
      new: newCount,
      reviewing: reviewingCount,
      shortlisted: shortlistedCount,
      rejected: rejectedCount,
      hired: hiredCount,
      today: todayCount,
      thisWeek: weekCount,
      thisMonth: monthCount,
    };
  } catch (error) {
    console.error("Error getting stats:", error);
    return {
      total: 0,
      new: 0,
      reviewing: 0,
      shortlisted: 0,
      rejected: 0,
      hired: 0,
      today: 0,
      thisWeek: 0,
      thisMonth: 0,
    };
  }
};

// GET all jobs for filter dropdown
exports.getJobsForFilter = async (req, res) => {
  try {
    const jobs = await Job.find({}, "title _id status").sort({ createdAt: -1 });
    res.json({ success: true, jobs });
  } catch (error) {
    console.error("Error fetching jobs for filter:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Export stats function for use in other controllers
exports.getApplicationStats = getApplicationStats;
