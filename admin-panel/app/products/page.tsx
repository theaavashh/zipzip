'use client';

import ClientLayout from '../client-layout';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { getAdminToken, authenticateAdmin, setAdminToken } from '@/lib/auth';
import { toast } from 'react-hot-toast';

export default function ProductsManager() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const load = async () => {
      const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
      const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@zipzip.com';
      const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
      let token = getAdminToken();

      const ensureToken = async () => {
        if (!token) {
          const auth = await authenticateAdmin(ADMIN_EMAIL, ADMIN_PASSWORD);
          if (auth.ok && auth.token) {
            setAdminToken(auth.token);
            token = auth.token;
          }
        }
        return token;
      };

      await ensureToken();
      const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });

      const [catRes, prodRes] = await Promise.allSettled([
        api.get('/categories'),
        api.get('/products'),
      ]);

      if (catRes.status === 'fulfilled') {
        setCategories(catRes.value.data?.categories || []);
      } else {
        setCategories([]);
        const status = (catRes as any)?.reason?.response?.status;
        toast.error(`Failed to load categories${status ? ` (${status})` : ''}`);
      }

      if (prodRes.status === 'fulfilled') {
        setProducts(prodRes.value.data?.products || []);
      } else {
        // If products endpoint returns 404, treat as empty list rather than error
        const status = (prodRes as any)?.reason?.response?.status;
        if (status === 404) {
          setProducts([]);
        } else {
          setProducts([]);
          toast.error(`Failed to load products${status ? ` (${status})` : ''}`);
        }
      }
    };
    load();
  }, []);

  const handleEdit = (product: any) => {
    const ing = (product.ingredients || '').toString();
    const how = (product.howToEat || '').toString();
    setEditingProduct({
      id: product.id,
      name: product.name || '',
      description: product.description || '',
      categoryId: product.categoryId || categories[0]?.id || 0,
      subcategory: product.subcategory || '',
      ingredients: ing ? ing.split(/\r?\n|,\s*/) : [''],
      howToEat: how ? how.split(/\r?\n|,\s*/) : [''],
      image: product.image || '',
    });
    setIsAdding(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
      const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@zipzip.com';
      const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
      let token = getAdminToken();
      if (!token) {
        const auth = await authenticateAdmin(ADMIN_EMAIL, ADMIN_PASSWORD);
        if (auth.ok && auth.token) {
          setAdminToken(auth.token);
          token = auth.token;
        }
      }
      const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {}
  };

  const handleAddNew = () => {
    setEditingProduct({ id: null, name: '', description: '', categoryId: categories[0]?.id || 0, subcategory: '', ingredients: [''], howToEat: [''], image: '' });
    setIsAdding(true);
  };

  const handleSave = async (product: any) => {
    try {
      const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
      const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@zipzip.com';
      const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
      let token = getAdminToken();
      if (!token) {
        const auth = await authenticateAdmin(ADMIN_EMAIL, ADMIN_PASSWORD);
        if (auth.ok && auth.token) {
          setAdminToken(auth.token);
          token = auth.token;
        }
      }
      const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
      const payload = {
        name: product.name,
        description: product.description,
        ingredients: Array.isArray(product.ingredients) ? product.ingredients.filter(Boolean).join('\n') : (product.ingredients || ''),
        howToEat: Array.isArray(product.howToEat) ? product.howToEat.filter(Boolean).join('\n') : (product.howToEat || ''),
        image: product.image || '',
        categoryId: Number(product.categoryId),
        subcategory: product.subcategory || '',
      };
      if (isAdding || !product.id) {
        const res = await api.post('/products', payload);
        setProducts((prev) => [res.data?.product, ...prev]);
      } else {
        const res = await api.put(`/products/${product.id}`, payload);
        const updated = res.data?.product;
        setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      }
    } catch (err: any) {
      const status = err?.response?.status;
      const msg = err?.response?.data?.error || err?.message || 'Failed to save product';
      toast.error(`${msg}${status ? ` (${status})` : ''}`);
    }
    setEditingProduct(null);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setIsAdding(false);
  };

  return (
    <ClientLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manage Products</h1>
            <p className="mt-1 text-sm text-gray-500">
              Add, edit, or remove products from your store.
            </p>
          </div>
          <button
            onClick={handleAddNew}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            disabled={!categories.length}
          >
            Add New Product
          </button>
          {!categories.length && (
            <div className="text-xs text-red-600 ml-3">Create a category first</div>
          )}
        </div>

        {editingProduct ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={handleCancel} />
            <div className="relative w-full max-w-2xl mx-4">
              <ProductForm 
                product={editingProduct} 
                onSave={handleSave} 
                onCancel={handleCancel}
                isAdding={isAdding}
                categories={categories}
              />
            </div>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                        Product
                      </th>
                      <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                        Description
                      </th>
                      <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                        Category
                      </th>
                      <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {product.name}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {product.description}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {product.category?.name || '-'}
                        </td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <button
                            onClick={() => handleEdit(product)}
                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </ClientLayout>
  );
}

function ProductForm({ product, onSave, onCancel, isAdding, categories }: any) {
  const [formData, setFormData] = useState({
    id: product.id,
    name: product.name || '',
    description: product.description || '',
    categoryId: product.categoryId || categories?.[0]?.id || 0,
    subcategory: product.subcategory || '',
    ingredients: product.ingredients || [''],
    howToEat: product.howToEat || [''],
    image: product.image || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleIngredientChange = (index: number, value: string) => {
    const next = [...formData.ingredients];
    next[index] = value;
    setFormData({ ...formData, ingredients: next });
  };

  const addIngredient = () => {
    setFormData({ ...formData, ingredients: [...formData.ingredients, ''] });
  };

  const removeIngredient = (index: number) => {
    const next = formData.ingredients.filter((_, i) => i !== index);
    setFormData({ ...formData, ingredients: next.length ? next : [''] });
  };

  const handleHowToEatChange = (index: number, value: string) => {
    const next = [...formData.howToEat];
    next[index] = value;
    setFormData({ ...formData, howToEat: next });
  };

  const addHowToEat = () => {
    setFormData({ ...formData, howToEat: [...formData.howToEat, ''] });
  };

  const removeHowToEat = (index: number) => {
    const next = formData.howToEat.filter((_, i) => i !== index);
    setFormData({ ...formData, howToEat: next.length ? next : [''] });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData({ ...formData, image: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('Name is required');
      return;
    }
    if (!formData.categoryId) {
      toast.error('Select a category');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          {isAdding ? 'Add New Product' : 'Edit Product'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Product Name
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
              <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700">
                Category
              </label>
              <select
                name="categoryId"
                id="categoryId"
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: Number(e.target.value) })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                {categories?.map((c: any) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="subcategory" className="block text-sm font-medium text-gray-700">
                Subcategory
              </label>
              <input
                type="text"
                name="subcategory"
                id="subcategory"
                value={formData.subcategory}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              id="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Product Image</label>
            <div className="mt-1">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            {formData.image && (
              <div className="mt-3">
                <img src={formData.image} alt="Preview" className="h-24 w-24 object-cover rounded-md border" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Ingredients</label>
            <div className="space-y-2 mt-1">
              {formData.ingredients.map((val: string, idx: number) => (
                <div key={idx} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => handleIngredientChange(idx, e.target.value)}
                    className="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                  <button type="button" onClick={() => removeIngredient(idx)} className="px-2 py-2 bg-red-100 text-red-600 rounded-md">Remove</button>
                </div>
              ))}
              <button type="button" onClick={addIngredient} className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-md">+ Add Ingredient</button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">How To Eat</label>
            <div className="space-y-2 mt-1">
              {formData.howToEat.map((val: string, idx: number) => (
                <div key={idx} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => handleHowToEatChange(idx, e.target.value)}
                    className="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                  <button type="button" onClick={() => removeHowToEat(idx)} className="px-2 py-2 bg-red-100 text-red-600 rounded-md">Remove</button>
                </div>
              ))}
              <button type="button" onClick={addHowToEat} className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-md">+ Add Instruction</button>
            </div>
          </div>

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
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
