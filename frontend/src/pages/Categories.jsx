import React, { useState } from 'react';
import ContentManager from '../components/ContentManager';
import ImageUpload from '../components/ImageUpload';

const CategoryForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    image: initialData?.image || '',
    isActive: initialData?.isActive !== undefined ? initialData.isActive : true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      <ImageUpload
        label="Category Image"
        value={formData.image}
        onChange={(url) => setFormData({ ...formData, image: url })}
        placeholder="Upload category image"
        previewSize="small"
      />

      <div className="flex items-center">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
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
          {initialData?._id ? 'Update' : 'Create'} Category
        </button>
      </div>
    </form>
  );
};

const Categories = () => {
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'slug', label: 'Slug' },
    {
      key: 'description',
      label: 'Description',
      render: (val) => val?.substring(0, 50) + (val?.length > 50 ? '...' : '') || '-'
    },
    {
      key: 'blogCount',
      label: 'Blogs',
      render: (val) => val || 0
    }
  ];

  return (
    <ContentManager
      title="Categories"
      endpoint="categories"
      columns={columns}
      FormComponent={CategoryForm}
      itemName="category"
      enableOrdering={false}
    />
  );
};

export default Categories;