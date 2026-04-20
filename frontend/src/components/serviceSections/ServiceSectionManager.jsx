import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getAllServiceSections,
  deleteServiceSection,
  toggleSectionVisibility,
  duplicateServiceSection,
  updateSectionOrders
} from '../../api/serviceSection.api';
import SectionForm from './SectionForm';
import SectionPreview from './SectionPreview';
import { CLIENT_URL } from '../../clientUrl';

const InfoBox = ({ clientPages }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4 bg-blue-50 border border-blue-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-blue-100 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium text-blue-800">Where Service Sections Appear</span>
        </div>
        <svg className={`w-5 h-5 text-blue-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-4 pb-4 space-y-4">
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <svg className="w-4 h-4 mr-1 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              Service Pages
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {clientPages.map((page, idx) => (
                <a
                  key={idx}
                  href={`${CLIENT_URL}${page.path}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-2 bg-white rounded-lg border border-green-100 hover:bg-green-50 transition-colors group"
                >
                  <span className="text-sm text-gray-700 group-hover:text-green-700">{page.name}</span>
                  <svg className="w-3 h-3 ml-auto text-gray-400 group-hover:text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ServiceSectionManager = ({ serviceFilter = null, embedded = false }) => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSection, setEditingSection] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [previewSection, setPreviewSection] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterService, setFilterService] = useState(serviceFilter?.serviceName || '');
  const [filterType, setFilterType] = useState('');
  const [draggedItem, setDraggedItem] = useState(null);

  const token = localStorage.getItem('token');

  const fetchSections = useCallback(async () => {
    try {
      setLoading(true);
      const filters = {};

      // If embedded with serviceFilter, use that
      if (serviceFilter) {
        filters.serviceName = serviceFilter.serviceName;
      } else if (filterService) {
        filters.serviceName = filterService;
      }

      if (filterType) filters.sectionType = filterType;

      const response = await getAllServiceSections(filters);
      let fetchedSections = response.data || [];

      // Additional filtering for embedded mode with specific service
      if (serviceFilter && serviceFilter.serviceSlug) {
        fetchedSections = fetchedSections.filter(
          s => s.serviceSlug === serviceFilter.serviceSlug || s.serviceName === serviceFilter.serviceName
        );
      }

      setSections(fetchedSections);
    } catch (error) {
      console.error('Error fetching sections:', error);
    } finally {
      setLoading(false);
    }
  }, [filterService, filterType, serviceFilter]);

  useEffect(() => {
    fetchSections();
  }, [fetchSections]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this section?')) return;
    try {
      await deleteServiceSection(id);
      fetchSections();
    } catch (error) {
      console.error('Error deleting section:', error);
      alert('Failed to delete section');
    }
  };

  const handleToggleVisibility = async (id) => {
    try {
      await toggleSectionVisibility(id);
      fetchSections();
    } catch (error) {
      console.error('Error toggling visibility:', error);
    }
  };

  const handleDuplicate = async (id) => {
    try {
      await duplicateServiceSection(id);
      fetchSections();
    } catch (error) {
      console.error('Error duplicating section:', error);
    }
  };

  const handleEdit = (section) => {
    setEditingSection(section);
    setShowForm(true);
  };

  const handlePreview = (section) => {
    setPreviewSection(section);
    setShowPreview(true);
  };

  const handleSave = async () => {
    setShowForm(false);
    setEditingSection(null);
    await fetchSections();
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingSection(null);
  };

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;
    const newSections = [...sections];
    const draggedSection = newSections[draggedItem];
    newSections.splice(draggedItem, 1);
    newSections.splice(index, 0, draggedSection);
    setSections(newSections);
    setDraggedItem(index);
  };

  const handleDragEnd = async () => {
    if (draggedItem === null) return;
    const orders = sections.map((s, i) => ({ id: s._id, order: i }));
    try {
      await updateSectionOrders(orders);
    } catch (error) {
      console.error('Error updating order:', error);
      fetchSections();
    }
    setDraggedItem(null);
  };

  const filteredSections = sections.filter(s => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return s.title?.toLowerCase().includes(q) ||
           s.serviceName?.toLowerCase().includes(q) ||
           s.sectionType?.toLowerCase().includes(q);
  });

  const getSectionTypeLabel = (type) => {
    const labels = {
      banner_below: 'Banner',
      software_features: 'Software Features',
      features_grid: 'Features Grid',
      process_section: 'Process',
      why_section: 'Why Section',
      custom_section: 'Custom'
    };
    return labels[type] || type;
  };

  const getSectionTypeColor = (type) => {
    const colors = {
      banner_below: 'bg-blue-100 text-blue-800',
      software_features: 'bg-green-100 text-green-800',
      features_grid: 'bg-purple-100 text-purple-800',
      process_section: 'bg-yellow-100 text-yellow-800',
      why_section: 'bg-pink-100 text-pink-800',
      custom_section: 'bg-gray-100 text-gray-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const uniqueServices = [...new Set(sections.map(s => s.serviceName))];

  if (showForm) {
    return (
      <div className="p-6">
        <div className="mb-4">
          <button
            onClick={handleCancel}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Sections</span>
          </button>
        </div>
        <SectionForm
          section={editingSection ? editingSection : (serviceFilter ? {
            serviceName: serviceFilter.serviceName,
            serviceSlug: serviceFilter.serviceSlug
          } : null)}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      </div>
    );
  }

  return (
    <div className={embedded ? "" : "p-6"}>
      {/* Header */}
      {!embedded && (
        <>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Service Sections</h1>
              <p className="text-sm text-gray-500 mt-1">Manage service page sections ({sections.length} total)</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="bg-custom-gradient2 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Section</span>
            </button>
          </div>

          {/* Info Box */}
          <InfoBox
            clientPages={[
              { name: 'Branding Service', path: '/branding' },
              { name: 'All Services', path: '/services' }
            ]}
          />
        </>
      )}

      {embedded && (
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowForm(true)}
            className="bg-custom-gradient2 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Section</span>
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search sections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {!embedded && (
          <>
            <select
              value={filterService}
              onChange={(e) => setFilterService(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Services</option>
              {uniqueServices.map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Types</option>
              <option value="banner_below">Banner</option>
              <option value="software_features">Software Features</option>
              <option value="features_grid">Features Grid</option>
              <option value="process_section">Process</option>
              <option value="why_section">Why Section</option>
              <option value="custom_section">Custom</option>
            </select>
          </>
        )}
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <svg className="animate-spin h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
          </div>
        ) : filteredSections.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
            <p className="text-gray-500">No sections found</p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 text-primary hover:text-primary-dark font-medium"
            >
              Create your first section
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {filteredSections.map((section, index) => (
              <div
                key={section._id}
                className={`bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${
                  draggedItem === index ? 'ring-2 ring-primary' : ''
                }`}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
              >
                {/* Section Preview */}
                <div className="relative h-32 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
                  <div className="text-center">
                    <h4 className="font-medium text-gray-700 text-sm truncate">{section.title || 'Untitled'}</h4>
                    {section.subtitle && (
                      <p className="text-xs text-gray-500 mt-1 truncate">{section.subtitle}</p>
                    )}
                  </div>
                  <div className="absolute top-2 left-2 flex gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getSectionTypeColor(section.sectionType)}`}>
                      {getSectionTypeLabel(section.sectionType)}
                    </span>
                  </div>
                  <div className="absolute top-2 right-2 cursor-move">
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                    </svg>
                  </div>
                </div>

                {/* Section Info */}
                <div className="p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-700">{section.serviceName}</span>
                  </div>

                  {section.description && (
                    <p className="text-sm text-gray-500 line-clamp-2 mb-3">{section.description}</p>
                  )}

                  {/* Stats */}
                  <div className="flex items-center text-xs text-gray-400 space-x-3 mb-4">
                    {section.items && section.items.length > 0 && (
                      <span>{section.items.length} items</span>
                    )}
                    {section.processSteps && section.processSteps.length > 0 && (
                      <span>{section.processSteps.length} steps</span>
                    )}
                    <span>Order: {section.order || index}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <button
                      onClick={() => handleToggleVisibility(section._id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        section.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {section.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => handlePreview(section)}
                        className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title="Preview"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleEdit(section)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDuplicate(section._id)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Duplicate"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(section._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {showPreview && previewSection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Section Preview</h3>
              <button
                onClick={() => setShowPreview(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 overflow-auto max-h-[calc(90vh-80px)]">
              <SectionPreview section={previewSection} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceSectionManager;
