'use client';

import ClientLayout from '../client-layout';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { getAdminToken } from '@/lib/auth';

export default function CategoriesManager() {
  const [categories, setCategories] = useState<any[]>([]);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
        const token = getAdminToken();
        const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
        const res = await api.get('/categories');
        setCategories(res.data?.categories || []);
      } catch (err) {
        setCategories([]);
      }
    };
    load();
  }, []);

  const handleAddNew = () => {
    setEditingCategory({ id: null, name: '', subcategories: [''] });
    setIsAdding(true);
  };

  const handleEdit = (cat: any) => {
    setEditingCategory(cat);
    setIsAdding(false);
  };

  const openDeleteConfirm = (cat: any) => {
    setDeleteTarget(cat);
  };

  const closeDeleteConfirm = () => {
    setDeleteTarget(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
      const token = getAdminToken();
      const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
      await api.delete(`/categories/${deleteTarget.id}`);
      const next = categories.filter(c => c.id !== deleteTarget.id);
      setCategories(next);
    } catch {}
    setDeleteTarget(null);
  };

  const handleSave = async (cat: any) => {
    try {
      const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
      const token = getAdminToken();
      const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
      if (isAdding) {
        const res = await api.post('/categories', { name: cat.name, subcategories: cat.subcategories || [] });
        const created = res.data?.category;
        setCategories([...categories, created]);
      } else {
        const res = await api.put(`/categories/${cat.id}`, { name: cat.name, subcategories: cat.subcategories || [] });
        const updated = res.data?.category;
        const next = categories.map(c => c.id === updated.id ? updated : c);
        setCategories(next);
      }
    } catch {}
    setEditingCategory(null);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setEditingCategory(null);
    setIsAdding(false);
  };

  return (
    <ClientLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manage Categories</h1>
            <p className="mt-1 text-sm text-gray-500">Add categories and their subcategories.</p>
          </div>
          <button
            onClick={handleAddNew}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add New Category
          </button>
        </div>

        {editingCategory ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={handleCancel} />
            <div className="relative w-full max-w-2xl mx-4">
              <CategoryForm category={editingCategory} onSave={handleSave} onCancel={handleCancel} isAdding={isAdding} />
            </div>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((cat) => (
                  <div key={cat.id} className="border rounded-lg p-4 shadow-sm bg-white">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">{cat.name}</h3>
                      <span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-700 rounded">{cat.subcategories?.length || 0} subs</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(cat.subcategories || []).slice(0, 4).map((sub: string, i: number) => (
                        <span key={i} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">{sub}</span>
                      ))}
                      {(cat.subcategories || []).length > 4 && (
                        <span className="text-xs px-2 py-1 bg-gray-200 text-gray-700 rounded">+{(cat.subcategories || []).length - 4} more</span>
                      )}
                    </div>
                    <div className="mt-4 flex justify-end gap-3">
                      <button onClick={() => handleEdit(cat)} className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-900">
                        <FiEdit2 className="h-4 w-4" />
                        Edit
                      </button>
                      <button onClick={() => openDeleteConfirm(cat)} className="inline-flex items-center gap-1 text-red-600 hover:text-red-900">
                        <FiTrash2 className="h-4 w-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {deleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={closeDeleteConfirm} />
            <div className="relative w-full max-w-md mx-4">
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <FiTrash2 className="h-6 w-6 text-red-600" />
                    <h2 className="text-lg font-medium text-gray-900">Delete Category</h2>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">Are you sure you want to delete <span className="font-semibold">{deleteTarget.name}</span>? This action cannot be undone.</p>
                  <div className="mt-6 flex justify-end gap-3">
                    <button type="button" onClick={closeDeleteConfirm} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">Cancel</button>
                    <button type="button" onClick={confirmDelete} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none">Delete</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ClientLayout>
  );
}

function CategoryForm({ category, onSave, onCancel, isAdding }: any) {
  const [formData, setFormData] = useState({
    id: category.id,
    name: category.name || '',
    subcategories: category.subcategories || [''],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubChange = (index: number, value: string) => {
    const next = [...formData.subcategories];
    next[index] = value;
    setFormData({ ...formData, subcategories: next });
  };

  const addSub = () => {
    setFormData({ ...formData, subcategories: [...formData.subcategories, ''] });
  };

  const removeSub = (index: number) => {
    const next = formData.subcategories.filter((_, i) => i !== index);
    setFormData({ ...formData, subcategories: next.length ? next : [''] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">{isAdding ? 'Add New Category' : 'Edit Category'}</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Category Name</label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Subcategories</label>
            <div className="space-y-2 mt-1">
              {formData.subcategories.map((val: string, idx: number) => (
                <div key={idx} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => handleSubChange(idx, e.target.value)}
                    className="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                  <button type="button" onClick={() => removeSub(idx)} className="px-2 py-2 bg-red-100 text-red-600 rounded-md">Remove</button>
                </div>
              ))}
              <button type="button" onClick={addSub} className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-md">+ Add Subcategory</button>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button type="button" onClick={onCancel} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">Cancel</button>
            <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none">Save Category</button>
          </div>
        </form>
      </div>
    </div>
  );
}
