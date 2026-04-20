import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { backendUrl } from '../backendUrl';
import { CLIENT_URL } from '../clientUrl';
const InfoBox = ({ clientPages, apiEndpoints }) => {
  const [isOpen, setIsOpen] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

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
          <span className="font-medium text-blue-800">Where This Content Appears</span>
        </div>
        <svg className={`w-5 h-5 text-blue-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-4 pb-4 space-y-4">
          {/* Client Pages Section */}
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <svg className="w-4 h-4 mr-1 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              Client Website Pages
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

const Heroes = () => {
  const navigate = useNavigate();
  const [heroes, setHeroes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [draggedItem, setDraggedItem] = useState(null);

  const token = localStorage.getItem('token');

  const fetchHeroes = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${backendUrl}/api/v1/cms/heroes`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setHeroes(data.heroes || []);
      }
    } catch (error) {
      console.error('Error fetching heroes:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchHeroes();
  }, [fetchHeroes]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hero section?')) return;

    try {
      const response = await fetch(`${backendUrl}/api/v1/cms/heroes/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        fetchHeroes();
      } else {
        alert(data.message || 'Failed to delete hero section');
      }
    } catch (error) {
      console.error('Error deleting hero:', error);
      alert('Error deleting hero section');
    }
  };

  const handleToggleActive = async (hero) => {
    try {
      const response = await fetch(`${backendUrl}/api/v1/cms/heroes/${hero._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ isActive: !hero.isActive })
      });
      const data = await response.json();
      if (data.success) {
        fetchHeroes();
      }
    } catch (error) {
      console.error('Error toggling active status:', error);
    }
  };

  const handleEdit = (hero) => {
    navigate('/hero-editor', { state: { hero, mode: 'edit' } });
  };

  const handleCreateNew = () => {
    navigate('/hero-editor', { state: { mode: 'create' } });
  };

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;

    const newHeroes = [...heroes];
    const draggedHero = newHeroes[draggedItem];
    newHeroes.splice(draggedItem, 1);
    newHeroes.splice(index, 0, draggedHero);

    setHeroes(newHeroes);
    setDraggedItem(index);
  };

  const handleDragEnd = async () => {
    if (draggedItem === null) return;

    const orders = heroes.map((hero, index) => ({
      id: hero._id,
      order: index
    }));

    try {
      await fetch(`${backendUrl}/api/v1/cms/heroes/orders/bulk`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ orders })
      });
    } catch (error) {
      console.error('Error updating order:', error);
      fetchHeroes();
    }

    setDraggedItem(null);
  };

  const filteredHeroes = heroes.filter(hero => {
    if (!searchQuery) return true;
    const searchLower = searchQuery.toLowerCase();
    return (
      hero.title?.toLowerCase().includes(searchLower) ||
      hero.page?.toLowerCase().includes(searchLower) ||
      hero.variant?.toLowerCase().includes(searchLower)
    );
  });

  const getPageColor = (page) => {
    const colors = {
      home: 'bg-blue-100 text-blue-800',
      about: 'bg-green-100 text-green-800',
      pricing: 'bg-purple-100 text-purple-800',
      features: 'bg-yellow-100 text-yellow-800',
      contact: 'bg-pink-100 text-pink-800',
      blog: 'bg-indigo-100 text-indigo-800',
      shop: 'bg-orange-100 text-orange-800'
    };
    return colors[page] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hero Sections</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your hero sections ({heroes.length} total)
          </p>
        </div>
        <button
          onClick={handleCreateNew}
          className="bg-custom-gradient2 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Hero Section</span>
        </button>
      </div>

      {/* Info Box */}
      <InfoBox
        clientPages={[
          { name: 'Home Page', path: '/' },
          { name: 'Features Page', path: '/page-features' },
          { name: 'Pricing Page', path: '/page-pricing' },
          { name: 'About Page', path: '/about-us' },
          { name: 'Contact Page', path: '/contact-us' }
        ]}
        apiEndpoints={[
          { label: 'Get All Heroes', url: `${backendUrl}/api/v1/website/heroes` },
          { label: 'Get Hero by Page', url: `${backendUrl}/api/v1/website/heroes/page/{page}` }
        ]}
      />

      {/* Search */}
      <div className="mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search hero sections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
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
        ) : filteredHeroes.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-500">No hero sections found</p>
            <button
              onClick={handleCreateNew}
              className="mt-4 text-primary hover:text-primary-dark font-medium"
            >
              Create your first hero section
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {filteredHeroes.map((hero, index) => (
              <div
                key={hero._id}
                className={`bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${
                  draggedItem === index ? 'ring-2 ring-primary' : ''
                }`}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
              >
                {/* Hero Preview */}
                <div className="relative h-32 bg-gradient-to-r from-primary to-primary-dark">
                  {hero.image && (
                    <img
                      src={hero.image}
                      alt={hero.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/30"></div>
                  <div className="absolute top-2 left-2 flex gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getPageColor(hero.page)}`}>
                      {hero.page}
                    </span>
                    <span className="px-2 py-1 text-xs font-medium rounded bg-white/90 text-gray-700">
                      {hero.variant}
                    </span>
                  </div>
                  <div className="absolute top-2 right-2 cursor-move">
                    <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                    </svg>
                  </div>
                </div>

                {/* Hero Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 truncate">{hero.title}</h3>
                  {hero.subtitle && (
                    <p className="text-sm text-gray-500 truncate mt-1">{hero.subtitle}</p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => handleToggleActive(hero)}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        hero.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {hero.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(hero)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(hero._id)}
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
    </div>
  );
};

export default Heroes;
