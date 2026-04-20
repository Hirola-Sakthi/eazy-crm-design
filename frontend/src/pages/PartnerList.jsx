import React, { useEffect, useState } from "react";
import { backendUrl } from "../backendUrl";
import { PartnerDetailModal } from "../components/PartnerDetailModal";

export function PartnerList() {
  const [loading, setLoading] = useState(true);
  const [partners, setPartners] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [itemsPerPage, setItemsPerPage] = useState(10);

  async function load(page = 1) {
    setLoading(true);
    const token = localStorage.getItem("token");
    const res = await fetch(`${backendUrl}/api/v1/cms/partners?search=${search}&status=${statusFilter}&page=${page}&limit=${itemsPerPage}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const json = await res.json();
    const partnerData = json.partners || [];
    setPartners(partnerData);

    if (json.pagination) {
      setPagination(json.pagination);
    }

    // Fetch stats separately (without filters) for accurate counts
    await loadStats();

    setLoading(false);
  }

  async function loadStats() {
    const token = localStorage.getItem("token");
    const res = await fetch(`${backendUrl}/api/v1/cms/partners?limit=1000`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const json = await res.json();
    const allPartners = json.partners || [];

    setStats({
      total: json.pagination?.totalItems || allPartners.length,
      pending: allPartners.filter((p) => p.status === "pending").length,
      approved: allPartners.filter((p) => p.status === "approved").length,
      rejected: allPartners.filter((p) => p.status === "rejected").length,
    });
  }

  useEffect(() => {
    load(1);
  }, [search, statusFilter, itemsPerPage]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      load(newPage);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const { currentPage, totalPages } = pagination;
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

  if (loading && partners.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <svg className="animate-spin h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-primary-dark font-medium">Loading partners...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary-dark">Partners</h1>
              <p className="text-dark-text mt-1">Manage your partner applications</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text text-sm font-medium">Total Partners</p>
                <p className="text-3xl font-bold text-primary-dark mt-2">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text text-sm font-medium">Pending</p>
                <p className="text-3xl font-bold text-primary-dark mt-2">{stats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text text-sm font-medium">Approved</p>
                <p className="text-3xl font-bold text-primary-dark mt-2">{stats.approved}</p>
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text text-sm font-medium">Rejected</p>
                <p className="text-3xl font-bold text-primary-dark mt-2">{stats.rejected}</p>
              </div>
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-dark-text mb-2">Search</label>
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  placeholder="Search partners..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-light-bg text-primary-dark border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="md:w-48">
              <label className="block text-sm font-medium text-dark-text mb-2">Status</label>
              <select
                className="w-full px-4 py-3 rounded-xl bg-light-bg text-primary-dark border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="md:w-48">
              <label className="block text-sm font-medium text-dark-text mb-2">Items per page</label>
              <select
                className="w-full px-4 py-3 rounded-xl bg-light-bg text-primary-dark border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {!loading && partners.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-primary-dark mb-2">No partners found</h3>
            <p className="text-dark-text">No partner applications match your current filters</p>
          </div>
        )}

        {/* Partners Table */}
        {partners.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-primary-dark">Partner Applications</h2>
              <p className="text-sm text-dark-text">
                Showing {(pagination.currentPage - 1) * pagination.itemsPerPage + 1} -{" "}
                {Math.min(pagination.currentPage * pagination.itemsPerPage, pagination.totalItems)} of {pagination.totalItems} partners
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-light-bg">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text uppercase tracking-wider">Company</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text uppercase tracking-wider">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text uppercase tracking-wider">Number</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-dark-text uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {partners.map((p) => (
                    <tr key={p._id} className="hover:bg-light-bg transition-colors">
                      <td className="px-6 py-1">
                        <p className="text-sm font-semibold text-primary-dark">{p.fullName}</p>
                      </td>
                      <td className="px-6 py-1">
                        <p className="text-sm text-primary">{p.companyName}</p>
                      </td>
                      <td className="px-6 py-1">
                        <p className="text-sm text-primary">{p.email}</p>
                      </td>
                      <td className="px-6 py-1">
                        <p className="text-sm text-primary">{p.phone}</p>
                      </td>
                      <td className="px-6 py-1">
                        <span
                          className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full capitalize ${
                            p.status === "approved"
                              ? "bg-green-100 text-green-700"
                              : p.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : p.status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-gray-100 text-gray-700"
                          }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-1 text-right">
                        <button
                          onClick={() => setSelected(p)}
                          className="px-4 py-1 cursor-pointer bg-custom-gradient2 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-dark-text">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </div>
                <div className="flex items-center space-x-2">
                  {/* First Page */}
                  <button
                    onClick={() => handlePageChange(1)}
                    disabled={!pagination.hasPrevPage}
                    className={`p-2 rounded-lg border ${
                      pagination.hasPrevPage ? "border-gray-200 text-primary hover:bg-light-bg" : "border-gray-100 text-gray-300 cursor-not-allowed"
                    } transition-colors`}
                    title="First page">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                    </svg>
                  </button>

                  {/* Previous Page */}
                  <button
                    onClick={() => handlePageChange(pagination.currentPage - 1)}
                    disabled={!pagination.hasPrevPage}
                    className={`p-2 rounded-lg border ${
                      pagination.hasPrevPage ? "border-gray-200 text-primary hover:bg-light-bg" : "border-gray-100 text-gray-300 cursor-not-allowed"
                    } transition-colors`}
                    title="Previous page">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  {/* Page Numbers */}
                  <div className="flex items-center space-x-1">
                    {getPageNumbers().map((page, index) =>
                      page === "..." ? (
                        <span key={`ellipsis-${index}`} className="px-3 py-2 text-dark-text">
                          ...
                        </span>
                      ) : (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            pagination.currentPage === page
                              ? "bg-custom-gradient2 text-white"
                              : "border border-gray-200 text-primary hover:bg-light-bg"
                          }`}>
                          {page}
                        </button>
                      )
                    )}
                  </div>

                  {/* Next Page */}
                  <button
                    onClick={() => handlePageChange(pagination.currentPage + 1)}
                    disabled={!pagination.hasNextPage}
                    className={`p-2 rounded-lg border ${
                      pagination.hasNextPage ? "border-gray-200 text-primary hover:bg-light-bg" : "border-gray-100 text-gray-300 cursor-not-allowed"
                    } transition-colors`}
                    title="Next page">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {/* Last Page */}
                  <button
                    onClick={() => handlePageChange(pagination.totalPages)}
                    disabled={!pagination.hasNextPage}
                    className={`p-2 rounded-lg border ${
                      pagination.hasNextPage ? "border-gray-200 text-primary hover:bg-light-bg" : "border-gray-100 text-gray-300 cursor-not-allowed"
                    } transition-colors`}
                    title="Last page">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {selected && <PartnerDetailModal partner={selected} onClose={() => setSelected(null)} refresh={() => load(pagination.currentPage)} />}
    </div>
  );
}
