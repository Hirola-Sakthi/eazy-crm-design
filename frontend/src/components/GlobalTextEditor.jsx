import React, { useEffect, useState, useMemo, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import JoditEditor from "jodit-react";
import { backendUrl } from "../backendUrl";

const API_URL = backendUrl;

const GlobalTextEditor = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editor = useRef(null);

  const { blog: initialBlog, mode } = location.state || { mode: "create" };

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    authorName: "",
    tags: [],
    status: "draft",
    featuredImage: "",
    metaTitle: "",
    metaDescription: "",
    metaKeywords: [],
  });

  const [tagInput, setTagInput] = useState("");
  const [keywordInput, setKeywordInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [categories, setCategories] = useState([]);

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_URL}/api/v1/cms/categories?limit=100`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setCategories(data.categories || []);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (mode === "edit" && initialBlog) {
      setFormData({
        title: initialBlog.title || "",
        slug: initialBlog.slug || "",
        excerpt: initialBlog.excerpt || "",
        content: initialBlog.content || "",
        category: initialBlog.category?._id || initialBlog.category || "",
        authorName: initialBlog.authorName || "",
        tags: initialBlog.tags || [],
        status: initialBlog.status || "draft",
        featuredImage: initialBlog.featuredImage || "",
        metaTitle: initialBlog.metaTitle || "",
        metaDescription: initialBlog.metaDescription || "",
        metaKeywords: initialBlog.metaKeywords || [],
      });
    }
  }, [mode, initialBlog]);

  // const config = useMemo(
  //   () => ({
  //     readonly: false,
  //     enableDragAndDropFileToEditor: true,
  //     uploader: {
  //       url: `${API_URL}/api/v1/cms/upload/editorimage`,
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem("token")}`,
  //       },
  //       // filesVariableName: "image",
  //       files: {
  //         filesVariableName: "image",
  //       },
  //       withCredentials: false,
  //       pathVariableName: "url",
  //       format: "json",
  //       method: "POST",
  //       prepareData: function (formData) {
  //         return formData;
  //       },
  //       isSuccess: function (resp) {
  //         return resp.success;
  //       },
  //       getMessage: function (resp) {
  //         return resp.message;
  //       },
  //       process: function (resp) {
  //         return {
  //           files: [resp.url],
  //           path: resp.url,
  //           baseurl: "",
  //           error: resp.success ? "" : resp.message,
  //           message: resp.message,
  //         };
  //       },
  //       defaultHandlerSuccess: function (data, resp) {
  //         // This ensures the image is inserted
  //         const files = data.files || [];
  //         if (files.length) {
  //           this.selection.insertImage(files[0]);
  //         }
  //       },
  //       error: function (e) {
  //         console.error("Upload error:", e);
  //       },
  //     },
  //     height: 500,
  //     controls: {
  //       font: {
  //         list: {
  //           "Roboto Medium,Arial,sans-serif": "Roboto",
  //           "Alata,Arial,sans-serif": "Alata",
  //         },
  //       },
  //     },
  //     toolbarAdaptive: false,
  //     imageDefaultWidth: "100%",
  //     buttons:
  //       "bold,italic,underline,strikethrough,|,ul,ol,|,outdent,indent,|,font,fontsize,brush,paragraph,|,image,video,table,link,|,align,undo,redo,|,hr,eraser,copyformat,|,symbol,fullsize,preview",
  //     buttonsMD: "bold,italic,underline,|,ul,ol,|,font,fontsize,|,image,link,|,align,undo,redo",
  //     buttonsSM: "bold,italic,|,ul,ol,|,image,link",
  //     buttonsXS: "bold,italic,|,image",
  //   }),
  //   []
  // );

  const config = useMemo(
    () => ({
      readonly: false,
      height: 500,
      enableDragAndDropFileToEditor: true,

      /* ------------------------------------------------------
       APPLY YOUR WEBSITE BRAND COLORS TO HEADINGS & PARAGRAPH
    ------------------------------------------------------- */
      style: `
      h1 { color: #000 !important; }
      h2 { color: #000 !important; }
      h3 { color: #000 !important; }
      h4 { color: #000 !important; }
      h5 { color: #000 !important; }
      h6 { color: #000 !important; }
      p  { color: #000 !important; }
    `,

      /* Clean pasted HTML (remove inline colors, etc.) */
      cleanHTML: {
        replaceNBSP: true,
        removeStyles: false,
        removeTagsAttrs: false,
        cleanOnPaste: true,
      },

      events: {
        beforePaste(event) {
          // Remove inline "color: ..." from pasted text
          event.html = event.html.replace(/color:[^;"]+;?/g, "");
        },
      },

      /* ------------------------------------------------------
       UPLOADER (Your original working image upload setup)
    ------------------------------------------------------- */
      uploader: {
        url: `${API_URL}/api/v1/cms/upload/editorimage`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        files: {
          filesVariableName: "image",
        },
        withCredentials: false,
        pathVariableName: "url",
        format: "json",
        method: "POST",

        prepareData(formData) {
          return formData;
        },

        isSuccess(resp) {
          return resp.success;
        },

        getMessage(resp) {
          return resp.message;
        },

        process(resp) {
          return {
            files: [resp.url],
            path: resp.url,
            baseurl: "",
            error: resp.success ? "" : resp.message,
            message: resp.message,
          };
        },

        defaultHandlerSuccess(data) {
          const files = data.files || [];
          if (files.length) {
            this.selection.insertImage(files[0]);
          }
        },

        error(e) {
          console.error("Upload error:", e);
        },
      },

      /* ------------------------------------------------------
       FONT + TOOLBAR SETTINGS
    ------------------------------------------------------- */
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

  const handleAddTag = (e) => {
    e.preventDefault();
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleAddKeyword = (e) => {
    e.preventDefault();
    if (keywordInput.trim() && !formData.metaKeywords.includes(keywordInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        metaKeywords: [...prev.metaKeywords, keywordInput.trim()],
      }));
      setKeywordInput("");
    }
  };

  const handleRemoveKeyword = (keywordToRemove) => {
    setFormData((prev) => ({
      ...prev,
      metaKeywords: prev.metaKeywords.filter((keyword) => keyword !== keywordToRemove),
    }));
  };

  const handleFeaturedImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setError("Invalid file type. Only JPEG, PNG, GIF and WebP images are allowed.");
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5MB");
      return;
    }

    try {
      setUploadingImage(true);
      setError(null);

      const formData = new FormData();
      formData.append("image", file);

      const token = localStorage.getItem("token");
      const response = await fetch(`${API_URL}/api/v1/cms/upload/image`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      console.log("response_response", response);
      if (!response.ok) {
        throw new Error("Failed to upload image");
      }

      const data = await response.json();

      setFormData((prev) => ({
        ...prev,
        featuredImage: data.url,
      }));
    } catch (error) {
      console.error("Error uploading image:", error);
      setError("Failed to upload image. Please try again.");
    } finally {
      setUploadingImage(false);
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
    if (!formData.excerpt.trim()) {
      setError("Excerpt is required");
      return;
    }
    if (!formData.content.trim()) {
      setError("Content is required");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const url = mode === "edit" ? `${API_URL}/api/v1/cms/blogs/${initialBlog._id}` : `${API_URL}/api/v1/cms/blogs`;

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
        let errorMessage = `Failed to ${mode} blog`;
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
        navigate("/blogs");
      }, 1500);
    } catch (error) {
      console.error(`Error ${mode}ing blog:`, error);
      setError(error.message || `Failed to ${mode} blog. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/blogs");
  };

  const handlePreview = () => {
    setShowPreview(true);
  };

  const closePreview = () => {
    setShowPreview(false);
  };

  return (
    <div className="min-h-screen bg-light-bg">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary-dark">{mode === "edit" ? "Edit Blog Post" : "Create New Blog Post"}</h1>
          <p className="text-dark-text mt-1">{mode === "edit" ? "Update your blog post" : "Write and publish your blog post"}</p>
        </div>

        {/* Messages */}
        {error && <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl">{error}</div>}

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-2xl">
            Blog {mode === "edit" ? "updated" : "created"} successfully! Redirecting...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <label className="block text-sm font-semibold text-primary-dark mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter blog title..."
                  required
                />

                {/* Slug */}
                <label className="my-2 block text-sm font-semibold text-primary-dark mb-2">Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => handleInputChange("slug", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="blog-url-slug"
                />
                <p className="text-xs text-dark-text mt-2">
                  Leave empty to auto-generate from title, field automatically changes when you change the title.
                </p>

                {/* Excerpt */}
                <label className="my-2 block text-sm font-semibold text-primary-dark mb-2">Excerpt *</label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => handleInputChange("excerpt", e.target.value)}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief description of your blog post..."
                  required
                />

                {/* Content Editor */}
                <label className="my-2 block text-sm font-semibold text-primary-dark mb-4">Content *</label>
                <JoditEditor
                  ref={editor}
                  value={formData.content}
                  config={config}
                  onBlur={(newContent) => handleInputChange("content", newContent)}
                />
              </div>

              {/* SEO Section */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-primary-dark mb-4">SEO Settings</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-primary-dark mb-2">Meta Title</label>
                    <input
                      type="text"
                      value={formData.metaTitle}
                      onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="SEO title (defaults to blog title)"
                      maxLength="60"
                    />
                    <p className="text-xs text-dark-text mt-1">{formData.metaTitle.length}/60 characters</p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-primary-dark mb-2">Meta Description</label>
                    <textarea
                      value={formData.metaDescription}
                      onChange={(e) => handleInputChange("metaDescription", e.target.value)}
                      rows="2"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="SEO description (defaults to excerpt)"
                      maxLength="160"
                    />
                    <p className="text-xs text-dark-text mt-1">{formData.metaDescription.length}/160 characters</p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-primary-dark mb-2">Meta Keywords</label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={keywordInput}
                        onChange={(e) => setKeywordInput(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleAddKeyword(e)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Add keyword..."
                      />
                      <button
                        type="button"
                        onClick={handleAddKeyword}
                        className="px-4 py-2 bg-custom-gradient2 text-white rounded-xl hover:opacity-90">
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.metaKeywords.map((keyword, index) => (
                        <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                          {keyword}
                          <button type="button" onClick={() => handleRemoveKeyword(keyword)} className="text-gray-500 hover:text-red-500">
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Publish Settings */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-primary-dark mb-4">Publish</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-primary-dark mb-2">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => handleInputChange("status", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div className="pt-4 border-t space-y-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full px-6 py-3 bg-custom-gradient2 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50">
                      {loading ? "Saving..." : mode === "edit" ? "Update Blog" : "Create Blog"}
                    </button>
                    <button
                      type="button"
                      onClick={handlePreview}
                      className="w-full px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors">
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="w-full px-6 py-3 border border-gray-300 text-primary-dark font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>

              {/* Author Name */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-primary-dark mb-4">Author Name</h3>
                <input
                  type="text"
                  value={formData.authorName}
                  onChange={(e) => handleInputChange("authorName", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter author name..."
                />
                <p className="text-xs text-dark-text mt-2">Leave empty to use your username</p>

                {/* Category */}
                <h3 className="text-lg font-semibold text-primary-dark mb-4">Category</h3>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange("category", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Uncategorized</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-dark-text mt-2">{categories.length === 0 && "No categories available. Create one first."}</p>

                {/* Tags */}
                <h3 className="text-lg font-semibold text-primary-dark mb-4">Tags</h3>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAddTag(e)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Add tag..."
                  />
                  <button type="button" onClick={handleAddTag} className="px-4 py-2 bg-custom-gradient2 text-white rounded-xl hover:opacity-90">
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag, index) => (
                    <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {tag}
                      <button type="button" onClick={() => handleRemoveTag(tag)} className="text-blue-500 hover:text-red-500">
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Featured Image */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-primary-dark mb-4">Featured Image</h3>

                <div className="space-y-3">
                  <label className="block">
                    <div className="flex items-center justify-center w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 transition-colors cursor-pointer">
                      <div className="text-center">
                        {uploadingImage ? (
                          <div className="flex flex-col items-center">
                            <svg className="animate-spin h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <p className="mt-2 text-sm text-gray-600">Uploading...</p>
                          </div>
                        ) : (
                          <>
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                              <path
                                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <p className="mt-2 text-sm text-gray-600">
                              <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF, WebP up to 5MB</p>
                          </>
                        )}
                      </div>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                      onChange={handleFeaturedImageUpload}
                      disabled={uploadingImage}
                    />
                  </label>

                  {formData.featuredImage && (
                    <div className="relative">
                      <img
                        src={formData.featuredImage}
                        alt="Featured"
                        className="w-full h-48 object-cover rounded-xl"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => handleInputChange("featuredImage", "")}
                        className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                        title="Remove image">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  )}

                  <div className="text-xs text-gray-500">
                    <p>• Image will be uploaded to Cloudinary</p>
                    <p>• Recommended size: 1200x630px for best display</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>

        {/* Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
            <div className="min-h-screen px-4 py-8">
              <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl">
                {/* Preview Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Blog Preview</h2>
                    <p className="text-sm text-gray-500 mt-1">This is how your blog will appear to readers</p>
                  </div>
                  <button onClick={closePreview} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Preview Content */}
                <div className="p-8">
                  {/* Featured Image */}
                  {formData.featuredImage && (
                    <div className="mb-8 rounded-2xl overflow-hidden">
                      <img
                        src={formData.featuredImage}
                        alt={formData.title}
                        className="w-full h-[400px] object-cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    </div>
                  )}

                  {/* Category & Status Badge */}
                  <div className="flex items-center gap-3 mb-4">
                    {formData.category && (
                      <span className="px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">{formData.category}</span>
                    )}
                    <span
                      className={`px-4 py-1.5 text-sm font-medium rounded-full ${
                        formData.status === "published"
                          ? "bg-green-100 text-green-700"
                          : formData.status === "draft"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-700"
                      }`}>
                      {formData.status.charAt(0).toUpperCase() + formData.status.slice(1)}
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">{formData.title || "Untitled Blog Post"}</h1>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                      <span>{formData.authorName || "Admin Author"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span>
                        {new Date().toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Excerpt */}
                  {formData.excerpt && (
                    <div className="mb-6">
                      <p className="text-lg text-gray-700 italic border-l-4 border-blue-500 pl-4 py-2">{formData.excerpt}</p>
                    </div>
                  )}

                  {/* Content */}
                  <div
                    className="prose prose-lg max-w-none mb-8"
                    dangerouslySetInnerHTML={{ __html: formData.content || '<p class="text-gray-500 italic">No content yet...</p>' }}
                  />

                  {/* Tags */}
                  {formData.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="text-sm font-semibold text-gray-700">Tags:</span>
                      {formData.tags.map((tag, index) => (
                        <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* SEO Preview */}
                  {(formData.metaTitle || formData.metaDescription) && (
                    <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
                      <h3 className="text-sm font-semibold text-gray-700 mb-3">SEO Preview</h3>
                      <div className="space-y-2">
                        <p className="text-blue-600 text-lg font-medium">{formData.metaTitle || formData.title || "Blog Title"}</p>
                        <p className="text-green-700 text-xs">
                          {formData.slug ? `yourwebsite.com/blog/${formData.slug}` : "yourwebsite.com/blog/post-slug"}
                        </p>
                        <p className="text-gray-600 text-sm">
                          {formData.metaDescription || formData.excerpt || "Blog description will appear here..."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Preview Footer */}
                <div className="flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
                  <button
                    onClick={closePreview}
                    className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalTextEditor;
