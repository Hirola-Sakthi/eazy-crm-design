import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { backendUrl } from "../backendUrl";

const API_URL = backendUrl;

const TermsAndConditionsPage = () => {
  const navigate = useNavigate();
  const [termsAndConditions, setTermsAndConditions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTermsAndConditions();
  }, []);

  const fetchTermsAndConditions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_URL}/api/v1/cms/terms-and-condition`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      console.log("Fetch Terms & Conditions response:", response);

      if (!response.ok) {
        throw new Error("Failed to fetch Terms & Conditions");
      }

      const data = await response.json();
      console.log("Fetched Terms & Conditions data:", data);
      setTermsAndConditions(data.termsAndConditions || []);
      setError(null);
    } catch (error) {
      console.error("Error fetching Terms & Conditions:", error);
      setError("Failed to load Terms & Conditions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (termsAndConditions) => {
    navigate("/create-terms-and-condition", { state: { termsAndConditions, mode: "edit" } });
  };

  const handleCreateNew = () => {
    if (termsAndConditions.length >= 1) {
      alert("Only one Terms & Conditions is allowed. Please edit the existing one.");
      return;
    }
    navigate("/create-terms-and-condition", { state: { mode: "create" } });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading && termsAndConditions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-bg">
        <div className="flex flex-col items-center space-y-4">
          <svg className="animate-spin h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-primary-dark font-medium">Loading Terms & Conditions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary-dark">Terms & Conditions</h1>
              <p className="text-dark-text mt-1">Manage your Terms & Conditions</p>
            </div>
            <button
              onClick={handleCreateNew}
              className="px-6 py-3 bg-custom-gradient2 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>New Terms & Conditions</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Error Message */}
        {error && <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6">{error}</div>}

        {/* Empty State */}
        {!loading && termsAndConditions.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-primary-dark mb-2">No Terms & Conditions yet</h3>
            <p className="text-dark-text mb-6">Get started by creating your Terms & Conditions</p>
            <button
              onClick={handleCreateNew}
              className="px-6 py-3 bg-custom-gradient2 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
              Create Your Terms & Conditions
            </button>
          </div>
        )}

        {termsAndConditions.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <div className="px-8 py-10">
                <h2 className="text-3xl font-bold text-dark mb-3">{termsAndConditions[0].title}</h2>
                {termsAndConditions[0].updatedAt && <p className="text-blue-800 text-sm">Last updated: {formatDate(termsAndConditions[0].updatedAt)}</p>}
              </div>
              <div className="px-8 py-10">
                <div
                  className="prose prose-lg max-w-none
                prose-headings:text-gray-900 prose-headings:font-bold
                prose-p:text-gray-700 prose-p:leading-relaxed
                prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
                prose-strong:text-gray-900 prose-strong:font-semibold
                prose-ul:text-gray-700 prose-ol:text-gray-700
                prose-li:my-1
                prose-img:rounded-xl prose-img:shadow-md"
                  dangerouslySetInnerHTML={{ __html: termsAndConditions[0].content }}
                />
              </div>
            </div>
            <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Published: {formatDate(termsAndConditions[0].createdAt)}</span>
                </div>
                <button onClick={()=> handleEdit(termsAndConditions[0])} className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1">
                  <span>Edit Policy</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;
