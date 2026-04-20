import React, { useState } from 'react';

// Popular Font Awesome icons categorized
const ICON_CATEGORIES = {
  Business: [
    'fas fa-briefcase', 'fas fa-chart-line', 'fas fa-dollar-sign', 'fas fa-handshake',
    'fas fa-bullseye', 'fas fa-rocket', 'fas fa-trophy', 'fas fa-lightbulb',
    'fas fa-chart-bar', 'fas fa-coins', 'fas fa-piggy-bank', 'fas fa-wallet'
  ],
  Technology: [
    'fas fa-laptop', 'fas fa-mobile-alt', 'fas fa-server', 'fas fa-code',
    'fas fa-database', 'fas fa-cloud', 'fas fa-cog', 'fas fa-microchip',
    'fas fa-wifi', 'fas fa-shield-alt', 'fas fa-lock', 'fas fa-globe'
  ],
  Communication: [
    'fas fa-envelope', 'fas fa-phone', 'fas fa-comments', 'fas fa-bullhorn',
    'fas fa-share-alt', 'fas fa-rss', 'fas fa-broadcast-tower', 'fas fa-paper-plane',
    'fas fa-inbox', 'fas fa-at', 'fas fa-hashtag', 'fas fa-bell'
  ],
  Design: [
    'fas fa-palette', 'fas fa-paint-brush', 'fas fa-pen', 'fas fa-pencil-ruler',
    'fas fa-magic', 'fas fa-fill-drip', 'fas fa-eye', 'fas fa-image',
    'fas fa-crop', 'fas fa-layer-group', 'fas fa-vector-square', 'fas fa-stamp'
  ],
  User: [
    'fas fa-user', 'fas fa-users', 'fas fa-user-tie', 'fas fa-user-shield',
    'fas fa-id-card', 'fas fa-address-book', 'fas fa-user-circle', 'fas fa-smile',
    'fas fa-heart', 'fas fa-star', 'fas fa-thumbs-up', 'fas fa-crown'
  ],
  Files: [
    'fas fa-file', 'fas fa-folder', 'fas fa-download', 'fas fa-upload',
    'fas fa-file-alt', 'fas fa-file-pdf', 'fas fa-file-word', 'fas fa-file-excel',
    'fas fa-copy', 'fas fa-save', 'fas fa-archive', 'fas fa-clipboard'
  ],
  UI: [
    'fas fa-check', 'fas fa-times', 'fas fa-plus', 'fas fa-minus',
    'fas fa-arrow-right', 'fas fa-arrow-left', 'fas fa-chevron-right', 'fas fa-chevron-down',
    'fas fa-bars', 'fas fa-ellipsis-h', 'fas fa-search', 'fas fa-filter'
  ],
  Other: [
    'fas fa-home', 'fas fa-building', 'fas fa-shopping-cart', 'fas fa-gift',
    'fas fa-calendar', 'fas fa-clock', 'fas fa-map-marker-alt', 'fas fa-flag',
    'fas fa-fire', 'fas fa-bolt', 'fas fa-graduation-cap', 'fas fa-book'
  ]
};

const IconPicker = ({ value = '', onChange, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState('Business');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = Object.keys(ICON_CATEGORIES);

  // Filter icons based on search query
  const getFilteredIcons = () => {
    if (!searchQuery) {
      return ICON_CATEGORIES[selectedCategory];
    }

    const allIcons = Object.values(ICON_CATEGORIES).flat();
    return allIcons.filter(icon =>
      icon.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handleIconSelect = (icon) => {
    onChange(icon);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Select an Icon</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search icons..."
              className="w-full px-4 py-3 pl-12 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Categories */}
        {!searchQuery && (
          <div className="border-b border-gray-200 px-6 py-3">
            <div className="flex space-x-2 overflow-x-auto">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Icons Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-3">
            {getFilteredIcons().map((icon, index) => (
              <button
                key={`${icon}-${index}`}
                onClick={() => handleIconSelect(icon)}
                className={`aspect-square flex items-center justify-center rounded-lg border-2 transition-all hover:border-blue-600 hover:bg-blue-50 ${
                  value === icon
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200'
                }`}
                title={icon}
              >
                <i className={`${icon} text-2xl text-gray-700`}></i>
              </button>
            ))}
          </div>

          {getFilteredIcons().length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No icons found</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <i className={`${value || 'fas fa-question'} text-xl`}></i>
              <span className="font-mono">{value || 'No icon selected'}</span>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handleIconSelect('')}
                className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Clear
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IconPicker;
