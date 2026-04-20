import React, { useState, useEffect, useRef } from 'react';
import ContentManager from '../components/ContentManager';
import { backendUrl } from '../backendUrl';

const ServiceTemplateForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    content: initialData?.content || '',
    isActive: initialData?.isActive !== undefined ? initialData.isActive : true,
  });
  
  const [variables, setVariables] = useState([]);
  const [showVariables, setShowVariables] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);
  const textareaRef = useRef(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchVariables = async () => {
      try {
        const response = await fetch(`${backendUrl}/api/v1/cms/service-variables`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        if (data.success) {
          setVariables(data.variables.filter(v => v.isActive));
        }
      } catch (error) {
        console.error('Error fetching variables:', error);
      }
    };
    fetchVariables();
  }, [token]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const insertVariable = (variableKey) => {
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = formData.content;
    const before = text.substring(0, start);
    const after = text.substring(end);
    
    const newContent = before + variableKey + after;
    setFormData({ ...formData, content: newContent });
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + variableKey.length, start + variableKey.length);
    }, 0);
    
    setShowVariables(false);
  };

  const handleTextareaClick = (e) => {
    setCursorPosition(e.target.selectionStart);
  };

  const renderPreview = () => {
    if (!formData.content) return <p className="text-gray-400 italic">No content yet</p>;
    
    const parts = formData.content.split(/(\{\{[^}]+\}\})/g);
    return (
      <div className="whitespace-pre-wrap break-words">
        {parts.map((part, index) => {
          if (part.match(/\{\{[^}]+\}\}/)) {
            const variable = variables.find(v => v.key === part);
            return (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-1 py-0.5 rounded font-mono text-sm"
                title={variable ? `${variable.name}: ${variable.defaultValue || 'No default'}` : 'Unknown variable'}
              >
                {part}
              </span>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Template Name *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., Service Proposal Template"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={2}
          placeholder="Brief description of this template"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="block text-sm font-medium text-gray-700">
            Template Content *
          </label>
          <button
            type="button"
            onClick={() => setShowVariables(!showVariables)}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Insert Variable
          </button>
        </div>

        {/* Variables Dropdown */}
        {showVariables && (
          <div className="mb-2 p-3 bg-gray-50 border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
            <p className="text-xs text-gray-600 mb-2 font-medium">Click to insert:</p>
            <div className="grid grid-cols-2 gap-2">
              {variables.length === 0 ? (
                <p className="text-sm text-gray-500 col-span-2">No variables available. Create some first!</p>
              ) : (
                variables.map((variable) => (
                  <button
                    key={variable._id}
                    type="button"
                    onClick={() => insertVariable(variable.key)}
                    className="text-left px-2 py-1.5 bg-white border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <div className="font-mono text-xs text-blue-600">{variable.key}</div>
                    <div className="text-xs text-gray-600 truncate">{variable.name}</div>
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        <textarea
          ref={textareaRef}
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          onClick={handleTextareaClick}
          onKeyUp={handleTextareaClick}
          rows={12}
          placeholder="Write your template here... Click 'Insert Variable' to add dynamic content."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary font-mono text-sm"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Tip: Position your cursor where you want to insert a variable, then click "Insert Variable"
        </p>
      </div>

      {/* Preview Section */}
      <div className="border-t pt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Preview
        </label>
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg min-h-[100px]">
          {renderPreview()}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Variables are highlighted in blue. Hover over them to see default values.
        </p>
      </div>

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
          {initialData?._id ? 'Update' : 'Create'} Template
        </button>
      </div>
    </form>
  );
};

const ServiceTemplate = () => {
  const columns = [
    { key: 'name', label: 'Template Name' },
    {
      key: 'description',
      label: 'Description',
      render: (val) => val?.substring(0, 50) + (val?.length > 50 ? '...' : '') || '-'
    },
    {
      key: 'content',
      label: 'Content Preview',
      render: (val) => {
        const preview = val?.substring(0, 60) || '';
        const variableCount = (val?.match(/\{\{[^}]+\}\}/g) || []).length;
        return (
          <div>
            <div className="text-sm">{preview}{val?.length > 60 ? '...' : ''}</div>
            <div className="text-xs text-gray-500 mt-1">
              {variableCount} variable{variableCount !== 1 ? 's' : ''}
            </div>
          </div>
        );
      }
    }
  ];

  const additionalActions = (item) => (
    <button
      onClick={() => handlePreview(item)}
      className="text-green-600 hover:text-green-800 mr-2"
      title="Preview Template"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    </button>
  );

  const handlePreview = (template) => {
    const previewWindow = window.open('', '_blank', 'width=800,height=600');
    if (previewWindow) {
      previewWindow.document.write(`
        <html>
          <head>
            <title>Template Preview: ${template.name}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { color: #333; border-bottom: 2px solid #4F46E5; padding-bottom: 4px; }
              .meta { color: #666; font-size: 14px; margin-bottom: 20px; }
              .content { white-space: pre-wrap; padding: 4px; border-radius: 8px; }
              .variable { background: #dbeafe; color: #1e40af; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
            </style>
          </head>
          <body>
            <h1>${template.name}</h1>
            <div class="content">
              ${template.content.replace(/(\{\{[^}]+\}\})/g, '<span class="variable">$1</span>')}
            </div>
          </body>
        </html>
      `);
      previewWindow.document.close();
    }
  };

  return (
    <ContentManager
      title="Service Templates"
      endpoint="service-templates"
      columns={columns}
      FormComponent={ServiceTemplateForm}
      itemName="template"
      enableOrdering={false}
      additionalActions={additionalActions}
    />
  );
};

export default ServiceTemplate;