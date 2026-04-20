import React, { useState, useEffect } from "react";
import ContentManager from "../components/ContentManager";
import ImageUpload from "../components/ImageUpload";
import { backendUrl } from "../backendUrl";
import ServiceSectionManager from "../components/serviceSections/ServiceSectionManager";

const ServiceForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    shortDescription: initialData?.shortDescription || "",
    description: initialData?.description || "",
    features: initialData?.features || [""],
    price: initialData?.price || "",
    duration: initialData?.duration || "",
    image: initialData?.image || "",
    icon: initialData?.icon || "",
    category: initialData?.category || "",
    tags: initialData?.tags || [],
    templateId: initialData?.templateId || "",
    templateValues: initialData?.templateValues || {},
    isActive: initialData?.isActive !== undefined ? initialData.isActive : true,
  });

  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [templateVariables, setTemplateVariables] = useState([]);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [generatedTitle, setGeneratedTitle] = useState("");
  const [useTemplate, setUseTemplate] = useState(!!initialData?.templateId);
  const token = localStorage.getItem("token");

  // Fetch templates
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const response = await fetch(
          `${backendUrl}/api/v1/cms/service-templates`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await response.json();
        if (data.success) {
          setTemplates(data.templates.filter((t) => t.isActive));
        }
      } catch (error) {
        console.error("Error fetching templates:", error);
      }
    };
    fetchTemplates();
  }, [token]);

  // Load template when selected
  useEffect(() => {
    if (formData.templateId) {
      const template = templates.find((t) => t._id === formData.templateId);
      setSelectedTemplate(template);

      if (template) {
        // Extract variables from template
        const vars = template.content.match(/\{\{[^}]+\}\}/g) || [];
        setTemplateVariables([...new Set(vars)]);
      }
    } else {
      setSelectedTemplate(null);
      setTemplateVariables([]);
    }
  }, [formData.templateId, templates]);

  // Generate title from template
  const generateTitleFromTemplate = () => {
    if (!selectedTemplate) return;

    let title = selectedTemplate.content;
    Object.keys(formData.templateValues).forEach((key) => {
      const value = formData.templateValues[key];
      if (value) {
        title = title.replace(
          new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
          value
        );
      }
    });

    setGeneratedTitle(title);
    setFormData({ ...formData, title });
  };

  // Auto-generate slug from title
  useEffect(() => {
    if (formData.title && !initialData?._id) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setFormData((prev) => ({ ...prev, slug }));
    }
  }, [formData.title, initialData]);



  const handleSubmit = (e) => {
    e.preventDefault();

    // Clean up features
    const cleanedFeatures = formData.features.filter((f) => f.trim() !== "");

    const submitData = {
      ...formData,
      features: cleanedFeatures,
      templateId: useTemplate ? formData.templateId : null,
      templateValues: useTemplate ? formData.templateValues : {},
    };

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Template Section */}
      <div className=" border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={useTemplate}
              onChange={(e) => {
                setUseTemplate(e.target.checked);
                if (!e.target.checked) {
                  setFormData({
                    ...formData,
                    templateId: "",
                    templateValues: {},
                  });
                }
              }}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm font-medium text-gray-700">
              Generate title from template
            </span>
          </label>
        </div>

        {useTemplate && (
          <>
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Template
              </label>
              <select
                value={formData.templateId}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    templateId: e.target.value,
                    templateValues: {},
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              >
                <option value="">-- Choose a template --</option>
                {templates.map((template) => (
                  <option key={template._id} value={template._id}>
                    {template.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedTemplate && (
              <>
                <div className="mb-3 p-3 bg-white border border-blue-200 rounded">
                  <p className="text-xs text-gray-600 mb-1">
                    Template Preview:
                  </p>
                  <p className="text-sm font-mono text-gray-800">
                    {selectedTemplate.content}
                  </p>
                </div>

                {templateVariables.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">
                      Fill in values:
                    </p>
                    {templateVariables.map((variable) => (
                      <div key={variable}>
                        <label className="block text-xs text-gray-600 mb-1">
                          {variable}
                        </label>
                        <input
                          type="text"
                          value={formData.templateValues[variable] || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              templateValues: {
                                ...formData.templateValues,
                                [variable]: e.target.value,
                              },
                            })
                          }
                          placeholder={`Enter value for ${variable}`}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={generateTitleFromTemplate}
                      className="w-full mt-2 px-4 py-2 bg-custom-gradient2 text-white rounded-md text-sm font-medium"
                    >
                      Generate Title
                    </button>

                    {generatedTitle && (
                      <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded">
                        <p className="text-xs text-green-700 mb-1">
                          Generated Title:
                        </p>
                        <p className="text-sm font-medium text-green-900">
                          {generatedTitle}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>

      {/* Basic Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
          Basic Information
        </h3>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Service Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            placeholder="e.g., Professional Web Development Services"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            {useTemplate
              ? "Generated from template or enter custom title"
              : "Must be unique"}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Slug *
          </label>
          <input
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            placeholder="professional-web-development-services"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-primary"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            URL-friendly version (auto-generated from title)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <input
            type="text"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            placeholder="e.g., Web Development, Design, Marketing"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Short Description
          </label>
          <textarea
            value={formData.shortDescription}
            onChange={(e) =>
              setFormData({ ...formData, shortDescription: e.target.value })
            }
            rows={2}
            placeholder="Brief one-line description"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex items-center">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) =>
              setFormData({ ...formData, isActive: e.target.checked })
            }
            className="rounded border-gray-300 text-primary focus:ring-primary"
          />
          <span className="text-sm text-gray-700">Active</span>
        </label>
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-custom-gradient2 text-white rounded-lg hover:opacity-90"
        >
          {initialData?._id ? "Update" : "Create"} Service
        </button>
      </div>
    </form>
  );
};

const Services = () => {
  const columns = [
    {
      key: "title",
      label: "Service Title",
      render: (val, item) => (
        <div>
          <div className="font-medium text-gray-900">{val}</div>
          {item.templateId && (
            <span className="inline-block mt-1 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
              Template-based
            </span>
          )}
        </div>
      ),
    },
    {
      key: "slug",
      label: "Slug",
      render: (val) => (
        <code className="text-xs bg-gray-100 px-2 py-1 rounded">{val}</code>
      ),
    },
    { key: "category", label: "Category", render: (val) => val || "-" },

    {
      key: "features",
      label: "Features",
      render: (val) => val?.length || 0,
    },
  ];

  const [managingSections, setManagingSections] = useState(null);

  const additionalActions = (item) => (
    <>
      <button
        onClick={() => setManagingSections(item)}
        className="px-3 py-1 bg-custom-gradient2 text-white rounded-md text-sm font-medium hover:opacity-90 mr-2"
        title="Manage Page Sections"
      >
        📋 Sections
      </button>
      <button
        onClick={() => handlePreview(item)}
        className="text-blue-800 hover:text-blue-800 mr-2"
        title="Preview Service"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      </button>
    </>
  );


  
  const handlePreview = (template) => {
    const previewWindow = window.open('', '_blank', 'width=800,height=600');

    if(previewWindow){
      previewWindow.document.write(`
        <html>
        <head>
        <title></title>
        </head>
        </html>  
      `)
    }
  };

  if (managingSections) {
    return (
      <div className="p-6">
        <button
          onClick={() => setManagingSections(null)}
          className="mb-4 flex items-center space-x-2 text-gray-600 hover:text-gray-900"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Services</span>
        </button>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold mb-2">Manage Sections for: {managingSections.title}</h2>
          <p className="text-gray-600 mb-6">
            Add and configure sections that will appear on the service page at <code className="bg-gray-100 px-2 py-1 rounded text-sm">/services/{managingSections.slug}</code>
          </p>
          <ServiceSectionManager
            serviceFilter={{ serviceName: managingSections.title, serviceSlug: managingSections.slug }}
            embedded={true}
          />
        </div>
      </div>
    );
  }

  return (
    <div>
      <ContentManager
        title="Services & Page Design"
        endpoint="services"
        columns={columns}
        FormComponent={ServiceForm}
        itemName="service"
        enableOrdering={true}
        additionalActions={additionalActions}
      />
    </div>
  );
};

export default Services;
