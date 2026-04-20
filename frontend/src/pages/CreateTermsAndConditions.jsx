import JoditEditor from "jodit-react";
import React from "react";
import { backendUrl } from "../backendUrl";
import { useState, useEffect, useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API_URL = backendUrl;

function CreateTermsAndConditions() {
  const navigate = useNavigate();
  const location = useLocation();
  const editor = useRef(null);
  const [termsAndConditionslenght, setTermsAndConditions] = useState([]);

  const { termsAndConditions: initialTermsAndConditions, mode } = location.state || { mode: "create" };

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchTermsAndConditions();
  }, []);

  useEffect(() => {
    if (mode === "edit" && initialTermsAndConditions) {
      setFormData({
        title: initialTermsAndConditions.title || "",
        content: initialTermsAndConditions.content || "",
      });
    }
  }, [mode, initialTermsAndConditions]);

  useEffect(() => {
    if (termsAndConditionslenght.length === 1 && mode === "create") {
      navigate("/terms-and-condition");
    }
  }, [termsAndConditionslenght]);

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

      if (!response.ok) {
        throw new Error("Failed to fetch Terms & Conditions");
      }

      const data = await response.json();
      setTermsAndConditions(data.termsAndConditions || []);
      setError(null);
    } catch (error) {
      console.error("Error fetching Terms & Conditions:", error);
      setError("Failed to load Terms & Conditions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const config = useMemo(
    () => ({
      readonly: false,
      enableDragAndDropFileToEditor: true,
      uploader: {
        url: `${API_URL}/api/v1/cms/upload/image`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        filesVariableName: "image",
        withCredentials: false,
        pathVariableName: "url",
        format: "json",
        method: "POST",
        prepareData: function (formData) {
          return formData;
        },
        isSuccess: function (resp) {
          return resp.success;
        },
        getMessage: function (resp) {
          return resp.message;
        },
        process: function (resp) {
          return {
            files: [resp.url],
            path: "",
            baseurl: "",
            error: resp.success ? "" : resp.message,
            message: resp.message,
          };
        },
        error: function (e) {
          console.error("Upload error:", e);
        },
      },
      height: 500,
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

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    console.log("field_field", field, "mode", mode, "formData", formData);
    if (field === "title" && mode === "create") {
      const slug = value
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
      setFormData((prev) => ({
        ...prev,
        slug,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validation
    if (!formData.title.trim()) {
      setError("Title is required");
      return;
    }
    if (!formData.content.trim()) {
      setError("Content is required");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const url =
        mode === "edit" ? `${API_URL}/api/v1/cms/terms-and-condition/${initialTermsAndConditions._id}` : `${API_URL}/api/v1/cms/terms-and-condition`;

      const method = mode === "edit" ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        let errorMessage = `Failed to ${mode} Terms & Condition`;
        try {
          const data = await response.json();
          errorMessage = data.message || errorMessage;
        } catch (e) {
          errorMessage = `Server error: ${response.status} ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      setSuccess(true);

      // Redirect after short delay
      setTimeout(() => {
        navigate("/terms-and-condition");
      }, 1500);
    } catch (error) {
      console.error(`Error ${mode}ing Terms & Condition:`, error);
      setError(error.message || `Failed to ${mode} Terms & Condition. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/terms-and-condition");
  };

  return (
    <div className="min-h-screen bg-light-bg">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary-dark">{mode === "edit" ? "Edit Terms & Condition" : "Create Terms & Condition"}</h1>
          <p className="text-dark-text mt-1">{mode === "edit" ? "Update your Terms & Condition" : "Write and publish your Terms & Condition"}</p>
        </div>

        {/* Messages */}
        {error && <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl">{error}</div>}

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-2xl">
            Terms & Condition {mode === "edit" ? "updated" : "created"} successfully! Redirecting...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"> */}
          {/* Main Content */}
          {/* <div className="lg:col-span-2 space-y-6"> */}
          {/* Title */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <label className="block text-sm font-semibold text-primary-dark mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter page title..."
              required
            />

            {/* Content Editor */}
            <label className="my-2 block text-sm font-semibold text-primary-dark mb-4">Content *</label>
            <JoditEditor ref={editor} value={formData.content} config={config} onBlur={(newContent) => handleInputChange("content", newContent)} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="pt-4 space-y-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-custom-gradient2 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50">
                {loading ? "Saving..." : mode === "edit" ? "Update Terms & Condition" : "Create Terms & Condition"}
              </button>
            </div>
            <div className="pt-4 space-y-3">
              <button
                type="button"
                onClick={handleCancel}
                className="w-full px-6 py-3 border border-gray-300 text-primary-dark font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTermsAndConditions;
