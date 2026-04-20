import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { backendUrl } from '../backendUrl';
import ImageUpload from '../components/ImageUpload';

const FeatureEditor = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { feature, mode } = location.state || { mode: 'create' };
  const isEditMode = mode === 'edit' && feature;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: '',
    iconType: 'class',
    lightIcon: '',
    darkIcon: '',
    image: '',
    link: { text: '', href: '' },
    category: 'General',
    step: '',
    backgroundColor: '',
    section: 'main',
    isActive: true
  });

  useEffect(() => {
    if (isEditMode && feature) {
      setFormData({
        title: feature.title || '',
        description: feature.description || '',
        icon: feature.icon || '',
        iconType: feature.iconType || 'class',
        lightIcon: feature.lightIcon || '',
        darkIcon: feature.darkIcon || '',
        image: feature.image || '',
        link: {
          text: feature.link?.text || '',
          href: feature.link?.href || ''
        },
        category: feature.category || 'General',
        step: feature.step || '',
        backgroundColor: feature.backgroundColor || '',
        section: feature.section || 'main',
        isActive: feature.isActive !== undefined ? feature.isActive : true
      });
    }
  }, [isEditMode, feature]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const url = isEditMode
        ? `${backendUrl}/api/v1/cms/features/${feature._id}`
        : `${backendUrl}/api/v1/cms/features`;

      const response = await fetch(url, {
        method: isEditMode ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        navigate('/features');
      } else {
        alert(data.message || 'Failed to save feature');
      }
    } catch (error) {
      console.error('Error saving feature:', error);
      alert('Error saving feature');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/features')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {isEditMode ? 'Edit Feature' : 'Create Feature'}
                </h1>
                <p className="text-sm text-gray-500">
                  {isEditMode ? 'Update feature details' : 'Add a new feature'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate('/features')}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading || !formData.title || !formData.description}
                className="px-6 py-2 bg-custom-gradient2 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center space-x-2"
              >
                {loading && (
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                )}
                <span>{isEditMode ? 'Update' : 'Create'} Feature</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Content Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Content</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter feature title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter feature description"
                  required
                />
              </div>
            </div>
          </div>

          {/* Icons Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Icons</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Icon Type</label>
                <select
                  value={formData.iconType}
                  onChange={(e) => setFormData({ ...formData, iconType: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="class">CSS Class</option>
                  <option value="svg">SVG Path</option>
                  <option value="image">Image URL</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Icon Class/Value</label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="e.g., unicon-document"
                />
              </div>
              <ImageUpload
                label="Light Icon"
                value={formData.lightIcon}
                onChange={(url) => setFormData({ ...formData, lightIcon: url })}
                placeholder="Upload light icon"
                previewSize="small"
              />
              <ImageUpload
                label="Dark Icon"
                value={formData.darkIcon}
                onChange={(url) => setFormData({ ...formData, darkIcon: url })}
                placeholder="Upload dark icon"
                previewSize="small"
              />
            </div>
          </div>

          {/* Feature Image */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Feature Image</h3>
            <ImageUpload
              value={formData.image}
              onChange={(url) => setFormData({ ...formData, image: url })}
              placeholder="Upload feature image"
              previewSize="large"
            />
          </div>

          {/* Classification & Display */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Classification & Display</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                <select
                  value={formData.section}
                  onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="main">Main</option>
                  <option value="panel">Panel</option>
                  <option value="grid">Grid</option>
                  <option value="list">List</option>
                  <option value="steps">Steps</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Step Number</label>
                <input
                  type="text"
                  value={formData.step}
                  onChange={(e) => setFormData({ ...formData, step: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="e.g., 01."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Background Color Class</label>
                <input
                  type="text"
                  value={formData.backgroundColor}
                  onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Link Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Link</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Link Text</label>
                <input
                  type="text"
                  placeholder="e.g., Learn more"
                  value={formData.link.text}
                  onChange={(e) => setFormData({ ...formData, link: { ...formData.link, text: e.target.value } })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Link URL</label>
                <input
                  type="text"
                  placeholder="e.g., /features/details"
                  value={formData.link.href}
                  onChange={(e) => setFormData({ ...formData, link: { ...formData.link, href: e.target.value } })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Settings</h3>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="rounded border-gray-300 text-primary focus:ring-primary w-5 h-5"
              />
              <span className="text-sm text-gray-700">Active</span>
            </label>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeatureEditor;
