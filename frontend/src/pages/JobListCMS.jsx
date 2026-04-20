import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import getSymbolFromCurrency from "currency-symbol-map";
import axios from "axios";
import { backendUrl } from "../backendUrl";

const statusColors = {
  published: "bg-green-100 text-green-700 ",
  draft: "bg-yellow-100 text-yellow-700  ",
  closed: "bg-gray-100 text-gray-600  ",
};

const statuses = ["All", "published", "draft", "closed"];
const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Internship", "Freelance"];

export default function JobListCMS() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedRemote, setSelectedRemote] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedJobs, setSelectedJobs] = useState([]);
  const [viewMode, setViewMode] = useState("table"); // table or grid
  const [isLoading, setIsLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [salaryRange, setSalaryRange] = useState({ min: "", max: "" });
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  // Stats
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    draft: 0,
    closed: 0,
    totalApplications: 0,
    totalViews: 0,
  });

  // Fetch jobs from backend
  const fetchJobs = useCallback(async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${backendUrl}/api/v1/cms/jobs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        const fetchedJobs = response.data.jobs.map((job) => ({
          ...job,
          _id: job._id,
          applicationsCount: job.applicationsCount || 0,
          views: job.views || 0,
        }));
        setJobs(fetchedJobs);
        calculateStats(fetchedJobs);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
      // Fallback to empty array if API fails
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Calculate stats from jobs
  const calculateStats = (jobsData) => {
    setStats({
      total: jobsData.length,
      published: jobsData.filter((j) => j.status === "published").length,
      draft: jobsData.filter((j) => j.status === "draft").length,
      closed: jobsData.filter((j) => j.status === "closed").length,
      totalApplications: jobsData.reduce((acc, j) => acc + (j.applicationsCount || 0), 0),
      totalViews: jobsData.reduce((acc, j) => acc + (j.views || 0), 0),
    });
  };

  // Fetch jobs on component mount
  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Filter and sort
  useEffect(() => {
    let result = [...jobs];

    // Search filter
    if (searchQuery) {
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }


    // Status filter
    if (selectedStatus !== "All") {
      result = result.filter((job) => job.status === selectedStatus);
    }

    // Job type filter
    if (selectedType !== "All") {
      result = result.filter((job) => job.type === selectedType);
    }

    // Remote filter
    if (selectedRemote !== "All") {
      if (selectedRemote === "Remote") {
        result = result.filter((job) => job.remote === true);
      } else if (selectedRemote === "On-site") {
        result = result.filter((job) => job.remote === false);
      }
    }

    // Salary range filter
    if (salaryRange.min) {
      result = result.filter((job) => job.salary && job.salary.min >= Number(salaryRange.min));
    }
    if (salaryRange.max) {
      result = result.filter((job) => job.salary && job.salary.max <= Number(salaryRange.max));
    }

    // Date range filter
    if (dateRange.from) {
      result = result.filter((job) => new Date(job.createdAt) >= new Date(dateRange.from));
    }
    if (dateRange.to) {
      result = result.filter((job) => new Date(job.createdAt) <= new Date(dateRange.to));
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "applications":
          return (b.applicationsCount || 0) - (a.applicationsCount || 0);
        case "views":
          return (b.views || 0) - (a.views || 0);
        case "title":
          return a.title.localeCompare(b.title);
        case "salary-high":
          return (b.salary?.max || 0) - (a.salary?.max || 0);
        case "salary-low":
          return (a.salary?.min || 0) - (b.salary?.min || 0);
        default:
          return 0;
      }
    });

    setFilteredJobs(result);
    setTotalPages(Math.ceil(result.length / itemsPerPage));
    // Reset to first page when filters change
    setCurrentPage(1);
  }, [jobs, searchQuery, selectedStatus, selectedType, selectedRemote, sortBy, salaryRange, dateRange, itemsPerPage]);

  // Get paginated jobs
  const getPaginatedJobs = () => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredJobs.slice(startIndex, endIndex);
  };

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedJobs(getPaginatedJobs().map((j) => j._id));
    } else {
      setSelectedJobs([]);
    }
  };

  const handleSelectJob = (id) => {
    setSelectedJobs((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  // Update job status via API
  const updateJobStatus = async (jobId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `${backendUrl}/api/v1/cms/jobs/${jobId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return true;
    } catch (error) {
      console.error("Error updating job status:", error);
      return false;
    }
  };

  // Handle single job status change
  const handleStatusChange = async (jobId, newStatus) => {
    setIsLoading(true);
    const success = await updateJobStatus(jobId, newStatus);
    if (success) {
      setJobs((prev) => prev.map((j) => (j._id === jobId ? { ...j, status: newStatus } : j)));
      calculateStats(jobs.map((j) => (j._id === jobId ? { ...j, status: newStatus } : j)));
    }
    setIsLoading(false);
  };

  const handleBulkAction = async (action) => {
    if (selectedJobs.length === 0) return;

    setIsLoading(true);

    if (action === "delete") {
      // Delete jobs via API
      const token = localStorage.getItem("token");
      const deletePromises = selectedJobs.map((jobId) =>
        axios.delete(`${backendUrl}/api/v1/cms/jobs/${jobId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
      );

      try {
        await Promise.all(deletePromises);
        setJobs((prev) => prev.filter((j) => !selectedJobs.includes(j._id)));
      } catch (error) {
        console.error("Error deleting jobs:", error);
      }
    } else if (action === "publish" || action === "draft" || action === "close") {
      const statusMap = {
        publish: "published",
        draft: "draft",
        close: "closed",
      };
      const newStatus = statusMap[action];

      const updatePromises = selectedJobs.map((jobId) => updateJobStatus(jobId, newStatus));

      try {
        await Promise.all(updatePromises);
        setJobs((prev) => prev.map((j) => (selectedJobs.includes(j._id) ? { ...j, status: newStatus } : j)));
      } catch (error) {
        console.error("Error updating job statuses:", error);
      }
    }

    setSelectedJobs([]);
    setIsLoading(false);
    // Recalculate stats
    calculateStats(jobs);
  };

  const handleDeleteJob = async () => {
    if (!jobToDelete) return;
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${backendUrl}/api/v1/cms/jobs/${jobToDelete}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setJobs((prev) => prev.filter((j) => j._id !== jobToDelete));
      calculateStats(jobs.filter((j) => j._id !== jobToDelete));
    } catch (error) {
      console.error("Error deleting job:", error);
    }

    setShowDeleteModal(false);
    setJobToDelete(null);
    setIsLoading(false);
  };

  const handleDuplicateJob = async (job) => {
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      const duplicateData = {
        ...job,
        title: `${job.title} (Copy)`,
        status: "draft",
        applicationsCount: 0,
        views: 0,
      };
      // Remove _id to create new document
      delete duplicateData._id;
      delete duplicateData.createdAt;
      delete duplicateData.updatedAt;

      const response = await axios.post(`${backendUrl}/api/v1/cms/jobs`, duplicateData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.data.success) {
        const newJob = {
          ...response.data.job,
          applicationsCount: 0,
          views: 0,
        };
        setJobs((prev) => [newJob, ...prev]);
        calculateStats([newJob, ...jobs]);
      }
    } catch (error) {
      console.error("Error duplicating job:", error);
    }

    setIsLoading(false);
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedStatus("All");
    setSelectedType("All");
    setSelectedRemote("All");
    setSalaryRange({ min: "", max: "" });
    setDateRange({ from: "", to: "" });
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const paginatedJobs = getPaginatedJobs();

  return (
    <div className="min-h-screen bg-secondary ">
      {/* Header */}
      <div className="bg-white  border-b border-gray-200 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 ">Job Listings</h1>
              <p className="mt-1 text-sm text-gray-500 ">Manage and track all your job postings</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchJobs}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-gray-600 bg-gray-100 font-medium rounded-lg hover:bg-gray-200 transition-colors"
                disabled={isLoading}>
                <svg className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Refresh
              </button>
              <Link
                to="/create-job"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Create Job
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-white  rounded-xl p-4 border border-gray-100 ">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 ">{stats.total}</p>
                <p className="text-xs text-gray-500 ">Total Jobs</p>
              </div>
            </div>
          </div>

          <div className="bg-white  rounded-xl p-4 border border-gray-100 ">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 ">{stats.published}</p>
                <p className="text-xs text-gray-500 ">Published</p>
              </div>
            </div>
          </div>

          <div className="bg-white  rounded-xl p-4 border border-gray-100 ">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-100  flex items-center justify-center">
                <svg className="w-5 h-5 text-yellow-600 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 ">{stats.draft}</p>
                <p className="text-xs text-gray-500 ">Drafts</p>
              </div>
            </div>
          </div>

          <div className="bg-white  rounded-xl p-4 border border-gray-100 ">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100  flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-600 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 ">{stats.closed}</p>
                <p className="text-xs text-gray-500 ">Closed</p>
              </div>
            </div>
          </div>

          <div className="bg-white  rounded-xl p-4 border border-gray-100 ">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100  flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 ">{stats.totalApplications}</p>
                <p className="text-xs text-gray-500 ">Applications</p>
              </div>
            </div>
          </div>

          <div className="bg-white  rounded-xl p-4 border border-gray-100 ">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-indigo-600 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 ">{stats.totalViews}</p>
                <p className="text-xs text-gray-500 ">Total Views</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters & Actions Bar */}
        <div className="bg-white  rounded-xl border border-gray-100  p-4 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50  border border-gray-200  rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2.5 bg-gray-50  border border-gray-200  rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none cursor-pointer">
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === "All" ? "All Status" : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 bg-gray-50  border border-gray-200  rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none cursor-pointer">
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="applications">Most Applications</option>
                <option value="views">Most Views</option>
                <option value="title">Title A-Z</option>
                <option value="salary-high">Salary: High to Low</option>
                <option value="salary-low">Salary: Low to High</option>
              </select>

              {/* Advanced Filters Toggle */}
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg transition-colors ${
                  showAdvancedFilters ? "bg-primary text-white border-primary" : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                }`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
                Filters
              </button>

              {/* View Toggle */}
              <div className="flex items-center bg-gray-100  rounded-lg p-1">
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-2 rounded-md transition-colors ${viewMode === "table" ? "bg-white  shadow-sm" : "hover:bg-gray-200 "}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-white  shadow-sm" : "hover:bg-gray-200 "}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Advanced Filters Panel */}
          {showAdvancedFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100 ">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Job Type Filter */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Job Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none cursor-pointer text-sm">
                    {jobTypes.map((type) => (
                      <option key={type} value={type}>
                        {type === "All" ? "All Types" : type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Remote Filter */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Work Location</label>
                  <select
                    value={selectedRemote}
                    onChange={(e) => setSelectedRemote(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none cursor-pointer text-sm">
                    <option value="All">All Locations</option>
                    <option value="Remote">Remote Only</option>
                    <option value="On-site">On-site Only</option>
                  </select>
                </div>

                {/* Salary Range Filter */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Salary Range</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={salaryRange.min}
                      onChange={(e) => setSalaryRange((prev) => ({ ...prev, min: e.target.value }))}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
                    />
                    <span className="text-gray-400">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={salaryRange.max}
                      onChange={(e) => setSalaryRange((prev) => ({ ...prev, max: e.target.value }))}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Date Range Filter */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Posted Date</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      value={dateRange.from}
                      onChange={(e) => setDateRange((prev) => ({ ...prev, from: e.target.value }))}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
                    />
                    <span className="text-gray-400">-</span>
                    <input
                      type="date"
                      value={dateRange.to}
                      onChange={(e) => setDateRange((prev) => ({ ...prev, to: e.target.value }))}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button onClick={clearAllFilters} className="text-sm text-primary hover:text-primary/80 font-medium">
                  Clear All Filters
                </button>
              </div>
            </div>
          )}

          {/* Bulk Actions */}
          {selectedJobs.length > 0 && (
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 ">
              <span className="text-sm text-gray-600 ">{selectedJobs.length} selected</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleBulkAction("publish")}
                  className="px-3 py-1.5 text-sm font-medium text-green-600 bg-green-50 hover:bg-green-100  rounded-lg transition-colors">
                  Publish
                </button>
                <button
                  onClick={() => handleBulkAction("draft")}
                  className="px-3 py-1.5 text-sm font-medium text-yellow-600 bg-yellow-50 hover:bg-yellow-100  rounded-lg transition-colors">
                  Draft
                </button>
                <button
                  onClick={() => handleBulkAction("close")}
                  className="px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200  rounded-lg transition-colors">
                  Close
                </button>
                <button
                  onClick={() => handleBulkAction("delete")}
                  className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
                  Delete
                </button>
              </div>
              <button onClick={() => setSelectedJobs([])} className="ml-auto text-sm text-gray-500 hover:text-gray-700 ">
                Clear selection
              </button>
            </div>
          )}
        </div>

        {/* Results Count & Pagination Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
          <p className="text-sm text-gray-600 ">
            Showing <span className="font-medium">{filteredJobs.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}</span>
            {" - "}
            <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredJobs.length)}</span> of{" "}
            <span className="font-medium">{filteredJobs.length}</span> jobs
          </p>
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-500">Items per page:</label>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm cursor-pointer">
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>

        {/* Job Listings */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="bg-white  rounded-xl border border-gray-100  p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100  flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900  mb-2">No jobs found</h3>
            <p className="text-gray-500  mb-4">Try adjusting your search or filter criteria</p>
            <button onClick={clearAllFilters} className="text-primary hover:text-primary/80 font-medium">
              Clear all filters
            </button>
          </div>
        ) : viewMode === "table" ? (
          /* Table View */
          <div className="bg-white  rounded-xl border border-gray-100  overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 /50 border-b border-gray-100 ">
                    <th className="px-4 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedJobs.length === paginatedJobs.length && paginatedJobs.length > 0}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500  uppercase tracking-wider">Job Title</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500  uppercase tracking-wider">Location</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500  uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500  uppercase tracking-wider">Applications</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500  uppercase tracking-wider">Posted</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500  uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedJobs.map((job) => (
                    <tr key={job._id} className={`hover:bg-gray-50  transition-colors ${selectedJobs.includes(job._id) ? "bg-primary/5" : ""}`}>
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={selectedJobs.includes(job._id)}
                          onChange={() => handleSelectJob(job._id)}
                          className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <Link to={`/cms/jobs/${job._id}`} className="font-semibold text-gray-900  hover:text-primary transition-colors">
                                {job.title}
                              </Link>
                              {job.urgent && (
                                <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase bg-red-100 text-red-600 rounded">Urgent</span>
                              )}
                              {job.featured && (
                                <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase bg-yellow-100 text-yellow-600   rounded">
                                  Featured
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 ">
                              <span>{job.type}</span>
                              {job.remote && (
                                <>
                                  <span>•</span>
                                  <span className="text-green-600 ">Remote</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">{job.location}</td>
                      <td className="px-4 py-4">
                        <select
                          value={job.status}
                          onChange={(e) => handleStatusChange(job._id, e.target.value)}
                          className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full border-0 cursor-pointer ${
                            statusColors[job.status]
                          }`}>
                          <option value="published">Published</option>
                          <option value="draft">Draft</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1.5 text-gray-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            {job.applicationsCount || 0}
                          </div>
                          <div className="flex items-center gap-1.5 text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                            {job.views || 0}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-500 ">{formatDate(job.createdAt)}</td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            to={`/edit-job/${job._id}`}
                            className="p-2 text-gray-500 hover:text-primary hover:bg-gray-100 rounded-lg transition-colors"
                            title="Edit">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </Link>
                          <button
                            onClick={() => handleDuplicateJob(job)}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Duplicate">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={() => {
                              setJobToDelete(job._id);
                              setShowDeleteModal(true);
                            }}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Delete">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />  
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedJobs.map((job) => (
              <div
                key={job._id}
                className={`bg-white  rounded-xl border border-gray-100  p-5 hover:shadow-lg transition-all ${
                  selectedJobs.includes(job._id) ? "ring-2 ring-primary" : ""
                }`}>
                <div className="flex items-start justify-between mb-3">
                  <input
                    type="checkbox"
                    checked={selectedJobs.includes(job._id)}
                    onChange={() => handleSelectJob(job._id)}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <select
                    value={job.status}
                    onChange={(e) => handleStatusChange(job._id, e.target.value)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-full border-0 cursor-pointer ${statusColors[job.status]}`}>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Link to={`/cms/jobs/${job._id}`} className="font-semibold text-lg text-gray-900  hover:text-primary transition-colors">
                      {job.title}
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {job.urgent && <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase bg-red-100 text-red-600 rounded">Urgent</span>}
                    {job.featured && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase bg-yellow-100 text-yellow-600   rounded">Featured</span>
                    )}
                    {job.remote && <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase bg-green-100 text-green-600  rounded">Remote</span>}
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm text-gray-600 ">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.location}
                  </div>
                  {job.salary && (
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {getSymbolFromCurrency(job.salary.currency)}
                      {(job.salary.min / 1000).toFixed(0)}k – {getSymbolFromCurrency(job.salary.currency)}
                      {(job.salary.max / 1000).toFixed(0)}k
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 ">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      {job.applicationsCount || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      {job.views || 0}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Link
                      to={`/edit-job/${job._id}`}
                      className="p-2 text-gray-500 hover:text-primary hover:bg-gray-100 rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </Link>
                    <button
                      onClick={() => handleDuplicateJob(job)}
                      className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => {
                        setJobToDelete(job._id);
                        setShowDeleteModal(true);
                      }}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {filteredJobs.length > 0 && totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 bg-white rounded-xl border border-gray-100 p-4">
            <p className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </p>
            <div className="flex items-center gap-1">
              {/* Previous Button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg transition-colors ${
                  currentPage === 1 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:bg-gray-100"
                }`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Page Numbers */}
              {getPageNumbers().map((page, index) =>
                page === "..." ? (
                  <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-400">
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`min-w-40 h-10 rounded-lg font-medium transition-colors ${
                      currentPage === page ? "bg-primary text-white" : "text-gray-600 hover:bg-gray-100"
                    }`}>
                    {page}
                  </button>
                )
              )}

              {/* Next Button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg transition-colors ${
                  currentPage === totalPages ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:bg-gray-100"
                }`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)} />
          <div className="relative bg-white  rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900  mb-2">Delete Job</h3>
              <p className="text-gray-500  mb-6">Are you sure you want to delete this job? This action cannot be undone.</p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-5 py-2.5 text-gray-700 bg-gray-100  hover:bg-gray-200  font-medium rounded-lg transition-colors">
                  Cancel
                </button>
                <button
                  onClick={handleDeleteJob}
                  className="px-5 py-2.5 text-white bg-red-600 hover:bg-red-700 font-medium rounded-lg transition-colors">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
