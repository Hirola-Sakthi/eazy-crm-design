import React, { useState, useEffect, useCallback } from 'react';
import { backendUrl } from '../backendUrl';

const Sections = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draggedItem, setDraggedItem] = useState(null);

  const token = localStorage.getItem('token');

  const fetchSections = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${backendUrl}/api/v1/cms/sections`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setSections(data.siteSections || []);
      }
    } catch (error) {
      console.error('Error fetching sections:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchSections();
  }, [fetchSections]);

  const handleToggle = async (section) => {
    try {
      await fetch(`${backendUrl}/api/v1/cms/sections/${section._id}/toggle`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchSections();
    } catch (error) {
      console.error('Error toggling section:', error);
    }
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

    const orders = sections.map((section, index) => ({
      id: section._id,
      order: index
    }));

    try {
      await fetch(`${backendUrl}/api/v1/cms/sections/orders/bulk`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ orders })
      });
    } catch (error) {
      console.error('Error updating order:', error);
      fetchSections();
    }

    setDraggedItem(null);
  };

  const contentTypeColors = {
    hero: 'bg-purple-100 text-purple-800',
    features: 'bg-blue-100 text-blue-800',
    testimonials: 'bg-green-100 text-green-800',
    pricing: 'bg-yellow-100 text-yellow-800',
    team: 'bg-pink-100 text-pink-800',
    faq: 'bg-orange-100 text-orange-800',
    blog: 'bg-indigo-100 text-indigo-800',
    products: 'bg-teal-100 text-teal-800',
    integrations: 'bg-cyan-100 text-cyan-800',
    cta: 'bg-red-100 text-red-800',
    footer: 'bg-gray-100 text-gray-800',
    custom: 'bg-slate-100 text-slate-800'
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Section Order</h1>
        <p className="text-sm text-gray-500 mt-1">
          Drag and drop to reorder sections on your website. Toggle visibility with the switch.
        </p>
      </div>

      {sections.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          <p className="text-gray-500 mb-4">No sections configured yet</p>
          <p className="text-sm text-gray-400">Sections are created when you add content to the CMS</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="divide-y divide-gray-200">
            {sections.map((section, index) => (
              <div
                key={section._id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`p-4 flex items-center justify-between hover:bg-gray-50 cursor-move ${
                  draggedItem === index ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-center space-x-4">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                  </svg>

                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-gray-900">{section.displayName}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${contentTypeColors[section.contentType] || 'bg-gray-100 text-gray-800'}`}>
                        {section.contentType}
                      </span>
                    </div>
                    {section.description && (
                      <p className="text-sm text-gray-500 mt-0.5">{section.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-400">Page: {section.page}</span>

                  <button
                    onClick={() => handleToggle(section)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      section.isActive ? 'bg-primary' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        section.isActive ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="text-sm font-medium text-blue-800 mb-2">How it works</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>- Drag sections to change their display order on the website</li>
          <li>- Toggle the switch to show/hide sections</li>
          <li>- Changes are saved automatically</li>
        </ul>
      </div>
    </div>
  );
};

export default Sections;
