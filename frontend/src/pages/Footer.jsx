import React, { useState, useEffect, useCallback } from 'react';
import { backendUrl } from '../backendUrl';

const Footer = () => {
  const [sections, setSections] = useState([]);
  const [socialLinks, setSocialLinks] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('sections');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('section');
  const [editingItem, setEditingItem] = useState(null);

  const token = localStorage.getItem('token');

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [sectionsRes, socialRes, settingsRes] = await Promise.all([
        fetch(`${backendUrl}/api/v1/cms/footer/sections`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${backendUrl}/api/v1/cms/footer/social`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${backendUrl}/api/v1/cms/footer/settings`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      const [sectionsData, socialData, settingsData] = await Promise.all([
        sectionsRes.json(),
        socialRes.json(),
        settingsRes.json()
      ]);

      if (sectionsData.success) setSections(sectionsData.footerSections || []);
      if (socialData.success) setSocialLinks(socialData.socialLinks || []);
      if (settingsData.success) setSettings(settingsData.settings);
    } catch (error) {
      console.error('Error fetching footer data:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSaveSection = async (formData) => {
    try {
      const url = editingItem
        ? `${backendUrl}/api/v1/cms/footer/sections/${editingItem._id}`
        : `${backendUrl}/api/v1/cms/footer/sections`;

      const response = await fetch(url, {
        method: editingItem ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        fetchData();
        setShowModal(false);
        setEditingItem(null);
      }
    } catch (error) {
      console.error('Error saving section:', error);
    }
  };

  const handleSaveSocial = async (formData) => {
    try {
      const url = editingItem
        ? `${backendUrl}/api/v1/cms/footer/social/${editingItem._id}`
        : `${backendUrl}/api/v1/cms/footer/social`;

      const response = await fetch(url, {
        method: editingItem ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        fetchData();
        setShowModal(false);
        setEditingItem(null);
      }
    } catch (error) {
      console.error('Error saving social link:', error);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${backendUrl}/api/v1/cms/footer/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(settings)
      });

      if (response.ok) {
        alert('Settings saved successfully');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      const endpoint = type === 'section' ? 'sections' : 'social';
      await fetch(`${backendUrl}/api/v1/cms/footer/${endpoint}/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting:', error);
    }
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
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Footer Management</h1>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {['sections', 'social', 'settings'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Sections Tab */}
      {activeTab === 'sections' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-500">{sections.length} footer sections</p>
            <button
              onClick={() => { setModalType('section'); setEditingItem(null); setShowModal(true); }}
              className="bg-custom-gradient2 text-white px-4 py-2 rounded-lg hover:opacity-90 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Section</span>
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y">
            {sections.map(section => (
              <div key={section._id} className="p-4 flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-gray-900">{section.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{section.links?.length || 0} links</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => { setModalType('section'); setEditingItem(section); setShowModal(true); }}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete('section', section._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {sections.length === 0 && (
              <div className="p-8 text-center text-gray-500">No footer sections yet</div>
            )}
          </div>
        </div>
      )}

      {/* Social Links Tab */}
      {activeTab === 'social' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-500">{socialLinks.length} social links</p>
            <button
              onClick={() => { setModalType('social'); setEditingItem(null); setShowModal(true); }}
              className="bg-custom-gradient2 text-white px-4 py-2 rounded-lg hover:opacity-90 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Social Link</span>
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y">
            {socialLinks.map(link => (
              <div key={link._id} className="p-4 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <i className={link.iconClass}></i>
                  <span className="font-medium">{link.platform}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => { setModalType('social'); setEditingItem(link); setShowModal(true); }}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete('social', link._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {socialLinks.length === 0 && (
              <div className="p-8 text-center text-gray-500">No social links yet</div>
            )}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && settings && (
        <form onSubmit={handleSaveSettings} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
            <input
              type="text"
              value={settings.companyName || ''}
              onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Description</label>
            <textarea
              value={settings.companyDescription || ''}
              onChange={(e) => setSettings({ ...settings, companyDescription: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Copyright Text</label>
            <input
              type="text"
              value={settings.copyrightText || ''}
              onChange={(e) => setSettings({ ...settings, copyrightText: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              placeholder="Use {year} for dynamic year"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">App Store Link</label>
              <input
                type="text"
                value={settings.appStoreLink || ''}
                onChange={(e) => setSettings({ ...settings, appStoreLink: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Play Store Link</label>
              <input
                type="text"
                value={settings.playStoreLink || ''}
                onChange={(e) => setSettings({ ...settings, playStoreLink: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div className="flex items-center">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={settings.showAppStoreLinks || false}
                onChange={(e) => setSettings({ ...settings, showAppStoreLinks: e.target.checked })}
                className="rounded border-gray-300 text-primary"
              />
              <span className="text-sm text-gray-700">Show App Store Links</span>
            </label>
          </div>

          <button
            type="submit"
            className="bg-custom-gradient2 text-white px-4 py-2 rounded-lg hover:opacity-90"
          >
            Save Settings
          </button>
        </form>
      )}

      {/* Modal */}
      {showModal && (
        <FooterModal
          type={modalType}
          item={editingItem}
          onSave={modalType === 'section' ? handleSaveSection : handleSaveSocial}
          onClose={() => { setShowModal(false); setEditingItem(null); }}
        />
      )}
    </div>
  );
};

const FooterModal = ({ type, item, onSave, onClose }) => {
  const [formData, setFormData] = useState(
    type === 'section'
      ? {
          title: item?.title || '',
          links: item?.links || [{ label: '', href: '', order: 0 }],
          isActive: item?.isActive !== undefined ? item.isActive : true
        }
      : {
          platform: item?.platform || '',
          href: item?.href || '',
          iconClass: item?.iconClass || '',
          isActive: item?.isActive !== undefined ? item.isActive : true
        }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const addLink = () => {
    setFormData({
      ...formData,
      links: [...formData.links, { label: '', href: '', order: formData.links.length }]
    });
  };

  const removeLink = (index) => {
    setFormData({
      ...formData,
      links: formData.links.filter((_, i) => i !== index)
    });
  };

  const updateLink = (index, field, value) => {
    const newLinks = [...formData.links];
    newLinks[index] = { ...newLinks[index], [field]: value };
    setFormData({ ...formData, links: newLinks });
  };

  return (
    <div className="fixed inset-0 bg-black/70 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {item ? 'Edit' : 'Add'} {type === 'section' ? 'Footer Section' : 'Social Link'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {type === 'section' ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Links</label>
                {formData.links.map((link, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="Label"
                      value={link.label}
                      onChange={(e) => updateLink(index, 'label', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <input
                      type="text"
                      placeholder="URL"
                      value={link.href}
                      onChange={(e) => updateLink(index, 'href', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => removeLink(index)}
                      className="px-2 text-red-600"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addLink}
                  className="text-sm text-primary hover:text-primary-dark"
                >
                  + Add Link
                </button>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Platform *</label>
                <input
                  type="text"
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="e.g., LinkedIn"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL *</label>
                <input
                  type="text"
                  value={formData.href}
                  onChange={(e) => setFormData({ ...formData, href: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Icon Class *</label>
                <input
                  type="text"
                  value={formData.iconClass}
                  onChange={(e) => setFormData({ ...formData, iconClass: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="e.g., unicon-logo-linkedin"
                  required
                />
              </div>
            </>
          )}

          <div className="flex items-center">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="rounded border-gray-300 text-primary"
              />
              <span className="text-sm text-gray-700">Active</span>
            </label>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-custom-gradient2 text-white rounded-lg hover:opacity-90"
            >
              {item ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Footer;
