import React, { useState, useEffect } from 'react';
import { createServiceSection, updateServiceSection } from '../../api/serviceSection.api';
import ImageGallery from './ImageGallery';
import IconPicker from './IconPicker';
import SectionPreview from './SectionPreview';
import { SECTION_TEMPLATES, getAllSectionTypes } from './sectionTemplates';

const SectionForm = ({ section = null, onSave, onCancel }) => {
  const [activeTab, setActiveTab] = useState('basic');
  const [formData, setFormData] = useState({
    serviceName: '',
    serviceSlug: '',
    sectionType: 'cards_grid',
    templateVariant: 'variant_1',
    title: '',
    subtitle: '',
    description: '',
    htmlContent: '',
    cssContent: '',
    layoutConfig: {
      columns: 3,
      cardStyle: 'bordered',
      alignment: 'center',
      spacing: 'normal'
    },
    contentItems: [],
    sectionStyles: {
      containerClass: '',
      backgroundColor: '#ffffff',
      textColor: '#2a2a72',
      headingColor: '#1338be',
      padding: '80px 0',
      margin: '0',
      customClasses: []
    },
    order: 0,
    isActive: true
  });

  const [showImageGallery, setShowImageGallery] = useState(false);
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [currentImageField, setCurrentImageField] = useState(null);
  const [currentIconField, setCurrentIconField] = useState(null);
  const [saving, setSaving] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(!section);

  useEffect(() => {
    if (section) {
      setFormData({
        ...section,
        serviceSlug: section.serviceSlug || '',
        contentItems: section.contentItems || [],
        layoutConfig: section.layoutConfig || {
          columns: 3,
          cardStyle: 'bordered',
          alignment: 'center',
          spacing: 'normal'
        },
        sectionStyles: section.sectionStyles || {
          containerClass: '',
          backgroundColor: '#ffffff',
          textColor: '#2a2a72',
          headingColor: '#1338be',
          padding: '80px 0',
          margin: '0',
          customClasses: []
        }
      });
      if (!section.htmlContent && section.sectionType && section.templateVariant) {
        loadTemplateDefaults(section.sectionType, section.templateVariant);
      }
    }
  }, [section]);

  // Auto-generate serviceSlug from serviceName
  useEffect(() => {
    if (formData.serviceName && !section) {
      const slug = formData.serviceName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setFormData(prev => ({ ...prev, serviceSlug: slug }));
    }
  }, [formData.serviceName, section]);

  const loadTemplateDefaults = (sectionType, variant) => {
    const template = SECTION_TEMPLATES[sectionType]?.variants[variant];
    if (template) {
      setFormData(prev => ({
        ...prev,
        htmlContent: prev.htmlContent || template.defaultHtml,
        cssContent: prev.cssContent || template.defaultCss
      }));
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLayoutConfigChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      layoutConfig: { ...prev.layoutConfig, [field]: value }
    }));
  };

  const handleSectionStylesChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      sectionStyles: { ...prev.sectionStyles, [field]: value }
    }));
  };

  const handleTemplateSelect = (sectionType, variant) => {
    const template = SECTION_TEMPLATES[sectionType];
    const templateDefaults = template?.defaultData || {};

    setFormData(prev => ({
      ...prev,
      sectionType,
      templateVariant: variant,
      // Load prefilled data
      title: templateDefaults.title || prev.title,
      subtitle: templateDefaults.subtitle || prev.subtitle,
      description: templateDefaults.description || prev.description,
      contentItems: templateDefaults.contentItems || prev.contentItems
    }));

    loadTemplateDefaults(sectionType, variant);
    setShowTemplateSelector(false);
  };

  const addContentItem = () => {
    const itemType = formData.sectionType === 'accordion' ? 'accordion_item' :
                     formData.sectionType === 'process_steps' ? 'step' :
                     formData.sectionType === 'features_showcase' ? 'feature' : 'card';

    setFormData(prev => ({
      ...prev,
      contentItems: [...prev.contentItems, {
        type: itemType,
        title: '',
        description: '',
        image: '',
        icon: '',
        link: '',
        linkText: '',
        number: '',
        htmlContent: '',
        order: prev.contentItems.length,
        isExpanded: false
      }]
    }));
  };

  const updateContentItem = (index, field, value) => {
    const newItems = [...formData.contentItems];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData(prev => ({ ...prev, contentItems: newItems }));
  };

  const removeContentItem = (index) => {
    setFormData(prev => ({
      ...prev,
      contentItems: prev.contentItems.filter((_, i) => i !== index)
    }));
  };

  const moveContentItem = (index, direction) => {
    const newItems = [...formData.contentItems];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex >= 0 && newIndex < newItems.length) {
      [newItems[index], newItems[newIndex]] = [newItems[newIndex], newItems[index]];
      newItems.forEach((item, i) => item.order = i);
      setFormData(prev => ({ ...prev, contentItems: newItems }));
    }
  };

  const openImageGallery = (fieldPath) => {
    setCurrentImageField(fieldPath);
    setShowImageGallery(true);
  };

  const handleImageSelect = (imageUrl) => {
    if (currentImageField?.startsWith('contentItems[')) {
      const match = currentImageField.match(/contentItems\[(\d+)\]\.(\w+)/);
      if (match) {
        const index = parseInt(match[1]);
        const field = match[2];
        updateContentItem(index, field, imageUrl);
      }
    } else {
      handleChange(currentImageField, imageUrl);
    }
    setShowImageGallery(false);
  };

  const openIconPicker = (itemIndex) => {
    setCurrentIconField(itemIndex);
    setShowIconPicker(true);
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (section?._id) {
        await updateServiceSection(section._id, formData);
      } else {
        await createServiceSection(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error saving section:', error);
      alert('Failed to save section: ' + (error.response?.data?.message || error.message));
    } finally {
      setSaving(false);
    }
  };

  const sectionTypes = getAllSectionTypes();
  const currentTemplate = SECTION_TEMPLATES[formData.sectionType];
  const currentVariant = currentTemplate?.variants[formData.templateVariant];

  // Template Selector Screen
  if (showTemplateSelector) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900">Choose Section Template</h1>
                <p className="text-sm text-gray-500">Select a section type and design variant</p>
              </div>
              <button
                onClick={onCancel}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectionTypes.map(type => {
              const template = SECTION_TEMPLATES[type.value];
              return (
                <div key={type.value} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl">{type.icon}</span>
                      <div>
                        <h3 className="font-semibold text-gray-900">{type.label}</h3>
                        <p className="text-sm text-gray-500">{type.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50">
                    <p className="text-xs font-medium text-gray-700 mb-3">Choose Variant:</p>
                    <div className="space-y-2">
                      {Object.entries(template.variants).map(([variantKey, variant]) => (
                        <button
                          key={variantKey}
                          onClick={() => handleTemplateSelect(type.value, variantKey)}
                          className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group"
                        >
                          <p className="font-medium text-gray-900 text-sm group-hover:text-blue-600">{variant.name}</p>
                          <p className="text-xs text-gray-500 mt-1">{variant.preview}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Main Form
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onCancel}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {section ? 'Edit Section' : 'Create Section'}
                </h1>
                <p className="text-sm text-gray-500">
                  {currentTemplate?.name} - {currentVariant?.name}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowTemplateSelector(true)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Change Template
              </button>
              <button
                onClick={handleSubmit}
                disabled={saving || !formData.serviceName || !formData.title}
                className="px-6 py-2 bg-custom-gradient2 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center space-x-2"
              >
                {saving && (
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                )}
                <span>{section ? 'Update' : 'Create'} Section</span>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mt-4 border-b border-gray-200">
            {[
              { id: 'basic', label: 'Basic Info', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
              { id: 'content', label: 'Content Items', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
              { id: 'html', label: 'HTML/CSS (Advanced)', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4', hideForPredefined: true },
              { id: 'preview', label: 'Preview', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z' }
            ].filter(tab => {
              // Hide HTML/CSS tab for predefined section types
              const predefinedTypes = ['features_grid', 'process_steps', 'why_choose', 'content_blocks', 'stats_counter', 'testimonials', 'cta_section'];
              if (tab.hideForPredefined && predefinedTypes.includes(formData.sectionType)) {
                return false;
              }
              return true;
            }).map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                  </svg>
                  <span>{tab.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit}>
          {/* BASIC INFO TAB - Matching FeatureEditor design */}
          {activeTab === 'basic' && (
            <div className="space-y-6">
              {/* Service & Settings */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Service & Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Name *</label>
                    <input
                      type="text"
                      value={formData.serviceName}
                      onChange={(e) => handleChange('serviceName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="e.g., branding, digital-marketing"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">URL-friendly service identifier</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Display Order</label>
                    <input
                      type="number"
                      value={formData.order}
                      onChange={(e) => handleChange('order', parseInt(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      min="0"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => handleChange('isActive', e.target.checked)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Active (visible on website)</span>
                  </label>
                </div>
              </div>

              {/* Section Content */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Content</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleChange('title', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Section title"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
                    <input
                      type="text"
                      value={formData.subtitle}
                      onChange={(e) => handleChange('subtitle', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Section subtitle (optional)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Section description"
                    />
                  </div>
                </div>
              </div>

              {/* Layout Configuration */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Layout Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Columns</label>
                    <select
                      value={formData.layoutConfig.columns}
                      onChange={(e) => handleLayoutConfigChange('columns', parseInt(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value={1}>1 Column</option>
                      <option value={2}>2 Columns</option>
                      <option value={3}>3 Columns</option>
                      <option value={4}>4 Columns</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Card Style</label>
                    <select
                      value={formData.layoutConfig.cardStyle}
                      onChange={(e) => handleLayoutConfigChange('cardStyle', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="bordered">Bordered</option>
                      <option value="shadowed">Shadowed</option>
                      <option value="minimal">Minimal</option>
                      <option value="colored">Colored</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Alignment</label>
                    <select
                      value={formData.layoutConfig.alignment}
                      onChange={(e) => handleLayoutConfigChange('alignment', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Spacing</label>
                    <select
                      value={formData.layoutConfig.spacing}
                      onChange={(e) => handleLayoutConfigChange('spacing', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="compact">Compact</option>
                      <option value="normal">Normal</option>
                      <option value="spacious">Spacious</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section Styling */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Styling</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={formData.sectionStyles.backgroundColor}
                        onChange={(e) => handleSectionStylesChange('backgroundColor', e.target.value)}
                        className="w-12 h-12 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.sectionStyles.backgroundColor}
                        onChange={(e) => handleSectionStylesChange('backgroundColor', e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="#ffffff"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={formData.sectionStyles.textColor}
                        onChange={(e) => handleSectionStylesChange('textColor', e.target.value)}
                        className="w-12 h-12 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.sectionStyles.textColor}
                        onChange={(e) => handleSectionStylesChange('textColor', e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="#2a2a72"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Heading Color</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={formData.sectionStyles.headingColor}
                        onChange={(e) => handleSectionStylesChange('headingColor', e.target.value)}
                        className="w-12 h-12 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.sectionStyles.headingColor}
                        onChange={(e) => handleSectionStylesChange('headingColor', e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="#1338be"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Padding</label>
                    <input
                      type="text"
                      value={formData.sectionStyles.padding}
                      onChange={(e) => handleSectionStylesChange('padding', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="80px 0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Container Class</label>
                    <input
                      type="text"
                      value={formData.sectionStyles.containerClass}
                      onChange={(e) => handleSectionStylesChange('containerClass', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="container-fluid"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CONTENT ITEMS TAB */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Content Items</h3>
                    <p className="text-sm text-gray-500 mt-1">Add and manage cards, features, or steps</p>
                  </div>
                  <button
                    type="button"
                    onClick={addContentItem}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Add Item</span>
                  </button>
                </div>

                {formData.contentItems.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <p className="text-gray-500 mb-4">No content items yet</p>
                    <button
                      type="button"
                      onClick={addContentItem}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Add your first item
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {formData.contentItems.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
                        <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b border-gray-200">
                          <span className="font-medium text-gray-900">Item {index + 1}</span>
                          <div className="flex items-center space-x-2">
                            <button
                              type="button"
                              onClick={() => moveContentItem(index, 'up')}
                              disabled={index === 0}
                              className="p-1 text-gray-600 hover:text-gray-900 disabled:opacity-30"
                              title="Move up"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              onClick={() => moveContentItem(index, 'down')}
                              disabled={index === formData.contentItems.length - 1}
                              className="p-1 text-gray-600 hover:text-gray-900 disabled:opacity-30"
                              title="Move down"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              onClick={() => removeContentItem(index)}
                              className="p-1 text-red-600 hover:text-red-700"
                              title="Delete"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="p-4 space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                              <input
                                type="text"
                                value={item.title}
                                onChange={(e) => updateContentItem(index, 'title', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                placeholder="Item title"
                              />
                            </div>
                            {formData.sectionType === 'why_choose' && (
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Number</label>
                                <input
                                  type="text"
                                  value={item.number}
                                  onChange={(e) => updateContentItem(index, 'number', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                  placeholder="01"
                                />
                              </div>
                            )}
                            {formData.sectionType !== 'why_choose' && (
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Icon Class</label>
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={item.icon}
                                    onChange={(e) => updateContentItem(index, 'icon', e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="fas fa-star"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => openIconPicker(index)}
                                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-1"
                                    title="Choose icon"
                                  >
                                    {item.icon ? (
                                      <i className={item.icon}></i>
                                    ) : (
                                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                      </svg>
                                    )}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                              value={item.description}
                              onChange={(e) => updateContentItem(index, 'description', e.target.value)}
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                              placeholder="Item description"
                            />
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={item.image}
                                  onChange={(e) => updateContentItem(index, 'image', e.target.value)}
                                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                  placeholder="https://..."
                                />
                                <button
                                  type="button"
                                  onClick={() => openImageGallery(`contentItems[${index}].image`)}
                                  className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                                >
                                  Browse
                                </button>
                              </div>
                              {item.image && (
                                <img src={item.image} alt="" className="mt-2 w-20 h-20 object-cover rounded border border-gray-200" />
                              )}
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Link</label>
                              <input
                                type="text"
                                value={item.link}
                                onChange={(e) => updateContentItem(index, 'link', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent mb-2"
                                placeholder="/learn-more"
                              />
                              <input
                                type="text"
                                value={item.linkText}
                                onChange={(e) => updateContentItem(index, 'linkText', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                placeholder="Learn More"
                              />
                            </div>
                          </div>
                          {formData.sectionType === 'accordion' && (
                            <div>
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={item.isExpanded}
                                  onChange={(e) => updateContentItem(index, 'isExpanded', e.target.checked)}
                                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <span className="text-sm font-medium text-gray-700">Expanded by default</span>
                              </label>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* HTML/CSS TAB */}
          {activeTab === 'html' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">HTML Content</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Use Handlebars syntax: <code className="px-2 py-1 bg-gray-100 rounded text-xs">{'{{title}}'}</code>,
                  <code className="px-2 py-1 bg-gray-100 rounded text-xs mx-1">{'{{#each contentItems}}'}</code>, etc.
                </p>
                <textarea
                  value={formData.htmlContent}
                  onChange={(e) => handleChange('htmlContent', e.target.value)}
                  rows={20}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-mono text-sm"
                  placeholder="<section>...</section>"
                  spellCheck={false}
                />
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">CSS Styling</h3>
                <textarea
                  value={formData.cssContent}
                  onChange={(e) => handleChange('cssContent', e.target.value)}
                  rows={20}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-mono text-sm"
                  placeholder=".section { ... }"
                  spellCheck={false}
                />
              </div>
            </div>
          )}

          {/* PREVIEW TAB */}
          {activeTab === 'preview' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Live Preview</h3>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <SectionPreview section={formData} />
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Image Gallery Modal */}
      {showImageGallery && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Select Image</h3>
              <button
                onClick={() => setShowImageGallery(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 overflow-auto max-h-[calc(90vh-80px)]">
              <ImageGallery onSelectImage={handleImageSelect} allowUpload={true} />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SectionForm;
