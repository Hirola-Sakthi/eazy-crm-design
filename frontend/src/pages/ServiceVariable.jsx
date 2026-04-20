import React, { useState } from 'react';
import ContentManager from '../components/ContentManager';

const ServiceVariableForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    key: initialData?.key || "",
    description: initialData?.description || "",
    defaultValue: initialData?.defaultValue || "",
    isActive: initialData?.isActive !== undefined ? initialData.isActive : true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Variable Name *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Service Name"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Variable Key *
        </label>
        <input
          type="text"
          value={formData.key}
          onChange={(e) => setFormData({ ...formData, key: e.target.value })}
          placeholder="{{service_name}}"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono focus:ring-2 focus:ring-primary"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Use double curly braces. Example:{" "}
          <code>
            {"{{"}service_price{"}}"}
          </code>
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          rows={3}
          placeholder="Used to display service name inside templates"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Default Value
        </label>
        <input
          type="text"
          value={formData.defaultValue}
          onChange={(e) =>
            setFormData({ ...formData, defaultValue: e.target.value })
          }
          placeholder="Web Development"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
        />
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
          {initialData?._id ? "Update" : "Create"} Variable
        </button>
      </div>
    </form>
  );
};

const ServiceVariables = () => {
  const columns = [
    { key: 'name', label: 'Variable Name' },
    { 
      key: 'key', 
      label: 'Key',
      render: (val) => <code className="bg-gray-100 px-2 py-1 rounded text-sm">{val}</code>
    },
    {
      key: 'description',
      label: 'Description',
      render: (val) => val?.substring(0, 50) + (val?.length > 50 ? '...' : '') || '-'
    },
    {
      key: 'defaultValue',
      label: 'Default Value',
      render: (val) => val || '-'
    }
  ];

  return (
    <ContentManager
      title="Service Variables"
      endpoint="service-variables"
      columns={columns}
      FormComponent={ServiceVariableForm}
      itemName="variable"
      enableOrdering={false}
    />
  );
};

export default ServiceVariables;