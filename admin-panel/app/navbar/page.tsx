'use client';

import ClientLayout from '../client-layout';
import { useState, useEffect } from 'react';

export default function NavbarManager() {
  const [navbarItems, setNavbarItems] = useState<any[]>([]);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load navbar items from API
  useEffect(() => {
    const fetchNavbarItems = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/navbar');
        if (response.ok) {
          const items = await response.json();
          setNavbarItems(items);
        } else {
          console.error('Failed to fetch navbar items');
        }
      } catch (error) {
        console.error('Error fetching navbar items:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNavbarItems();
  }, []);

  const handleEdit = (item: any) => {
    setEditingItem({ ...item });
    setIsAdding(false);
  };

  const handleAddNew = () => {
    setEditingItem({
      id: '',
      name: '',
      path: '',
      type: 'link',
      sections: [],
      items: [],
    });
    setIsAdding(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this navbar item?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/navbar/item/${id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          const result = await response.json();
          setNavbarItems(result.navbarItems);
        } else {
          console.error('Failed to delete navbar item');
        }
      } catch (error) {
        console.error('Error deleting navbar item:', error);
      }
    }
  };

  const handleSave = async (item: any) => {
    try {
      let response;
      
      if (isAdding) {
        const newItem = { ...item, id: item.name.toLowerCase().replace(/\s+/g, '-') };
        response = await fetch('http://localhost:5000/api/navbar/item', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newItem),
        });
      } else {
        response = await fetch(`http://localhost:5000/api/navbar/item/${item.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(item),
        });
      }
      
      if (response.ok) {
        const result = await response.json();
        setNavbarItems(result.navbarItems);
        setEditingItem(null);
        setIsAdding(false);
      } else {
        console.error('Failed to save navbar item');
      }
    } catch (error) {
      console.error('Error saving navbar item:', error);
    }
  };

  const handleCancel = () => {
    setEditingItem(null);
    setIsAdding(false);
  };

  const moveItem = async (index: number, direction: 'up' | 'down') => {
    const newItems = [...navbarItems];
    if (direction === 'up' && index > 0) {
      [newItems[index], newItems[index - 1]] = [newItems[index - 1], newItems[index]];
    } else if (direction === 'down' && index < newItems.length - 1) {
      [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
    }
    
    try {
      const response = await fetch('http://localhost:5000/api/navbar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newItems),
      });
      
      if (response.ok) {
        const result = await response.json();
        setNavbarItems(result.navbarItems);
      } else {
        console.error('Failed to update navbar items order');
      }
    } catch (error) {
      console.error('Error updating navbar items order:', error);
    }
  };

  if (loading) {
    return (
      <ClientLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-gray-600">Loading navbar items...</div>
        </div>
      </ClientLayout>
    );
  }

  return (
    <ClientLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Navbar Management</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage the navigation items displayed in the frontend navbar.
            </p>
          </div>
          <button
            onClick={handleAddNew}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add New Item
          </button>
        </div>

        {editingItem ? (
          <NavbarItemForm 
            item={editingItem} 
            onSave={handleSave} 
            onCancel={handleCancel}
            isAdding={isAdding}
          />
        ) : (
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                        Item
                      </th>
                      <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                        Type
                      </th>
                      <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                        Path
                      </th>
                      <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {navbarItems.map((item, index) => (
                      <tr key={item.id}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          <div className="flex items-center">
                            <span className="mr-2 cursor-move">⋮⋮</span>
                            {item.name}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {item.type}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {item.path}
                        </td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => moveItem(index, 'up')}
                              disabled={index === 0}
                              className={`text-indigo-600 hover:text-indigo-900 ${index === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                              ↑
                            </button>
                            <button
                              onClick={() => moveItem(index, 'down')}
                              disabled={index === navbarItems.length - 1}
                              className={`text-indigo-600 hover:text-indigo-900 ${index === navbarItems.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                              ↓
                            </button>
                            <button
                              onClick={() => handleEdit(item)}
                              className="text-indigo-600 hover:text-indigo-900 mr-4"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>
                <div className="border rounded-lg p-4 bg-gray-50">
                  <nav className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-black text-xl font-bold">🥒</span>
                      <span className="text-black text-xl font-bold">ZipZip</span>
                    </div>
                    <div className="hidden lg:flex items-center space-x-6">
                      {navbarItems.map((item) => (
                        <div key={item.id} className="relative">
                          <span className="text-black hover:text-primary transition-colors">
                            {item.name}
                          </span>
                        </div>
                      ))}
                      <button className="bg-primary text-white px-4 py-2 rounded-full font-semibold">
                        Order Now
                      </button>
                    </div>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ClientLayout>
  );
}

function NavbarItemForm({ item, onSave, onCancel, isAdding }: any) {
  const [formData, setFormData] = useState(item);

  useEffect(() => {
    setFormData(item);
  }, [item]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSectionsChange = (sectionIndex: number, field: string, value: string) => {
    const newSections = [...formData.sections];
    if (field === 'title') {
      newSections[sectionIndex].title = value;
    }
    setFormData({
      ...formData,
      sections: newSections
    });
  };

  const handleItemsChange = (sectionIndex: number, itemIndex: number, field: string, value: string) => {
    const newSections = [...formData.sections];
    if (formData.type === 'dropdown') {
      newSections[sectionIndex].items[itemIndex][field] = value;
    } else {
      formData.items[itemIndex][field] = value;
    }
    setFormData({
      ...formData,
      sections: newSections
    });
  };

  const addSection = () => {
    setFormData({
      ...formData,
      sections: [...formData.sections, { title: '', items: [{ name: '', description: '' }] }]
    });
  };

  const addItem = (sectionIndex: number) => {
    const newSections = [...formData.sections];
    newSections[sectionIndex].items.push({ name: '', description: '' });
    setFormData({
      ...formData,
      sections: newSections
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          {isAdding ? 'Add New Navbar Item' : 'Edit Navbar Item'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Item Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>

            <div>
              <label htmlFor="path" className="block text-sm font-medium text-gray-700">
                Path/URL
              </label>
              <input
                type="text"
                name="path"
                id="path"
                value={formData.path}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                Item Type
              </label>
              <select
                name="type"
                id="type"
                value={formData.type}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option value="link">Simple Link</option>
                <option value="dropdown">Dropdown Menu</option>
              </select>
            </div>
          </div>

          {formData.type === 'dropdown' && (
            <div>
              <h3 className="text-md font-medium text-gray-900 mb-3">Dropdown Sections</h3>
              {formData.sections.map((section: any, sectionIndex: number) => (
                <div key={sectionIndex} className="mb-4 p-4 border rounded-lg">
                  <div className="grid grid-cols-1 gap-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Section Title
                      </label>
                      <input
                        type="text"
                        value={section.title}
                        onChange={(e) => handleSectionsChange(sectionIndex, 'title', e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Items
                      </label>
                      {section.items.map((item: any, itemIndex: number) => (
                        <div key={itemIndex} className="grid grid-cols-2 gap-2 mb-2">
                          <input
                            type="text"
                            placeholder="Item name"
                            value={item.name}
                            onChange={(e) => handleItemsChange(sectionIndex, itemIndex, 'name', e.target.value)}
                            className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={item.description}
                            onChange={(e) => handleItemsChange(sectionIndex, itemIndex, 'description', e.target.value)}
                            className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                          />
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addItem(sectionIndex)}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        + Add Item
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                + Add Section
              </button>
            </div>
          )}

          {formData.type === 'link' && (
            <div>
              <h3 className="text-md font-medium text-gray-900 mb-3">Dropdown Items</h3>
              {formData.items && formData.items.map((item: any, itemIndex: number) => (
                <div key={itemIndex} className="grid grid-cols-2 gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Item name"
                    value={item.name}
                    onChange={(e) => handleItemsChange(0, itemIndex, 'name', e.target.value)}
                    className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) => handleItemsChange(0, itemIndex, 'description', e.target.value)}
                    className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => setFormData({
                  ...formData,
                  items: [...(formData.items || []), { name: '', description: '' }]
                })}
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                + Add Item
              </button>
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onCancel}
              className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Save Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}