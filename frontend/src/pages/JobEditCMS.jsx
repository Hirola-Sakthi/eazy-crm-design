import JoditEditor from "jodit-react";
import React, { useState, useEffect } from "react";
import { useMemo } from "react";
import { useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { backendUrl } from "../backendUrl";
import axios from "axios";

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Freelance"];
const experienceLevels = ["Entry Level", "1-2 years", "2-4 years", "4-6 years", "6-10 years", "10+ years"];
const currencies = [
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
];

const suggestedSkills = [
  "JavaScript",
  "React",
  "Node.js",
  "Python",
  "Java",
  "TypeScript",
  "AWS",
  "Docker",
  "Figma",
  "UI/UX Design",
  "Product Management",
  "Agile",
  "SQL",
  "MongoDB",
  "Git",
  "Communication",
  "Leadership",
  "Problem Solving",
  "Team Collaboration",
  "Analytics",
];

const defaultFormData = {
  title: "",
  location: "",
  type: "",
  remote: false,
  salary: {
    min: "",
    max: "",
    currency: "INR",
    period: "yearly",
  },
  experience: "",
  description: "",
  fullDescription: "",
  responsibilities: [""],
  requirements: [""],
  benefits: [""],
  skills: [],
  urgent: false,
  featured: false,
  status: "draft",
  applicationDeadline: "",
};

export default function JobEditCMS() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editor = useRef(null);

  const [formData, setFormData] = useState(defaultFormData);
  const [originalData, setOriginalData] = useState(null);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("basic");
  const [skillInput, setSkillInput] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState("");
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);
  const [loadError, setLoadError] = useState(null);

  // Load job data on mount
  useEffect(() => {
    if (id) {
      loadJobData();
    }
  }, [id]);

  // Track changes
  useEffect(() => {
    if (originalData) {
      const hasModifications = JSON.stringify(formData) !== JSON.stringify(originalData);
      setHasChanges(hasModifications);
    }
  }, [formData, originalData]);

  // Auto-save draft
  useEffect(() => {
    if (hasChanges && formData.status === "draft") {
      const timer = setTimeout(() => {
        handleAutoSave();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [formData, hasChanges]);

  const config = useMemo(
    () => ({
      readonly: false,
      height: 500,
      enableDragAndDropFileToEditor: true,

      style: `
        h1 { color: #000 !important; }
        h2 { color: #000 !important; }
        h3 { color: #000 !important; }
        h4 { color: #000 !important; }
        h5 { color: #000 !important; }
        h6 { color: #000 !important; }
        p  { color: #000 !important; }
      `,

      cleanHTML: {
        replaceNBSP: true,
        removeStyles: false,
        removeTagsAttrs: false,
        cleanOnPaste: true,
      },

      events: {
        beforePaste(event) {
          event.html = event.html.replace(/color:[^;"]+;?/g, "");
        },
      },

      controls: {
        font: {
          list: {
            "Roboto Medium,Arial,sans-serif": "Roboto",
            "Alata,Arial,sans-serif": "Alata",
          },
        },
      },

      toolbarAdaptive: false,
      imageDefaultWidth: "100%",

      buttons:
        "bold,italic,underline,strikethrough,|,ul,ol,|,outdent,indent,|,font,fontsize,brush,paragraph,|,image,video,table,link,|,align,undo,redo,|,hr,eraser,copyformat,|,symbol,fullsize,preview",

      buttonsMD: "bold,italic,underline,|,ul,ol,|,font,fontsize,|,image,link,|,align,undo,redo",

      buttonsSM: "bold,italic,|,ul,ol,|,image,link",

      buttonsXS: "bold,italic,|,image",
    }),
    []
  );

  const loadJobData = async () => {
    setIsLoading(true);
    setLoadError(null);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${backendUrl}/api/v1/cms/jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        const job = response.data.job;

        // Format the data to match form structure
        const formattedData = {
          title: job.title || "",
          location: job.location || "",
          type: job.type || "",
          remote: job.remote || false,
          salary: {
            min: job.salary?.min || "",
            max: job.salary?.max || "",
            currency: job.salary?.currency || "INR",
            period: job.salary?.period || "yearly",
          },
          experience: job.experience || "",
          description: job.description || "",
          fullDescription: job.fullDescription || "",
          responsibilities: job.responsibilities?.length > 0 ? job.responsibilities : [""],
          requirements: job.requirements?.length > 0 ? job.requirements : [""],
          benefits: job.benefits?.length > 0 ? job.benefits : [""],
          skills: job.skills || [],
          urgent: job.urgent || false,
          featured: job.featured || false,
          status: job.status || "draft",
          applicationDeadline: job.applicationDeadline ? job.applicationDeadline.split("T")[0] : "",
        };

        setFormData(formattedData);
        setOriginalData(formattedData);
      }
    } catch (error) {
      console.error("Error loading job:", error);
      setLoadError(error.response?.data?.message || "Failed to load job data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAutoSave = async () => {
    if (!hasChanges) return;

    setAutoSaveStatus("Saving...");

    try {
      const token = localStorage.getItem("token");
      const submitData = {
        ...formData,
        responsibilities: formData.responsibilities.filter((r) => r.trim()),
        requirements: formData.requirements.filter((r) => r.trim()),
        benefits: formData.benefits.filter((b) => b.trim()),
      };

      await axios.put(`${backendUrl}/api/v1/cms/jobs/${id}`, submitData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setAutoSaveStatus("Draft saved");
      setOriginalData(formData);
      setTimeout(() => setAutoSaveStatus(""), 2000);
    } catch (error) {
      console.error("Auto-save error:", error);
      setAutoSaveStatus("Save failed");
      setTimeout(() => setAutoSaveStatus(""), 3000);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === "checkbox" ? checked : value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleArrayChange = (field, index, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item)),
    }));
  };

  const addArrayItem = (field) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ""],
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleAddSkill = (skill = skillInput) => {
    const skillToAdd = skill.trim();
    if (skillToAdd && !formData.skills.includes(skillToAdd)) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, skillToAdd],
      }));
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const filteredSuggestions = suggestedSkills.filter(
    (skill) => skill.toLowerCase().includes(skillInput.toLowerCase()) && !formData.skills.includes(skill)
  );

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Job title is required";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.type) newErrors.type = "Job type is required";
    if (!formData.experience) newErrors.experience = "Experience level is required";
    if (!formData.salary.min) newErrors["salary.min"] = "Minimum salary is required";
    if (!formData.salary.max) newErrors["salary.max"] = "Maximum salary is required";
    if (Number(formData.salary.min) > Number(formData.salary.max)) {
      newErrors["salary.max"] = "Max salary must be greater than min";
    }
    if (!formData.description.trim()) newErrors.description = "Short description is required";
    if (!formData.fullDescription.trim()) newErrors.fullDescription = "Full description is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (status = formData.status) => {
    if (status === "published" && !validateForm()) {
      setActiveTab("basic");
      return;
    }

    setIsSaving(true);

    const submitData = {
      ...formData,
      status,
      responsibilities: formData.responsibilities.filter((r) => r.trim()),
      requirements: formData.requirements.filter((r) => r.trim()),
      benefits: formData.benefits.filter((b) => b.trim()),
    };

    try {
      const token = localStorage.getItem("token");
      await axios.put(`${backendUrl}/api/v1/cms/jobs/${id}`, submitData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setOriginalData(formData);
      setHasChanges(false);
      navigate("/job-list");
    } catch (error) {
      console.error("Error updating job:", error);
      alert(error.response?.data?.message || "Failed to update job. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this job? This action cannot be undone.")) {
      return;
    }

    setIsSaving(true);

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${backendUrl}/api/v1/cms/jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/job-list");
    } catch (error) {
      console.error("Error deleting job:", error);
      alert(error.response?.data?.message || "Failed to delete job. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleBackNavigation = () => {
    if (hasChanges) {
      setShowUnsavedModal(true);
      setPendingNavigation("/job-list");
    } else {
      navigate("/job-list");
    }
  };

  const confirmNavigation = () => {
    setShowUnsavedModal(false);
    if (pendingNavigation) {
      navigate(pendingNavigation);
    }
  };

  const getCurrencySymbol = (code) => {
    return currencies.find((c) => c.code === code)?.symbol || code;
  };

  const discardChanges = () => {
    setFormData(originalData);
    setHasChanges(false);
    setShowUnsavedModal(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading job data...</p>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to Load Job</h3>
          <p className="text-gray-500 mb-6">{loadError}</p>
          <div className="flex items-center justify-center gap-3">
            <Link to="/job-list" className="px-5 py-2.5 text-gray-700 bg-gray-100 hover:bg-gray-200 font-medium rounded-lg transition-colors">
              Back to Jobs
            </Link>
            <button onClick={loadJobData} className="px-5 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button onClick={handleBackNavigation} className="p-2 text-gray-500 hover:text-dark hover:bg-gray-100 rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-xl font-bold text-dark">Edit Job</h1>
                  {hasChanges && <span className="px-2 py-0.5 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">Unsaved changes</span>}
                </div>
                {autoSaveStatus && (
                  <p className={`text-xs flex items-center gap-1 ${autoSaveStatus === "Save failed" ? "text-red-600" : "text-green-600"}`}>
                    {autoSaveStatus === "Saving..." ? (
                      <svg className="w-3 h-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                    ) : autoSaveStatus === "Draft saved" ? (
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {autoSaveStatus}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowPreview(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-white bg-custom-gradient2 font-medium rounded-lg transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                Preview
              </button>
              <button
                onClick={handleDelete}
                disabled={isSaving}
                className="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 font-medium rounded-lg transition-colors disabled:opacity-50">
                Delete
              </button>
              <button
                onClick={() => handleSubmit("draft")}
                disabled={isSaving}
                className="px-4 py-2 text-white bg-custom-gradient2 font-medium rounded-lg transition-colors disabled:opacity-50">
                Save Draft
              </button>
              <button
                onClick={() => handleSubmit("published")}
                disabled={isSaving}
                className="flex items-center gap-2 px-5 py-2 bg-custom-gradient2 text-white font-medium rounded-lg transition-colors shadow-lg shadow-primary/25 disabled:opacity-50">
                {isSaving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {formData.status === "published" ? "Update" : "Publish"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-1 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Form */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow mb-6 overflow-hidden">
              <div className="flex shadow overflow-x-auto">
                {[
                  { id: "basic", label: "Basic Info", icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
                  {
                    id: "details",
                    label: "Job Details",
                    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                  },
                  {
                    id: "requirements",
                    label: "Requirements",
                    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
                  },
                  {
                    id: "benefits",
                    label: "Benefits & Skills",
                    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-4 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                      activeTab === tab.id ? "border-primary text-primary bg-primary/5" : "border-transparent text-gray-500"
                    }`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                    </svg>
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {/* Basic Info Tab */}
                {activeTab === "basic" && (
                  <div className="space-y-6">
                    {/* Job Title */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">
                        Job Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g., Senior Product Designer"
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${
                          errors.title ? "border-red-500" : "border-gray-200"
                        }`}
                      />
                      {errors.title && (
                        <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {errors.title}
                        </p>
                      )}
                    </div>

                    {/* Type */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-dark mb-2">
                          Job Type <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="type"
                          value={formData.type}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer ${
                            errors.type ? "border-red-500" : "border-gray-200"
                          }`}>
                          <option value="">Select job type</option>
                          {jobTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.type && <p className="mt-1 text-sm text-red-500">{errors.type}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-dark mb-2">
                          Experience Level <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="experience"
                          value={formData.experience}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer ${
                            errors.experience ? "border-red-500" : "border-gray-200"
                          }`}>
                          <option value="">Select experience</option>
                          {experienceLevels.map((exp) => (
                            <option key={exp} value={exp}>
                              {exp}
                            </option>
                          ))}
                        </select>
                        {errors.experience && <p className="mt-1 text-sm text-red-500">{errors.experience}</p>}
                      </div>
                    </div>

                    {/* Location */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-dark mb-2">
                          Location <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          placeholder="e.g., San Francisco, CA or Remote"
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${
                            errors.location ? "border-red-500" : "border-gray-200"
                          }`}
                        />
                        {errors.location && <p className="mt-1 text-sm text-red-500">{errors.location}</p>}
                      </div>
                    </div>

                    {/* Salary */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">
                        Salary Range <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div>
                          <select
                            name="salary.currency"
                            value={formData.salary.currency}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer">
                            {currencies.map((curr) => (
                              <option key={curr.code} value={curr.code}>
                                {curr.symbol} {curr.code}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <input
                            type="number"
                            name="salary.min"
                            value={formData.salary.min}
                            onChange={handleChange}
                            placeholder="Min"
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${
                              errors["salary.min"] ? "border-red-500" : "border-gray-200"
                            }`}
                          />
                        </div>
                        <div>
                          <input
                            type="number"
                            name="salary.max"
                            value={formData.salary.max}
                            onChange={handleChange}
                            placeholder="Max"
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${
                              errors["salary.max"] ? "border-red-500" : "border-gray-200"
                            }`}
                          />
                        </div>
                        <div>
                          <select
                            name="salary.period"
                            value={formData.salary.period}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer">
                            <option value="yearly">Per Year</option>
                            <option value="monthly">Per Month</option>
                            <option value="hourly">Per Hour</option>
                          </select>
                        </div>
                      </div>
                      {(errors["salary.min"] || errors["salary.max"]) && (
                        <p className="mt-1 text-sm text-red-500">{errors["salary.min"] || errors["salary.max"]}</p>
                      )}
                    </div>

                    {/* Toggles */}
                    <div className="flex flex-wrap gap-6 p-4 rounded-lg">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <div className="relative">
                          <input type="checkbox" name="remote" checked={formData.remote} onChange={handleChange} className="sr-only peer" />
                          <div className="w-11 h-6 bg-custom-gradient2 peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-dark">Remote Available</span>
                          <p className="text-xs text-gray-500">Allow remote work</p>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer">
                        <div className="relative">
                          <input type="checkbox" name="urgent" checked={formData.urgent} onChange={handleChange} className="sr-only peer" />
                          <div className="w-11 h-6 bg-custom-gradient2 peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-dark">Urgent Hiring</span>
                          <p className="text-xs text-gray-500">Mark as urgent</p>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer">
                        <div className="relative">
                          <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} className="sr-only peer" />
                          <div className="w-11 h-6 bg-custom-gradient2 peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-dark">Featured</span>
                          <p className="text-xs text-gray-500">Show in featured list</p>
                        </div>
                      </label>
                    </div>

                    {/* Status */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">Job Status</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full md:w-auto px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer">
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>

                    {/* Application Deadline */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">Application Deadline (Optional)</label>
                      <input
                        type="date"
                        name="applicationDeadline"
                        value={formData.applicationDeadline}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full md:w-auto px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                      <p className="mt-1 text-xs text-gray-500">Leave empty for no deadline</p>
                    </div>
                  </div>
                )}

                {/* Job Details Tab */}
                {activeTab === "details" && (
                  <div className="space-y-6">
                    {/* Short Description */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">
                        Short Description <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={3}
                        maxLength={500}
                        placeholder="Brief overview of the role that will appear in job listings..."
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none ${
                          errors.description ? "border-red-500" : "border-gray-200"
                        }`}
                      />
                      <div className="flex justify-between mt-1">
                        {errors.description ? (
                          <p className="text-sm text-red-500">{errors.description}</p>
                        ) : (
                          <p className="text-xs text-gray-400">This appears in job cards and search results</p>
                        )}
                        <p className={`text-xs ${formData.description.length > 450 ? "text-orange-500" : "text-gray-400"}`}>
                          {formData.description.length}/500
                        </p>
                      </div>
                    </div>

                    {/* Full Description */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">
                        Full Job Description <span className="text-red-500">*</span>
                      </label>
                      <JoditEditor
                        ref={editor}
                        value={formData.fullDescription}
                        config={config}
                        onBlur={(content) =>
                          handleChange({
                            target: {
                              name: "fullDescription",
                              value: content,
                              type: "text",
                            },
                          })
                        }
                      />
                      {errors.fullDescription && <p className="mt-1 text-sm text-red-500">{errors.fullDescription}</p>}
                    </div>

                    {/* Responsibilities */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">Key Responsibilities</label>
                      <div className="space-y-3">
                        {formData.responsibilities.map((item, index) => (
                          <div key={index} className="flex gap-2 group">
                            <div className="flex items-center justify-center w-8 h-10 text-xs font-medium text-gray-400">{index + 1}.</div>
                            <input
                              type="text"
                              value={item}
                              onChange={(e) => handleArrayChange("responsibilities", index, e.target.value)}
                              placeholder={`e.g., Lead design projects from concept to completion`}
                              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            />
                            {formData.responsibilities.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeArrayItem("responsibilities", index)}
                                className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addArrayItem("responsibilities")}
                          className="flex items-center gap-2 px-4 py-2.5 text-primary hover:bg-primary/5 font-medium rounded-lg transition-colors w-full justify-center border-2 border-dashed border-gray-200 hover:border-primary">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Add Responsibility
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Requirements Tab */}
                {activeTab === "requirements" && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">Requirements & Qualifications</label>
                      <p className="text-xs text-gray-500 mb-4">List the must-have and nice-to-have qualifications for this role</p>
                      <div className="space-y-3">
                        {formData.requirements.map((item, index) => (
                          <div key={index} className="flex gap-2 group">
                            <div className="flex items-center justify-center w-8 h-10">
                              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                            </div>
                            <input
                              type="text"
                              value={item}
                              onChange={(e) => handleArrayChange("requirements", index, e.target.value)}
                              placeholder={`e.g., 5+ years of experience in product design`}
                              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            />
                            {formData.requirements.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeArrayItem("requirements", index)}
                                className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addArrayItem("requirements")}
                          className="flex items-center gap-2 px-4 py-2.5 text-primary hover:bg-primary/5 font-medium rounded-lg transition-colors w-full justify-center border-2 border-dashed border-gray-200 hover:border-primary">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Add Requirement
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Benefits & Skills Tab */}
                {activeTab === "benefits" && (
                  <div className="space-y-6">
                    {/* Benefits */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">Benefits & Perks</label>
                      <p className="text-xs text-gray-500 mb-4">What makes working here great?</p>
                      <div className="space-y-3">
                        {formData.benefits.map((item, index) => (
                          <div key={index} className="flex gap-2 group">
                            <div className="flex items-center justify-center w-8 h-10">
                              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <input
                              type="text"
                              value={item}
                              onChange={(e) => handleArrayChange("benefits", index, e.target.value)}
                              placeholder={`e.g., Health insurance, Remote work, Learning budget`}
                              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            />
                            {formData.benefits.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeArrayItem("benefits", index)}
                                className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addArrayItem("benefits")}
                          className="flex items-center gap-2 px-4 py-2.5 text-primary hover:bg-primary/5 font-medium rounded-lg transition-colors w-full justify-center border-2 border-dashed border-gray-200 hover:border-primary">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Add Benefit
                        </button>
                      </div>
                    </div>

                    {/* Skills */}
                    <div>
                      <label className="block text-sm font-medium text-dark mb-2">Required Skills</label>
                      <p className="text-xs text-gray-500 mb-4">Add skills that candidates should have</p>

                      {/* Current Skills */}
                      {formData.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {formData.skills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium group">
                              {skill}
                              <button
                                type="button"
                                onClick={() => handleRemoveSkill(skill)}
                                className="w-4 h-4 rounded-full hover:bg-primary/20 flex items-center justify-center">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Add Skill Input */}
                      <div className="relative">
                        <input
                          type="text"
                          value={skillInput}
                          onChange={(e) => {
                            setSkillInput(e.target.value);
                            setShowSkillSuggestions(true);
                          }}
                          onKeyDown={handleKeyDown}
                          onFocus={() => setShowSkillSuggestions(true)}
                          onBlur={() => setTimeout(() => setShowSkillSuggestions(false), 200)}
                          placeholder="Type a skill and press Enter..."
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddSkill()}
                          className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-custom-gradient2 text-white text-sm font-medium rounded-md hover:bg-primary/90 transition-colors">
                          Add
                        </button>
                      </div>

                      {/* Quick Add Suggestions */}
                      <div className="mt-4">
                        <p className="text-xs text-gray-500 mb-2">Quick add:</p>
                        <div className="flex flex-wrap gap-2">
                          {suggestedSkills
                            .filter((skill) => !formData.skills.includes(skill))
                            .slice(0, 8)
                            .map((skill) => (
                              <button
                                key={skill}
                                type="button"
                                onClick={() => handleAddSkill(skill)}
                                className="px-3 py-1.5 text-xs font-medium text-white bg-custom-gradient2 rounded-full transition-colors">
                                + {skill}
                              </button>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  const tabs = ["basic", "details", "requirements", "benefits"];
                  const currentIndex = tabs.indexOf(activeTab);
                  if (currentIndex > 0) setActiveTab(tabs[currentIndex - 1]);
                }}
                disabled={activeTab === "basic"}
                className="flex items-center gap-2 px-4 py-2 text-dark hover:text-black disabled:opacity-50 disabled:cursor-not-allowed">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Previous
              </button>
              <button
                type="button"
                onClick={() => {
                  const tabs = ["basic", "details", "requirements", "benefits"];
                  const currentIndex = tabs.indexOf(activeTab);
                  if (currentIndex < tabs.length - 1) setActiveTab(tabs[currentIndex + 1]);
                }}
                disabled={activeTab === "benefits"}
                className="flex items-center gap-2 px-4 py-2 text-dark hover:text-black disabled:opacity-50 disabled:cursor-not-allowed">
                Next
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Sidebar - Preview Card */}
          <div className="lg:w-80">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-sm font-semibold text-black mb-4 flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  Live Preview
                </h3>

                {/* Mini Job Card Preview */}
                <div className="p-4 rounded-lg border border-gray-200">
                  <div className="flex items-start gap-2 mb-2">
                    <h4 className="font-semibold text-black text-sm line-clamp-1">{formData.title || "Job Title"}</h4>
                    {formData.urgent && (
                      <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-red-100 text-red-600 rounded shrink-0">Urgent</span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500 mb-3">
                    <span>{formData.location || "Location"}</span>
                  </div>

                  <p className="text-xs text-gray-600 line-clamp-2 mb-3">{formData.description || "Job description will appear here..."}</p>

                  {formData.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {formData.skills.slice(0, 3).map((skill) => (
                        <span key={skill} className="px-2 py-0.5 bg-gray-200 rounded text-[10px] font-medium">
                          {skill}
                        </span>
                      ))}
                      {formData.skills.length > 3 && <span className="text-[10px] text-gray-400">+{formData.skills.length - 3}</span>}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex gap-2">
                      {formData.type && (
                        <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-medium rounded">{formData.type}</span>
                      )}
                      {formData.remote && <span className="px-2 py-0.5 bg-green-100 text-green-600 text-[10px] font-medium rounded">Remote</span>}
                    </div>
                    {formData.salary.min && formData.salary.max && (
                      <span className="text-[10px] font-bold text-black">
                        {getCurrencySymbol(formData.salary.currency)}
                        {(formData.salary.min / 1000).toFixed(0)}k - {getCurrencySymbol(formData.salary.currency)}
                        {(formData.salary.max / 1000).toFixed(0)}k
                      </span>
                    )}
                  </div>
                </div>

                {/* Current Status */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <h4 className="text-xs font-medium text-gray-500 mb-3">Current Status</h4>
                  <div
                    className={`inline-flex px-3 py-1.5 text-sm font-semibold rounded-full ${
                      formData.status === "published"
                        ? "bg-green-100 text-green-700"
                        : formData.status === "draft"
                        ? "bg-yellow-100 text-yellow-700"
                        : formData.status === "closed"
                        ? "bg-gray-100 text-gray-600"
                        : "bg-red-100 text-red-600"
                    }`}>
                    {formData.status.charAt(0).toUpperCase() + formData.status.slice(1)}
                  </div>
                </div>

                {/* Completion Status */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <h4 className="text-xs font-medium text-gray-500 mb-3">Completion</h4>
                  <div className="space-y-2">
                    {[
                      { label: "Basic Info", complete: formData.title && formData.type },
                      { label: "Location & Salary", complete: formData.location && formData.salary.min && formData.salary.max },
                      { label: "Description", complete: formData.description && formData.fullDescription },
                      { label: "Requirements", complete: formData.requirements.some((r) => r.trim()) },
                      { label: "Skills", complete: formData.skills.length > 0 },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center ${
                            item.complete ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                          }`}>
                          {item.complete ? (
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <div className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                        </div>
                        <span className={`text-xs ${item.complete ? "text-black" : "text-gray-400"}`}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setShowPreview(true)}
                    className="w-full py-2.5 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    Full Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowPreview(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-black">Job Preview</h3>
              <button onClick={() => setShowPreview(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              {/* Preview Content */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-black">{formData.title || "Job Title"}</h1>
                  {formData.urgent && <span className="px-2 py-1 text-xs font-bold uppercase bg-red-100 text-red-600 rounded">Urgent</span>}
                  {formData.featured && <span className="px-2 py-1 text-xs font-bold uppercase bg-yellow-100 text-yellow-600 rounded">Featured</span>}
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                    </svg>
                    {formData.location || "Location"}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    {formData.type || "Job Type"}
                  </span>
                  {formData.remote && (
                    <span className="flex items-center gap-1 text-green-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Remote
                    </span>
                  )}
                </div>
              </div>

              {formData.salary.min && formData.salary.max && (
                <div className="mb-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700 font-medium">
                    {getCurrencySymbol(formData.salary.currency)}
                    {Number(formData.salary.min).toLocaleString()} - {getCurrencySymbol(formData.salary.currency)}
                    {Number(formData.salary.max).toLocaleString()} / {formData.salary.period}
                  </p>
                </div>
              )}

              {formData.skills.length > 0 && (
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {formData.fullDescription && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-black mb-3">About the Role</h3>
                  <div className="text-gray-600 prose max-w-none" dangerouslySetInnerHTML={{ __html: formData.fullDescription }}></div>
                </div>
              )}

              {formData.responsibilities.some((r) => r.trim()) && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-black mb-3">Responsibilities</h3>
                  <ul className="space-y-2">
                    {formData.responsibilities
                      .filter((r) => r.trim())
                      .map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-600">
                          <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                  </ul>
                </div>
              )}

              {formData.requirements.some((r) => r.trim()) && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-black mb-3">Requirements</h3>
                  <ul className="space-y-2">
                    {formData.requirements
                      .filter((r) => r.trim())
                      .map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-600">
                          <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {item}
                        </li>
                      ))}
                  </ul>
                </div>
              )}

              {formData.benefits.some((b) => b.trim()) && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-black mb-3">Benefits & Perks</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {formData.benefits
                      .filter((b) => b.trim())
                      .map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-gray-600">
                          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Unsaved Changes Modal */}
      {showUnsavedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setShowUnsavedModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-yellow-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Unsaved Changes</h3>
              <p className="text-gray-500 mb-6">You have unsaved changes. Do you want to save them before leaving?</p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={discardChanges}
                  className="px-5 py-2.5 text-gray-700 bg-gray-100 hover:bg-gray-200 font-medium rounded-lg transition-colors">
                  Discard
                </button>
                <button
                  onClick={() => setShowUnsavedModal(false)}
                  className="px-5 py-2.5 text-gray-700 bg-gray-100 hover:bg-gray-200 font-medium rounded-lg transition-colors">
                  Continue Editing
                </button>
                <button
                  onClick={() => {
                    handleSubmit(formData.status);
                  }}
                  className="px-5 py-2.5 text-white bg-primary hover:bg-primary/90 font-medium rounded-lg transition-colors">
                  Save & Exit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
